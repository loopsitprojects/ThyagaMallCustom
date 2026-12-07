<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\Admin;
use App\Models\Order;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class OrderBulkStatusTest extends TestCase
{
    use RefreshDatabase;

    private function adminToken(string $role = 'super_admin'): string
    {
        return Admin::create([
            'name' => 'Admin User',
            'email' => $role.'-'.uniqid().'@thyaga.lk',
            'password' => Hash::make('admin-pass-123'),
            'role' => $role,
            'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    private function createOrder(string $orderNumber, string $status = 'pending'): Order
    {
        return Order::create([
            'order_number' => $orderNumber,
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '10 Galle Road',
            'shipping_city' => 'Colombo 03',
            'shipping_postal_code' => '00300',
            'delivery_method' => 'delivery',
            'subtotal' => 2500,
            'discount' => 0,
            'shipping_fee' => 350,
            'total' => 2850,
            'payment_method' => 'cod',
            'payment_status' => 'pending',
            'order_status' => $status,
        ]);
    }

    public function test_admin_can_bulk_update_status_for_multiple_selected_orders(): void
    {
        $order1 = $this->createOrder('THY-1001', 'pending');
        $order2 = $this->createOrder('THY-1002', 'processing');
        $untouched = $this->createOrder('THY-1003', 'pending');

        $response = $this->withToken($this->adminToken('manager'))
            ->putJson('/api/admin/orders/bulk-status', [
                'order_ids' => [$order1->id, $order2->id],
                'order_status' => 'shipped',
            ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.updated_count', 2)
            ->assertJsonPath('data.order_status', 'shipped')
            ->assertJsonCount(2, 'data.order_ids');

        $this->assertSame('shipped', $order1->fresh()?->order_status);
        $this->assertSame('shipped', $order2->fresh()?->order_status);
        $this->assertSame('pending', $untouched->fresh()?->order_status);

        $this->assertTrue(
            ActivityLog::where('action', 'UPDATE_ORDER')
                ->where('description', 'like', '%Bulk updated 2 order(s) fulfillment status to SHIPPED%')
                ->exists()
        );
    }

    public function test_bulk_status_update_validates_order_ids_and_status(): void
    {
        $order = $this->createOrder('THY-2001', 'pending');
        $token = $this->adminToken();

        $this->withToken($token)
            ->putJson('/api/admin/orders/bulk-status', [
                'order_ids' => [],
                'order_status' => 'shipped',
            ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['order_ids']);

        $this->withToken($token)
            ->putJson('/api/admin/orders/bulk-status', [
                'order_ids' => [$order->id, 999999],
                'order_status' => 'shipped',
            ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['order_ids.1']);

        $this->withToken($token)
            ->putJson('/api/admin/orders/bulk-status', [
                'order_ids' => [$order->id],
                'order_status' => 'invalid_status',
            ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['order_status']);

        $this->assertSame('pending', $order->fresh()?->order_status);
    }

    public function test_admin_without_orders_permission_cannot_bulk_update_orders(): void
    {
        $order = $this->createOrder('THY-3001', 'pending');

        $this->putJson('/api/admin/orders/bulk-status', [
            'order_ids' => [$order->id],
            'order_status' => 'delivered',
        ])->assertUnauthorized();

        $this->withToken($this->adminToken('editor'))
            ->putJson('/api/admin/orders/bulk-status', [
                'order_ids' => [$order->id],
                'order_status' => 'delivered',
            ])
            ->assertForbidden();

        $this->assertSame('pending', $order->fresh()?->order_status);
    }
}
