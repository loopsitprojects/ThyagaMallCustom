<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Product;
use App\Services\StorePickupSettings;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class CardPaymentsTest extends TestCase
{
    use RefreshDatabase;

    private Product $product;

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
        config(['thyaga.cash_on_delivery' => false]);

        $this->product = Product::create([
            'name' => 'Rice Cooker', 'slug' => 'rice-cooker', 'sku' => 'SKU-RICE',
            'regular_price' => 3150, 'stock_quantity' => 10, 'is_active' => true,
        ]);
    }

    /**
     * @param  list<string>|null  $permissions
     */
    private function adminToken(string $role = 'super_admin', ?array $permissions = null): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => fake()->unique()->safeEmail(), 'password' => Hash::make('admin-pass-123'),
            'role' => $role, 'status' => 'active', 'permissions' => $permissions,
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    /**
     * @param  array<string, mixed>  $overrides
     */
    private function placeOrder(string $paymentMethod, array $overrides = []): TestResponse
    {
        return $this->postJson('/api/orders', $overrides + [
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '10 Havelock Road',
            'shipping_city' => 'Kandy',
            'items' => [['product_id' => $this->product->id, 'quantity' => 2]],
            'payment_method' => $paymentMethod,
        ]);
    }

    public function test_card_payment_is_off_until_an_admin_turns_it_on(): void
    {
        $this->getJson('/api/card-payments')->assertOk()->assertJsonPath('data.enabled', false);

        foreach (['card', 'webxpay'] as $paymentMethod) {
            $this->placeOrder($paymentMethod)
                ->assertUnprocessable()
                ->assertJsonPath('errors.payment_method.0', 'Card payment is not available right now. Please choose another way to pay.');
        }

        $this->assertDatabaseCount('orders', 0);
        $this->assertSame(10, $this->product->fresh()->stock_quantity);

        $this->withToken($this->adminToken())->putJson('/api/admin/card-payments', ['enabled' => true])
            ->assertOk()
            ->assertJsonPath('data.enabled', true);
        $this->assertDatabaseHas('activity_logs', ['action' => 'UPDATE_CARD_PAYMENTS']);

        $this->getJson('/api/card-payments')->assertJsonPath('data.enabled', true);
        $this->placeOrder('card')->assertCreated()->assertJsonPath('data.redirect_required', true);
    }

    public function test_without_card_payment_a_part_paid_home_delivery_is_pointed_to_store_pickup(): void
    {
        $this->placeOrder('voucher')
            ->assertUnprocessable()
            ->assertJsonPath(
                'errors.payment_method.0',
                'Your voucher does not cover the full amount. Card payment is not available right now, so please choose store pickup and pay the rest at the store.',
            );

        $this->assertDatabaseCount('orders', 0);
    }

    public function test_pickup_orders_can_still_be_paid_at_the_store_without_card_payment(): void
    {
        app(StorePickupSettings::class)->update(['pay_at_store' => true]);
        app(StorePickupSettings::class)->update([
            'enabled' => true, 'name' => 'Thyaga Mall Store', 'address' => '2A, Suleiman Terrace', 'city' => 'Colombo 05',
            'phone' => null, 'opening_hours' => 'Weekdays 8.30 to 5.00', 'instructions' => 'Bring your order number.',
        ]);

        $this->placeOrder('cod', ['delivery_method' => 'pickup'])->assertCreated();
    }

    public function test_only_admins_with_the_card_payments_permission_can_change_it(): void
    {
        $this->putJson('/api/admin/card-payments', ['enabled' => true])->assertUnauthorized();
        $this->withToken($this->adminToken('editor'))->putJson('/api/admin/card-payments', ['enabled' => true])->assertForbidden();
        $this->app['auth']->forgetGuards();
        $this->withToken($this->adminToken('manager', ['orders']))->putJson('/api/admin/card-payments', ['enabled' => true])->assertForbidden();

        $this->getJson('/api/card-payments')->assertJsonPath('data.enabled', false);

        $this->app['auth']->forgetGuards();
        $this->withToken($this->adminToken('manager'))->putJson('/api/admin/card-payments', ['enabled' => true])->assertOk();
        $this->getJson('/api/card-payments')->assertJsonPath('data.enabled', true);
    }

    public function test_card_payments_setting_returns_422_for_a_missing_or_invalid_value(): void
    {
        $token = $this->adminToken();

        $this->withToken($token)->putJson('/api/admin/card-payments', [])->assertUnprocessable()->assertJsonValidationErrors('enabled');
        $this->withToken($token)->putJson('/api/admin/card-payments', ['enabled' => 'maybe'])->assertUnprocessable()->assertJsonValidationErrors('enabled');

        $this->getJson('/api/card-payments')->assertJsonPath('data.enabled', false);
    }
}
