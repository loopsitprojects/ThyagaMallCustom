<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Order;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\PersonalAccessToken;
use Tests\TestCase;

class PublicOrderTest extends TestCase
{
    use RefreshDatabase;

    private function customer(string $email): User
    {
        return User::create([
            'name' => 'Customer', 'email' => $email, 'password' => Hash::make('secret-123'), 'role' => 'customer', 'status' => 'active',
        ]);
    }

    private function order(?User $owner = null): Order
    {
        return Order::create([
            'order_number' => 'THY-20261203-ABCDEFGHIJ', 'user_id' => $owner?->id, 'customer_name' => 'Nimali Silva',
            'customer_email' => 'nimali@example.com', 'customer_phone' => '0771234567', 'shipping_address' => '12 Galle Road',
            'shipping_city' => 'Colombo', 'subtotal' => 4000, 'total' => 4000, 'payment_method' => 'cod',
            'voucher_code' => '09297673ZW', 'voucher_redemption_id' => 'RED-1', 'voucher_owner_name' => 'Kamal Perera', 'notes' => 'Ring the bell',
        ]);
    }

    public function test_order_number_alone_shows_the_order_but_not_the_customers_details(): void
    {
        $content = $this->getJson('/api/orders/'.$this->order()->order_number)
            ->assertOk()
            ->assertJsonPath('data.total', '4000.00')
            ->assertJsonPath('data.customer_name', 'Nimali')
            ->assertJsonPath('data.customer_email', 'n***@example.com')
            ->getContent();

        foreach (['Silva', 'nimali@', '0771234567', 'Galle Road', 'RED-1', '09297673ZW', 'Kamal', 'Ring the bell', 'user_id'] as $private) {
            $this->assertStringNotContainsString($private, $content);
        }
    }

    public function test_only_the_customer_who_placed_the_order_sees_their_full_details(): void
    {
        $owner = $this->customer('owner@example.com');
        $order = $this->order($owner);
        $other = $this->customer('other@example.com')->createToken('t', ['customer'])->plainTextToken;

        $this->withToken($other)->getJson("/api/orders/{$order->order_number}")->assertJsonPath('data.shipping_address', 'Address on file');

        $this->app['auth']->forgetGuards();
        $this->withToken($owner->createToken('t', ['customer'])->plainTextToken)
            ->getJson("/api/orders/{$order->order_number}")
            ->assertJsonPath('data.shipping_address', '12 Galle Road')
            ->assertJsonMissingPath('data.voucher_redemption_id');
    }

    public function test_admin_tokens_expire_within_twelve_hours(): void
    {
        Admin::create(['name' => 'A', 'email' => 'a@thyaga.lk', 'password' => Hash::make('admin-pass-123'), 'role' => 'super_admin', 'status' => 'active']);

        $this->postJson('/api/admin/login', ['email' => 'a@thyaga.lk', 'password' => 'admin-pass-123'])->assertOk();

        $this->assertTrue(PersonalAccessToken::sole()->expires_at->lte(now()->addHours(12)));
    }
}
