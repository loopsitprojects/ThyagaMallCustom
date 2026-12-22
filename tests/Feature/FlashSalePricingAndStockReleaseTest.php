<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\FlashSale;
use App\Models\FlashSaleItem;
use App\Models\Order;
use App\Models\Product;
use App\Services\CardPaymentSettings;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class FlashSalePricingAndStockReleaseTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        app(CardPaymentSettings::class)->update(true);

        Mail::fake();
    }

    private function product(int $stock = 20): Product
    {
        return Product::create([
            'name' => 'Air Fryer', 'slug' => 'air-fryer', 'sku' => 'AF-1',
            'regular_price' => 10000, 'sale_price' => 9000, 'stock_quantity' => $stock, 'is_active' => true,
        ]);
    }

    private function flashItem(Product $product, int $limit = 3, string $startsIn = '-1 hour'): FlashSaleItem
    {
        $sale = FlashSale::create([
            'title' => 'Weekend Deals', 'is_active' => true,
            'start_time' => now()->modify($startsIn), 'end_time' => now()->addDay(),
        ]);

        return FlashSaleItem::create([
            'flash_sale_id' => $sale->id, 'product_id' => $product->id,
            'flash_price' => 6000, 'quantity_limit' => $limit, 'quantity_sold' => 0,
        ]);
    }

    private function placeOrder(Product $product, int $quantity, string $paymentMethod = 'cod'): TestResponse
    {
        return $this->postJson('/api/orders', [
            'customer_name' => 'Nimali Silva', 'customer_email' => 'nimali@example.com', 'customer_phone' => '0771234567',
            'shipping_address' => '12 Galle Road', 'shipping_city' => 'Colombo 03', 'shipping_postal_code' => '00300',
            'items' => [['product_id' => $product->id, 'quantity' => $quantity]], 'payment_method' => $paymentMethod,
        ]);
    }

    private function superAdminToken(): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => 'admin-'.uniqid().'@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    public function test_running_flash_sale_price_is_charged_up_to_its_remaining_allowance(): void
    {
        $product = $this->product();
        $flashItem = $this->flashItem($product, limit: 3);

        $this->placeOrder($product, 5)->assertCreated();

        $order = Order::with('items')->sole();
        $this->assertEquals(3 * 6000 + 2 * 9000, (float) $order->subtotal);
        $this->assertEqualsCanonicalizing(
            [[$flashItem->id, 3, 6000.0], [null, 2, 9000.0]],
            $order->items->map(fn ($item) => [$item->flash_sale_item_id, $item->quantity, (float) $item->unit_price])->all(),
        );
        $this->assertSame(3, $flashItem->fresh()->quantity_sold);
        $this->assertSame(15, $product->fresh()->stock_quantity);
    }

    public function test_flash_price_is_not_charged_before_the_sale_starts_or_once_sold_out(): void
    {
        $product = $this->product();
        $upcoming = $this->flashItem($product, limit: 3, startsIn: '+1 hour');

        $this->placeOrder($product, 1)->assertCreated();
        $this->assertEquals(9000, (float) Order::latest('id')->first()->subtotal);

        $upcoming->flashSale->update(['start_time' => now()->subHour()]);
        $upcoming->update(['quantity_sold' => 3]);

        $this->placeOrder($product, 1)->assertCreated();
        $this->assertEquals(9000, (float) Order::latest('id')->first()->subtotal);
    }

    public function test_cancelling_returns_stock_and_flash_allowance_once_and_uncancelling_takes_them_again(): void
    {
        $product = $this->product();
        $flashItem = $this->flashItem($product, limit: 3);
        $this->placeOrder($product, 2)->assertCreated();
        $order = Order::sole();
        $token = $this->superAdminToken();

        $this->withToken($token)->putJson("/api/admin/orders/{$order->id}/status", ['order_status' => 'cancelled'])->assertOk();
        $this->assertSame(20, $product->fresh()->stock_quantity);
        $this->assertSame(0, $flashItem->fresh()->quantity_sold);

        $this->withToken($token)->putJson('/api/admin/orders/bulk-status', ['order_ids' => [$order->id], 'order_status' => 'cancelled'])->assertOk();
        $this->assertSame(20, $product->fresh()->stock_quantity);

        $this->withToken($token)->putJson("/api/admin/orders/{$order->id}/status", ['order_status' => 'processing'])->assertOk();
        $this->assertSame(18, $product->fresh()->stock_quantity);
        $this->assertSame(2, $flashItem->fresh()->quantity_sold);
    }

    public function test_deleting_a_cancelled_order_does_not_return_its_stock_twice(): void
    {
        $product = $this->product();
        $this->placeOrder($product, 2)->assertCreated();
        $order = Order::sole();
        $token = $this->superAdminToken();

        $this->withToken($token)->putJson("/api/admin/orders/{$order->id}/status", ['order_status' => 'cancelled'])->assertOk();
        $this->withToken($token)->deleteJson("/api/admin/orders/{$order->id}")->assertOk();

        $this->assertSame(20, $product->fresh()->stock_quantity);
    }

    public function test_unpaid_card_orders_are_cancelled_after_an_hour_and_their_stock_returned(): void
    {
        config(['webxpay.public_key' => openssl_pkey_get_details(openssl_pkey_new(['private_key_bits' => 2048]))['key']]);
        $product = $this->product();
        $this->placeOrder($product, 2, 'webxpay')->assertCreated();
        $this->placeOrder($product, 1, 'cod')->assertCreated();
        $cardOrder = Order::where('payment_method', 'webxpay')->sole();
        $this->assertSame(17, $product->fresh()->stock_quantity);

        $this->travel(30)->minutes();
        $this->artisan('thyaga:release-unpaid-orders')->assertSuccessful();
        $this->assertSame('pending', $cardOrder->fresh()->payment_status);

        $this->travel(31)->minutes();
        $this->artisan('thyaga:release-unpaid-orders')->assertSuccessful();

        $cardOrder->refresh();
        $this->assertSame('failed', $cardOrder->payment_status);
        $this->assertSame('cancelled', $cardOrder->order_status);
        $this->assertNotNull($cardOrder->stock_released_at);
        $this->assertSame(19, $product->fresh()->stock_quantity);
        $this->assertSame('pending', Order::where('payment_method', 'cod')->sole()->order_status);
    }
}
