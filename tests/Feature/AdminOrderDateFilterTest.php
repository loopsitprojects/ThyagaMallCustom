<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Order;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AdminOrderDateFilterTest extends TestCase
{
    use RefreshDatabase;

    private function adminToken(): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => 'admin@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    private function orderPlacedAt(string $orderNumber, string $placedAt): Order
    {
        $order = Order::create([
            'order_number' => $orderNumber, 'customer_name' => 'Kasun Perera', 'customer_email' => 'kasun@example.com',
            'customer_phone' => '0771234567', 'shipping_address' => '334 T B Jayah Mawatha', 'shipping_city' => 'Colombo',
            'subtotal' => 1000, 'shipping_fee' => 0, 'total' => 1000,
            'payment_method' => 'cod', 'payment_status' => 'pending', 'order_status' => 'pending',
        ]);
        $order->forceFill(['created_at' => Carbon::parse($placedAt, 'Asia/Colombo')])->save();

        return $order;
    }

    public function test_orders_can_be_limited_to_whole_days_in_sri_lanka_time(): void
    {
        $this->orderPlacedAt('ORD-BEFORE', '2026-12-28 23:59:00');
        $this->orderPlacedAt('ORD-FIRST', '2026-12-29 00:00:00');
        $this->orderPlacedAt('ORD-LAST', '2026-12-30 23:59:00');
        $this->orderPlacedAt('ORD-AFTER', '2026-12-31 00:01:00');
        $token = $this->adminToken();

        $this->withToken($token)->getJson('/api/admin/orders?date_from=2026-12-29&date_to=2026-12-30')
            ->assertOk()
            ->assertJsonPath('data.*.order_number', ['ORD-LAST', 'ORD-FIRST'])
            ->assertJsonPath('pagination.total', 2);

        $this->withToken($token)->getJson('/api/admin/orders?date_from=2026-12-31')
            ->assertOk()
            ->assertJsonPath('data.*.order_number', ['ORD-AFTER']);

        $this->withToken($token)->getJson('/api/admin/orders?date_to=2026-12-28')
            ->assertOk()
            ->assertJsonPath('data.*.order_number', ['ORD-BEFORE']);
    }

    public function test_a_date_range_that_ends_before_it_starts_is_refused(): void
    {
        $this->withToken($this->adminToken())->getJson('/api/admin/orders?date_from=2026-12-30&date_to=2026-12-29')
            ->assertUnprocessable()
            ->assertJsonValidationErrors('date_to');
    }
}
