<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\Admin;
use App\Models\Order;
use App\Models\Product;
use App\Services\CardPaymentSettings;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Testing\TestResponse;
use OpenSSLAsymmetricKey;
use Tests\TestCase;

class WebxpayCallbackTest extends TestCase
{
    use RefreshDatabase;

    private OpenSSLAsymmetricKey $privateKey;

    protected function setUp(): void
    {
        parent::setUp();
        app(CardPaymentSettings::class)->update(true);

        Mail::fake();
        Http::preventStrayRequests();
        $this->privateKey = openssl_pkey_new(['private_key_bits' => 2048, 'private_key_type' => OPENSSL_KEYTYPE_RSA]);
        config([
            'webxpay.mode' => 'live',
            'webxpay.public_key' => openssl_pkey_get_details($this->privateKey)['key'],
            'thyaga.api_key' => 'test-key',
            'thyaga.mode' => 'live',
            'thyaga.endpoints.live' => 'https://thyaga.test/',
        ]);
    }

    private function cardOrder(): Order
    {
        $product = Product::first() ?? Product::create([
            'name' => 'Ceramic Mug', 'slug' => 'ceramic-mug', 'sku' => 'MUG-001',
            'regular_price' => 4000, 'stock_quantity' => 10, 'is_active' => true,
        ]);
        $this->postJson('/api/orders', [
            'customer_name' => 'Nimali Silva', 'customer_email' => 'nimali@example.com', 'customer_phone' => '0771234567',
            'shipping_address' => '12 Galle Road', 'shipping_city' => 'Colombo 03', 'shipping_postal_code' => '00300',
            'items' => [['product_id' => $product->id, 'quantity' => 1]], 'payment_method' => 'webxpay',
        ])->assertCreated();

        return Order::latest('id')->firstOrFail();
    }

    private function signedCallback(string $payment): TestResponse
    {
        openssl_private_encrypt($payment, $signature, $this->privateKey);

        return $this->post('/api/payment/webxpay/callback', [
            'payment' => base64_encode($payment),
            'signature' => base64_encode($signature),
        ])->assertRedirect();
    }

    public function test_approved_payment_in_webxpays_documented_format_marks_the_order_paid(): void
    {
        $order = $this->cardOrder();

        $response = $this->signedCallback("{$order->order_number}|T372016I24522| 2026-12-03 09:57:52|00| Approved|40");
        $location = (string) $response->headers->get('Location');

        $this->assertStringContainsString('/transaction-successful/', $location);
        $this->assertStringContainsString("order={$order->order_number}", $location);
        $this->assertStringContainsString('tx=T372016I24522', $location);

        $this->assertSame('paid', $order->fresh()->payment_status);
        $this->assertStringContainsString('T372016I24522', $order->fresh()->notes);
        $this->assertStringContainsString('Rs. 4000.00', ActivityLog::where('action', 'PAYMENT_CONFIRMED')->sole()->description);
    }

    public function test_declined_payment_leaves_the_order_unpaid_and_releases_the_voucher(): void
    {
        Http::fake(['thyaga.test/cancel-redemption/*' => Http::response(['status' => 'CANCELLED'])]);
        $order = $this->cardOrder();
        $order->update(['voucher_redemption_id' => 'RED-1']);

        $response = $this->signedCallback("{$order->order_number}|T372016I24522| 2026-12-03 09:57:52|15| No such issuer|1");
        $location = (string) $response->headers->get('Location');

        $this->assertStringContainsString('/transaction-unsuccessful/', $location);
        $this->assertStringContainsString("order={$order->order_number}", $location);

        $this->assertSame('failed', $order->fresh()->payment_status);
        $this->assertTrue(ActivityLog::where('action', 'PAYMENT_FAILED')->exists());
        Http::assertSent(fn (Request $request): bool => str_ends_with($request->url(), 'cancel-redemption/RED-1'));
    }

    public function test_unreadable_signed_response_neither_pays_the_order_nor_releases_the_voucher(): void
    {
        Http::fake();
        $order = $this->cardOrder();
        $order->update(['voucher_redemption_id' => 'RED-1']);

        $this->signedCallback("{$order->order_number}|00");

        $this->assertSame('pending', $order->fresh()->payment_status);
        Http::assertNothingSent();
    }

    public function test_signed_amount_that_differs_from_the_order_is_not_accepted(): void
    {
        $order = $this->cardOrder();

        $this->signedCallback(json_encode(['order_id' => $order->order_number, 'status' => 'success', 'status_code' => '00', 'transaction_id' => 'T1', 'amount' => '1.00']));

        $this->assertSame('pending', $order->fresh()->payment_status);
        $this->assertTrue(ActivityLog::where('action', 'PAYMENT_AMOUNT_MISMATCH')->exists());
    }

