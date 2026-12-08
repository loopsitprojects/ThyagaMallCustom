<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\Admin;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderMerchantDispatch;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class OrderDeleteTest extends TestCase
{
    use RefreshDatabase;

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
     * @return array{order: Order, productA: Product, productB: Product}
     */
    private function seedOrderWithProducts(): array
    {
        $category = Category::create([
            'name' => 'Electronics',
            'slug' => 'electronics',
            'is_active' => true,
        ]);

        $productA = Product::create([
            'category_id' => $category->id,
            'name' => 'Bluetooth Speaker',
            'slug' => 'bluetooth-speaker',
            'regular_price' => 4500,
            'stock_quantity' => 5,
            'is_active' => true,
        ]);

        $productB = Product::create([
            'category_id' => $category->id,
            'name' => 'USB-C Hub',
            'slug' => 'usb-c-hub',
            'regular_price' => 3000,
            'stock_quantity' => 2,
            'is_active' => true,
        ]);

        $order = Order::create([
            'order_number' => 'THY-9001',
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '10 Galle Road',
            'shipping_city' => 'Colombo 03',
            'shipping_postal_code' => '00300',
            'delivery_method' => 'delivery',
            'subtotal' => 12000,
            'discount' => 0,
            'shipping_fee' => 0,
            'total' => 12000,
            'payment_method' => 'cod',
            'payment_status' => 'pending',
            'order_status' => 'pending',
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $productA->id,
            'product_name' => $productA->name,
            'unit_price' => 4500,
            'quantity' => 2,
            'total_price' => 9000,
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $productB->id,
            'product_name' => $productB->name,
            'unit_price' => 3000,
            'quantity' => 1,
            'total_price' => 3000,
        ]);

        OrderMerchantDispatch::create([
            'order_id' => $order->id,
            'merchant_id' => null,
            'merchant_name' => 'Thyaga In-House / Direct',
            'recipient_email' => 'dispatch@thyaga.lk',
            'sent_at' => now(),
            'items_count' => 3,
            'cost_total' => 0,
        ]);

        return [
            'order' => $order,
            'productA' => $productA,
            'productB' => $productB,
        ];
    }

    public function test_super_admin_can_delete_order_and_product_stock_is_restored(): void
    {
        $seeded = $this->seedOrderWithProducts();
        $order = $seeded['order'];
        $productA = $seeded['productA'];
        $productB = $seeded['productB'];

        $response = $this->withToken($this->adminToken('super_admin'))
            ->deleteJson("/api/admin/orders/{$order->id}");

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.order_id', $order->id)
            ->assertJsonPath('data.order_number', 'THY-9001')
            ->assertJsonPath('data.restored_units', 3);

        $this->assertDatabaseMissing('orders', ['id' => $order->id]);
        $this->assertDatabaseMissing('order_items', ['order_id' => $order->id]);
        $this->assertDatabaseMissing('order_merchant_dispatches', ['order_id' => $order->id]);

        $this->assertSame(7, $productA->fresh()?->stock_quantity);
        $this->assertSame(3, $productB->fresh()?->stock_quantity);

        $this->assertTrue(
            ActivityLog::where('action', 'DELETE_ORDER')
                ->where('description', 'like', '%THY-9001%restored 3 unit(s)%')
                ->exists()
        );
    }

    public function test_deleting_order_restores_remaining_products_even_if_one_product_was_deleted(): void
    {
        $seeded = $this->seedOrderWithProducts();
        $order = $seeded['order'];
        $productA = $seeded['productA'];
        $productB = $seeded['productB'];

        $productB->delete();

        $this->withToken($this->adminToken('super_admin'))
            ->deleteJson("/api/admin/orders/{$order->id}")
            ->assertOk()
            ->assertJsonPath('data.restored_units', 2);

        $this->assertDatabaseMissing('orders', ['id' => $order->id]);
        $this->assertSame(7, $productA->fresh()?->stock_quantity);
    }

    public function test_non_super_admin_users_cannot_delete_orders(): void
    {
        $seeded = $this->seedOrderWithProducts();
        $order = $seeded['order'];
        $productA = $seeded['productA'];
        $productB = $seeded['productB'];

        $customer = User::create([
            'name' => 'Customer',
            'email' => 'customer@example.com',
            'password' => Hash::make('customer-pass-123'),
            'role' => 'customer',
            'status' => 'active',
        ]);
        $customerToken = $customer->createToken('customer-token', ['customer'])->plainTextToken;

        $this->deleteJson("/api/admin/orders/{$order->id}")->assertUnauthorized();
        $this->withToken($customerToken)->deleteJson("/api/admin/orders/{$order->id}")->assertForbidden();
        $this->withToken($this->adminToken('editor'))->deleteJson("/api/admin/orders/{$order->id}")->assertForbidden();
        $this->withToken($this->adminToken('manager'))->deleteJson("/api/admin/orders/{$order->id}")->assertForbidden();

        $this->assertDatabaseHas('orders', ['id' => $order->id]);
        $this->assertSame(5, $productA->fresh()?->stock_quantity);
        $this->assertSame(2, $productB->fresh()?->stock_quantity);
    }
}
