<?php

namespace Tests\Feature;

use App\Mail\MerchantOrderDispatch;
use App\Mail\NewOrderPlaced;
use App\Mail\OrderConfirmation;
use App\Models\Admin;
use App\Models\Category;
use App\Models\Merchant;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderMerchantDispatch;
use App\Models\OrderNotificationRecipient;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class OrderMerchantDispatchTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @param  list<string>|null  $permissions
     */
    private function adminToken(string $role = 'super_admin', ?array $permissions = null): string
    {
        return Admin::create([
            'name' => 'Admin User',
            'email' => $role.'-'.uniqid().'@thyaga.lk',
            'password' => Hash::make('admin-pass-123'),
            'role' => $role,
            'permissions' => $permissions,
            'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    /**
     * @return array{order: Order, merchantA: Merchant, merchantB: Merchant}
     */
    private function seedMultiMerchantOrder(?string $merchantBEmail = 'damro@example.com'): array
    {
        $category = Category::create([
            'name' => 'Home & Living',
            'slug' => 'home-living',
            'is_active' => true,
        ]);

        $merchantA = Merchant::create([
            'name' => 'Living Styles',
            'slug' => 'living-styles',
            'code' => '0015LS',
            'email' => 'livingstyles@example.com',
            'phone' => '0710982629',
            'contact_person' => 'Kamal Perera',
            'status' => 'active',
        ]);

        $merchantB = Merchant::create([
            'name' => 'Damro Electronics',
            'slug' => 'damro-electronics',
            'code' => '0020DM',
            'email' => $merchantBEmail,
            'phone' => '0771234567',
            'contact_person' => 'Nimal Silva',
            'status' => 'active',
        ]);

        $productA1 = Product::create([
            'category_id' => $category->id,
            'merchant_id' => $merchantA->id,
            'name' => 'Wireless SOS Alarm',
            'slug' => 'wireless-sos-alarm',
            'sku' => '0015LS/006',
            'regular_price' => 4940,
            'cost_price' => 3800,
            'stock_quantity' => 10,
            'is_active' => true,
        ]);

        $productA2 = Product::create([
            'category_id' => $category->id,
            'merchant_id' => $merchantA->id,
            'name' => 'Motion Sensor Light',
            'slug' => 'motion-sensor-light',
            'sku' => '0015LS/007',
            'regular_price' => 2500,
            'cost_price' => 1900,
            'stock_quantity' => 10,
            'is_active' => true,
        ]);

        $productB1 = Product::create([
            'category_id' => $category->id,
            'merchant_id' => $merchantB->id,
            'name' => 'Smart Kettle Pro',
            'slug' => 'smart-kettle-pro',
            'sku' => '0020DM/011',
            'regular_price' => 8900,
            'cost_price' => 7100,
            'stock_quantity' => 10,
            'is_active' => true,
        ]);

        $order = Order::create([
            'order_number' => '10042',
            'customer_name' => 'Saman Kumara',
            'customer_email' => 'saman@example.com',
            'customer_phone' => '0771122334',
            'shipping_address' => '42 Galle Road',
            'shipping_city' => 'Colombo 03',
            'shipping_postal_code' => '00300',
            'delivery_method' => 'delivery',
            'subtotal' => 18840,
            'discount' => 0,
            'shipping_fee' => 0,
            'total' => 18840,
            'payment_method' => 'cod',
            'payment_status' => 'pending',
            'order_status' => 'pending',
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $productA1->id,
            'product_name' => $productA1->name,
            'unit_price' => 4940,
            'quantity' => 1,
            'total_price' => 4940,
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $productA2->id,
            'product_name' => $productA2->name,
            'unit_price' => 2500,
            'quantity' => 2,
            'total_price' => 5000,
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $productB1->id,
            'product_name' => $productB1->name,
            'unit_price' => 8900,
            'quantity' => 1,
            'total_price' => 8900,
        ]);

        return [
            'order' => $order,
            'merchantA' => $merchantA,
            'merchantB' => $merchantB,
        ];
    }

    public function test_new_order_email_separates_merchants_with_cost_prices_while_customer_email_hides_them(): void
    {
        Mail::fake();
        OrderNotificationRecipient::create(['email' => 'orders@thyaga.lk']);

        $category = Category::create(['name' => 'Kitchen', 'slug' => 'kitchen', 'is_active' => true]);
        $merchantA = Merchant::create(['name' => 'Living Styles', 'slug' => 'living-styles', 'code' => '0015LS', 'status' => 'active']);
        $merchantB = Merchant::create(['name' => 'Damro', 'slug' => 'damro', 'code' => '0020DM', 'status' => 'active']);

        $productA = Product::create([
            'category_id' => $category->id,
            'merchant_id' => $merchantA->id,
            'name' => 'Glass Bowl Set',
            'slug' => 'glass-bowl-set',
            'sku' => '0015LS/101',
            'regular_price' => 3500,
            'cost_price' => 2400,
            'stock_quantity' => 10,
            'is_active' => true,
        ]);

        $productB = Product::create([
            'category_id' => $category->id,
            'merchant_id' => $merchantB->id,
            'name' => 'Air Fryer Mini',
            'slug' => 'air-fryer-mini',
            'sku' => '0020DM/202',
            'regular_price' => 15000,
            'cost_price' => 11200,
            'stock_quantity' => 10,
            'is_active' => true,
        ]);

        $this->postJson('/api/orders', [
            'customer_name' => 'Nadeesha Perera',
            'customer_email' => 'nadeesha@example.com',
            'customer_phone' => '0775551234',
            'shipping_address' => '15 Ward Place',
            'shipping_city' => 'Colombo 07',
            'shipping_postal_code' => '00700',
            'items' => [
                ['product_id' => $productA->id, 'quantity' => 2],
                ['product_id' => $productB->id, 'quantity' => 1],
            ],
            'payment_method' => 'cod',
        ])->assertCreated();

        Mail::assertSent(NewOrderPlaced::class, function (NewOrderPlaced $mail): bool {
            $mail->assertSeeInHtml('Merchant-wise Order Separation (Cost Prices)');
            $mail->assertSeeInHtml('Living Styles');
            $mail->assertSeeInHtml('0015LS');
            $mail->assertSeeInHtml('Rs.2,400.00');
            $mail->assertSeeInHtml('Rs.4,800.00');
            $mail->assertSeeInHtml('Merchant Cost Subtotal (2 units):');

            $mail->assertSeeInHtml('Damro');
            $mail->assertSeeInHtml('0020DM');
            $mail->assertSeeInHtml('Rs.11,200.00');
            $mail->assertSeeInHtml('Merchant Cost Subtotal (1 unit):');

            return true;
        });

        Mail::assertSent(OrderConfirmation::class, function (OrderConfirmation $mail): bool {
            $mail->assertDontSeeInHtml('Living Styles');
            $mail->assertDontSeeInHtml('Damro');
            $mail->assertDontSeeInHtml('Merchant Cost Subtotal');
            $mail->assertDontSeeInHtml('Rs.2,400.00');
            $mail->assertDontSeeInHtml('Rs.11,200.00');

            return true;
        });
    }

    public function test_admin_can_tick_single_merchant_and_send_only_their_separated_items_and_costs(): void
    {
        Mail::fake();
        $seeded = $this->seedMultiMerchantOrder();
        $order = $seeded['order'];
        $merchantA = $seeded['merchantA'];

        $response = $this->withToken($this->adminToken())
            ->postJson("/api/admin/orders/{$order->id}/send-to-merchants", [
                'merchant_keys' => [(string) $merchantA->id],
            ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonCount(1, 'data.merchant_dispatches')
            ->assertJsonPath('data.merchant_dispatches.0.merchant_id', $merchantA->id)
            ->assertJsonPath('data.merchant_dispatches.0.recipient_email', 'livingstyles@example.com')
            ->assertJsonPath('data.merchant_dispatches.0.items_count', 3)
            ->assertJsonPath('data.merchant_dispatches.0.cost_total', '7600.00');

        Mail::assertSent(MerchantOrderDispatch::class, 1);
        Mail::assertSent(MerchantOrderDispatch::class, function (MerchantOrderDispatch $mail): bool {
            $mail->assertTo('livingstyles@example.com');
            $mail->assertHasSubject('[Thyaga Mall] Merchant Order #10042 — Living Styles');
            $mail->assertSeeInHtml('Wireless SOS Alarm');
            $mail->assertSeeInHtml('Motion Sensor Light');
            $mail->assertSeeInHtml('Rs.3,800.00');
            $mail->assertSeeInHtml('Rs.1,900.00');
            $mail->assertSeeInHtml('Rs.7,600.00');

            // Must never leak another merchant's items or details
            $mail->assertDontSeeInHtml('Smart Kettle Pro');
            $mail->assertDontSeeInHtml('Damro Electronics');
            $mail->assertDontSeeInHtml('Rs.7,100.00');

            return true;
        });

        $this->assertDatabaseHas('order_merchant_dispatches', [
            'order_id' => $order->id,
            'merchant_id' => $merchantA->id,
            'recipient_email' => 'livingstyles@example.com',
            'items_count' => 3,
        ]);

        // Admin order detail returns saved merchant_dispatches
        $this->withToken($this->adminToken())
            ->getJson("/api/admin/orders/{$order->id}")
            ->assertOk()
            ->assertJsonCount(1, 'data.merchant_dispatches')
            ->assertJsonPath('data.merchant_dispatches.0.merchant_id', $merchantA->id);
    }

    public function test_send_to_merchants_requires_email_if_merchant_lacks_one_and_accepts_override_email(): void
    {
        Mail::fake();
        $seeded = $this->seedMultiMerchantOrder(merchantBEmail: null);
        $order = $seeded['order'];
        $merchantB = $seeded['merchantB'];
        $token = $this->adminToken();

        // Missing email rejected cleanly
        $this->withToken($token)
            ->postJson("/api/admin/orders/{$order->id}/send-to-merchants", [
                'merchant_keys' => [(string) $merchantB->id],
            ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['emails']);

        Mail::assertNothingSent();

        // Inline override email succeeds and sends Damro's item & cost
        $this->withToken($token)
            ->postJson("/api/admin/orders/{$order->id}/send-to-merchants", [
                'merchant_keys' => [(string) $merchantB->id],
                'emails' => [
                    (string) $merchantB->id => 'dispatch@damro.lk',
                ],
            ])
            ->assertOk()
            ->assertJsonPath('data.merchant_dispatches.0.recipient_email', 'dispatch@damro.lk')
            ->assertJsonPath('data.merchant_dispatches.0.cost_total', '7100.00');

        Mail::assertSent(MerchantOrderDispatch::class, function (MerchantOrderDispatch $mail): bool {
            $mail->assertTo('dispatch@damro.lk');
            $mail->assertSeeInHtml('Smart Kettle Pro');
            $mail->assertSeeInHtml('Rs.7,100.00');
            $mail->assertDontSeeInHtml('Wireless SOS Alarm');

            return true;
        });

        $this->assertSame(1, OrderMerchantDispatch::where('order_id', $order->id)->count());
    }

    public function test_admin_without_orders_permission_cannot_send_merchant_dispatches(): void
    {
        Mail::fake();
        $seeded = $this->seedMultiMerchantOrder();
        $order = $seeded['order'];
        $merchantA = $seeded['merchantA'];

        $unauthorizedToken = $this->adminToken('editor');

        $this->withToken($unauthorizedToken)
            ->postJson("/api/admin/orders/{$order->id}/send-to-merchants", [
                'merchant_keys' => [(string) $merchantA->id],
            ])
            ->assertForbidden();

        Mail::assertNothingSent();
    }
}