    public function test_card_checkout_is_refused_rather_than_sending_an_unencrypted_amount(): void
    {
        config(['webxpay.public_key' => '']);
        $product = Product::create([
            'name' => 'Mug', 'slug' => 'mug', 'sku' => 'MUG-2', 'regular_price' => 4000, 'stock_quantity' => 10, 'is_active' => true,
        ]);

        $this->postJson('/api/orders', [
            'customer_name' => 'Nimali Silva', 'customer_email' => 'nimali@example.com', 'customer_phone' => '0771234567',
            'shipping_address' => '12 Galle Road', 'shipping_city' => 'Colombo',
            'items' => [['product_id' => $product->id, 'quantity' => 1]], 'payment_method' => 'webxpay',
        ])->assertUnprocessable()->assertJsonValidationErrors(['payment_method']);

        $this->assertSame(0, Order::count());
        $this->assertSame(10, $product->fresh()->stock_quantity);
    }

    public function test_public_key_with_escaped_newlines_still_verifies_signed_callback(): void
    {
        $pem = openssl_pkey_get_details($this->privateKey)['key'];
        $escapedPem = str_replace("\n", '\n', trim($pem));
        config(['webxpay.public_key' => $escapedPem]);

        $order = $this->cardOrder();
        $this->signedCallback("{$order->order_number}|T372016I24523| 2026-12-08 15:00:00|00| Approved|40");

        $this->assertSame('paid', $order->fresh()->payment_status);
    }

    public function test_rsa_pss_signed_callback_is_verified_and_tampered_is_rejected(): void
    {
        $order = $this->cardOrder();
        $payment = "{$order->order_number}|T372016I24524| 2026-12-08 16:00:00|00| Approved|40";

        // Encode EMSA-PSS (SHA-256) matching 2048-bit key size, then sign raw with private key
        $emLen = 256;
        $salt = random_bytes(32);
        $h = hash('sha256', str_repeat("\x00", 8).hash('sha256', $payment, true).$salt, true);
        $db = str_repeat("\x00", $emLen - 32 - 32 - 2)."\x01".$salt;
        $dbMask = '';
        for ($c = 0; strlen($dbMask) < strlen($db); $c++) {
            $dbMask .= hash('sha256', $h.pack('N', $c), true);
        }
        $maskedDb = $db ^ substr($dbMask, 0, strlen($db));
        $maskedDb[0] = chr(ord($maskedDb[0]) & 0x7F);
        $em = $maskedDb.$h."\xBC";

        openssl_private_encrypt($em, $signature, $this->privateKey, OPENSSL_NO_PADDING);

        $this->post('/api/payment/webxpay/callback', [
            'payment' => base64_encode($payment),
            'signature' => base64_encode('tampered'.substr($signature, 8)),
        ])->assertRedirect();
        $this->assertSame('pending', $order->fresh()->payment_status);

        $this->post('/api/payment/webxpay/callback', [
            'payment' => base64_encode($payment),
            'signature' => base64_encode($signature),
        ])->assertRedirect();
        $this->assertSame('paid', $order->fresh()->payment_status);
    }

    public function test_admin_can_filter_and_update_order_payment_status_including_failed(): void
    {
        $admin = Admin::create([
            'name' => 'Orders Admin',
            'email' => 'orders-admin@thyaga.lk',
            'password' => bcrypt('admin-pass-123'),
            'role' => 'super_admin',
            'status' => 'active',
        ]);
        $token = $admin->createToken('admin-token', ['admin'])->plainTextToken;

        $paidOrder = $this->cardOrder();
        $paidOrder->update(['payment_status' => 'paid']);

        $failedOrder = $this->cardOrder();
        $failedOrder->update(['payment_status' => 'pending']);

        $this->withToken($token)
            ->putJson("/api/admin/orders/{$failedOrder->id}/status", ['payment_status' => 'failed'])
            ->assertOk()
            ->assertJsonPath('data.payment_status', 'failed');

        $this->withToken($token)
            ->getJson('/api/admin/orders?payment_status=failed')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.order_number', $failedOrder->order_number);

        $this->withToken($token)
            ->getJson('/api/admin/orders?payment_status=paid')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.order_number', $paidOrder->order_number);
    }

    public function test_declined_payment_cancels_the_order_and_returns_its_stock(): void
    {
        $order = $this->cardOrder();
        $product = Product::firstOrFail();
        $this->assertSame(9, $product->stock_quantity);

        $this->signedCallback("{$order->order_number}|T1| 2026-12-10 09:00:00|15| No such issuer|1");

        $order->refresh();
        $this->assertSame('cancelled', $order->order_status);
        $this->assertNotNull($order->stock_released_at);
        $this->assertSame(10, $product->fresh()->stock_quantity);
    }

    public function test_payment_confirmed_after_the_order_was_released_takes_the_stock_again(): void
    {
        $order = $this->cardOrder();
        $this->signedCallback("{$order->order_number}|T1| 2026-12-10 09:00:00|15| No such issuer|1");
        $this->assertSame(10, Product::firstOrFail()->stock_quantity);

        $this->signedCallback("{$order->order_number}|T2| 2026-12-10 09:05:00|00| Approved|40");

        $order->refresh();
        $this->assertSame('paid', $order->payment_status);
        $this->assertSame('processing', $order->order_status);
        $this->assertNull($order->stock_released_at);
        $this->assertSame(9, Product::firstOrFail()->stock_quantity);
        $this->assertTrue(ActivityLog::where('action', 'PAYMENT_AFTER_RELEASE')->exists());
    }
}
