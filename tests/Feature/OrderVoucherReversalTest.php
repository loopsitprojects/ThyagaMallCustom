<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\Admin;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ThyagaVoucherHold;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as HttpClientRequest;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class OrderVoucherReversalTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Config::set('thyaga.mode', 'sandbox');
        Config::set('thyaga.api_key', 'test-thyaga-key');
        Config::set('thyaga.endpoints.sandbox', 'https://sandbox.thyaga.test/redemption/');
    }

    private function adminToken(string $role): string
    {
        return Admin::create([
            'name' => ucfirst($role).' User',
            'email' => $role.'-'.uniqid().'@thyaga.lk',
            'password' => Hash::make('admin-pass-123'),
            'role' => $role,
            'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    /**
     * @return array{order: Order, hold: ThyagaVoucherHold, product: Product}
     */
    private function seedVoucherOrder(string $holdStatus = ThyagaVoucherHold::STATUS_USED): array
    {
        $category = Category::create(['name' => 'Gifts', 'slug' => 'gifts', 'is_active' => true]);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Gift Hamper',
            'slug' => 'gift-hamper',
            'regular_price' => 5000,
            'stock_quantity' => 4,
            'is_active' => true,
        ]);

        $order = Order::create([
            'order_number' => 'THY-8001',
            'customer_name' => 'Nimali Silva',
            'customer_email' => 'nimali@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '12 Horton Place',
            'shipping_city' => 'Colombo 07',
            'shipping_postal_code' => '00700',
            'delivery_method' => 'delivery',
            'subtotal' => 5000,
            'discount' => 2500,
            'shipping_fee' => 0,
            'total' => 2500,
            'voucher_code' => 'THYAGA-XYZ',
            'voucher_redemption_id' => 'RED-998877',
            'voucher_owner_name' => 'Nimali S.',
            'payment_method' => 'voucher_cod',
            'payment_status' => 'pending',
            'order_status' => 'processing',
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'product_name' => $product->name,
            'unit_price' => 5000,
            'quantity' => 1,
            'total_price' => 5000,
        ]);

        $hold = ThyagaVoucherHold::create([
            'redemption_id' => 'RED-998877',
            'voucher_code' => 'THYAGA-XYZ',
            'amount' => 2500,
            'status' => $holdStatus,
            'order_id' => $order->id,
            'expires_at' => now()->addMinutes(30),
            'released_at' => $holdStatus === ThyagaVoucherHold::STATUS_RELEASED ? now() : null,
        ]);

        return [
            'order' => $order,
            'hold' => $hold,
            'product' => $product,
        ];
    }

    public function test_manager_and_super_admin_can_reverse_voucher_redemption_with_one_click(): void
    {
        Http::fake([
            'https://sandbox.thyaga.test/redemption/cancel-redemption/RED-998877' => Http::response(['status' => 'CANCELLED'], 200),
        ]);

        $seeded = $this->seedVoucherOrder();
        $order = $seeded['order'];
        $hold = $seeded['hold'];

        $response = $this->withToken($this->adminToken('manager'))
            ->postJson("/api/admin/orders/{$order->id}/reverse-voucher", [
                'reason' => 'Customer requested cancellation',
            ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.voucher_hold.status', ThyagaVoucherHold::STATUS_RELEASED);

        Http::assertSent(function (HttpClientRequest $req): bool {
            return $req->url() === 'https://sandbox.thyaga.test/redemption/cancel-redemption/RED-998877'
                && $req->hasHeader('x-auth-api-key', 'test-thyaga-key');
        });

        $freshHold = $hold->fresh();
        $this->assertNotNull($freshHold);
        $this->assertSame(ThyagaVoucherHold::STATUS_RELEASED, $freshHold->status);
        $this->assertNotNull($freshHold->released_at);

        $this->assertStringContainsString('[Thyāga voucher reversed (Customer requested cancellation): RED-998877]', (string) $order->fresh()?->notes);
        $this->assertTrue(ActivityLog::where('action', 'REVERSE_VOUCHER')->where('entity_id', (string) $order->id)->exists());

        // Second attempt is rejected cleanly without hitting Thyaga again
        $this->withToken($this->adminToken('super_admin'))
            ->postJson("/api/admin/orders/{$order->id}/reverse-voucher")
            ->assertStatus(422);
    }

    public function test_failed_thyaga_reversal_does_not_mark_hold_released(): void
    {
        Http::fake([
            'https://sandbox.thyaga.test/redemption/cancel-redemption/RED-998877' => Http::response([
                'detail' => 'CANCELLED',
                'message' => 'Already settled at merchant portal',
            ], 400),
        ]);

        $seeded = $this->seedVoucherOrder();
        $order = $seeded['order'];
        $hold = $seeded['hold'];

        $this->withToken($this->adminToken('super_admin'))
            ->postJson("/api/admin/orders/{$order->id}/reverse-voucher")
            ->assertStatus(400)
            ->assertJsonPath('success', false);

        $this->assertSame(ThyagaVoucherHold::STATUS_USED, $hold->fresh()?->status);
    }

    public function test_admin_can_cancel_order_and_reverse_voucher_together(): void
    {
        Http::fake([
            'https://sandbox.thyaga.test/redemption/cancel-redemption/RED-998877' => Http::response(['status' => 'CANCELLED'], 200),
        ]);

        $seeded = $this->seedVoucherOrder();
        $order = $seeded['order'];
        $hold = $seeded['hold'];

        $this->withToken($this->adminToken('manager'))
            ->putJson("/api/admin/orders/{$order->id}/status", [
                'order_status' => 'cancelled',
                'reverse_voucher' => true,
            ])
            ->assertOk()
            ->assertJsonPath('data.order_status', 'cancelled')
            ->assertJsonPath('data.voucher_hold.status', ThyagaVoucherHold::STATUS_RELEASED);

        $this->assertSame('cancelled', $order->fresh()?->order_status);
        $this->assertSame(ThyagaVoucherHold::STATUS_RELEASED, $hold->fresh()?->status);
    }

    public function test_super_admin_can_delete_order_and_reverse_voucher_together(): void
    {
        Http::fake([
            'https://sandbox.thyaga.test/redemption/cancel-redemption/RED-998877' => Http::response(['status' => 'CANCELLED'], 200),
        ]);

        $seeded = $this->seedVoucherOrder();
        $order = $seeded['order'];
        $hold = $seeded['hold'];
        $product = $seeded['product'];

        $this->withToken($this->adminToken('super_admin'))
            ->deleteJson("/api/admin/orders/{$order->id}?reverse_voucher=1")
            ->assertOk()
            ->assertJsonPath('data.restored_units', 1)
            ->assertJsonPath('data.voucher_reversed', true);

        $this->assertDatabaseMissing('orders', ['id' => $order->id]);
        $this->assertSame(5, $product->fresh()?->stock_quantity);
        $this->assertSame(ThyagaVoucherHold::STATUS_RELEASED, $hold->fresh()?->status);
    }

    public function test_unauthorized_roles_cannot_reverse_voucher_redemptions(): void
    {
        Http::fake();

        $seeded = $this->seedVoucherOrder();
        $order = $seeded['order'];

        $customer = User::create([
            'name' => 'Customer',
            'email' => 'customer@example.com',
            'password' => Hash::make('customer-pass-123'),
            'role' => 'customer',
            'status' => 'active',
        ]);
        $customerToken = $customer->createToken('customer-token', ['customer'])->plainTextToken;

        $this->postJson("/api/admin/orders/{$order->id}/reverse-voucher")->assertUnauthorized();
        $this->withToken($customerToken)->postJson("/api/admin/orders/{$order->id}/reverse-voucher")->assertForbidden();
        $this->withToken($this->adminToken('editor'))->postJson("/api/admin/orders/{$order->id}/reverse-voucher")->assertForbidden();

        Http::assertNothingSent();
    }
}
