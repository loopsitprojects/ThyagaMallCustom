<?php

namespace Tests\Feature;

use App\Mail\OrderConfirmation;
use App\Models\Admin;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use App\Services\OrderNumberSettings;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Testing\TestResponse;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class OrderNumberSequenceTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
    }

    private function adminToken(string $role = 'super_admin'): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => "{$role}@thyaga.lk", 'password' => Hash::make('admin-pass-123'),
            'role' => $role, 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    private function startSequence(int $next = 32607, string $prefix = '', int $digits = 1): void
    {
        app(OrderNumberSettings::class)->update(['enabled' => true, 'prefix' => $prefix, 'digits' => $digits, 'next_number' => $next]);
    }

    private function placeOrder(int $quantity = 1): TestResponse
    {
        $product = Product::firstOrCreate(['slug' => 'tea'], [
            'name' => 'Tea', 'sku' => 'TEA-1', 'regular_price' => 5000, 'stock_quantity' => 10, 'is_active' => true,
        ]);

        return $this->postJson('/api/orders', [
            'customer_name' => 'Asreen Rameez', 'customer_email' => 'rameez@example.com', 'customer_phone' => '077 770 0311',
            'shipping_address' => '334 T B Jayah Mawatha', 'shipping_city' => 'Colombo',
            'items' => [['product_id' => $product->id, 'quantity' => $quantity]],
            'payment_method' => 'cod',
        ]);
    }

    public function test_orders_use_simple_sequential_numbers_by_default_and_random_numbers_when_disabled(): void
    {
        $first = $this->placeOrder()->assertCreated();
        $this->assertSame('THY-0001', $first->json('data.order_number'));
        $this->assertNotEmpty($first->json('data.access_key'));

        $second = $this->placeOrder()->assertCreated();
        $this->assertSame('THY-0002', $second->json('data.order_number'));

        app(OrderNumberSettings::class)->update(['enabled' => false]);

        $random = $this->placeOrder()->assertCreated()->assertJsonPath('data.access_key', null)->json('data.order_number');
        $this->assertMatchesRegularExpression('/^THY-\d{8}-[A-Z0-9]{10}$/', $random);
        $this->postJson('/api/orders/track', ['order_number' => $random])->assertOk();
    }

    public function test_admin_starts_the_sequence_and_orders_count_up_from_it(): void
    {
        $this->withToken($this->adminToken())->putJson('/api/admin/order-numbers', [
            'enabled' => true, 'prefix' => 'tm-', 'digits' => 6, 'next_number' => 99,
        ])->assertOk()->assertJsonPath('data.prefix', 'TM-');

        $this->placeOrder()->assertJsonPath('data.order_number', 'TM-000099');
        $this->placeOrder()->assertJsonPath('data.order_number', 'TM-000100');
    }

    public function test_a_failed_order_does_not_use_up_a_number(): void
    {
        $this->startSequence();

        $this->placeOrder(quantity: 50)->assertUnprocessable();

        $this->placeOrder()->assertJsonPath('data.order_number', '32607');
    }

    public function test_saving_without_a_next_number_keeps_the_current_count(): void
    {
        $this->startSequence();
        $this->placeOrder();

        $this->withToken($this->adminToken())->putJson('/api/admin/order-numbers', ['enabled' => true, 'prefix' => '', 'digits' => 1])
            ->assertOk()->assertJsonPath('data.next_number', 32608);
    }

    public function test_used_numbers_are_refused_when_saving_and_skipped_when_counting(): void
    {
        $this->startSequence();
        $this->placeOrder();

        $this->withToken($this->adminToken())->putJson('/api/admin/order-numbers', [
            'enabled' => true, 'prefix' => '', 'digits' => 1, 'next_number' => 32607,
        ])->assertUnprocessable()->assertJsonValidationErrors('next_number');

        $this->startSequence(32606);
        $this->placeOrder()->assertJsonPath('data.order_number', '32606');
        $this->placeOrder()->assertJsonPath('data.order_number', '32608');
    }

    /**
     * @return array<string, array{array<string, mixed>, string}>
     */
    public static function invalidSettings(): array
    {
        return [
            'pipe in prefix' => [['prefix' => 'A|'], 'prefix'],
            'zero' => [['next_number' => 0], 'next_number'],
            'too many digits' => [['digits' => 11], 'digits'],
        ];
    }

    /**
     * @param  array<string, mixed>  $invalid
     */
    #[DataProvider('invalidSettings')]
    public function test_invalid_settings_are_refused(array $invalid, string $field): void
    {
        $this->withToken($this->adminToken())
            ->putJson('/api/admin/order-numbers', ['enabled' => true, 'prefix' => '', 'digits' => 1, ...$invalid])
            ->assertUnprocessable()->assertJsonValidationErrors($field);
    }

    public function test_only_staff_with_the_orders_permission_can_change_the_sequence(): void
    {
        $this->putJson('/api/admin/order-numbers', [])->assertUnauthorized();
        $this->withToken($this->adminToken('editor'))->putJson('/api/admin/order-numbers', [])->assertForbidden();
    }

    public function test_a_sequential_order_cannot_be_opened_with_its_number_alone(): void
    {
        $this->startSequence();
        $this->placeOrder();

        $this->getJson('/api/orders/32607')->assertNotFound()->assertDontSee('Asreen');
        $this->postJson('/api/orders/track', ['order_number' => '32607'])->assertNotFound();
        $this->postJson('/api/orders/track', ['order_number' => '32607', 'key' => 'wrong'])->assertNotFound();
        $this->postJson('/api/orders/track', ['order_number' => '32607', 'contact' => 'other@example.com'])->assertNotFound();
        $this->postJson('/api/orders/track', ['order_number' => '32607', 'contact' => '0311'])->assertNotFound();
    }

    public function test_the_key_email_or_phone_opens_a_sequential_order(): void
    {
        $this->startSequence();
        $key = $this->placeOrder()->json('data.access_key');

        foreach ([['key' => $key], ['contact' => 'Rameez@Example.com '], ['contact' => '+94777700311']] as $proof) {
            $this->postJson('/api/orders/track', ['order_number' => '32607', ...$proof])
                ->assertOk()->assertJsonPath('data.order_number', '32607')->assertJsonMissingPath('data.access_key');
        }
    }

    public function test_the_signed_in_owner_opens_a_sequential_order_without_a_key(): void
    {
        $this->startSequence();
        $this->placeOrder();
        $customer = User::factory()->create();
        Order::firstOrFail()->update(['user_id' => $customer->id]);

        $this->withToken($customer->createToken('t', ['customer'])->plainTextToken)
            ->postJson('/api/orders/track', ['order_number' => '32607'])->assertOk();
    }

    public function test_the_customer_email_links_with_the_key_and_staff_never_receive_it(): void
    {
        $this->startSequence();
        $key = $this->placeOrder()->json('data.access_key');

        (new OrderConfirmation(Order::firstOrFail()))->assertSeeInHtml("order_number=32607&amp;key={$key}", false);
        $this->withToken($this->adminToken())->getJson('/api/admin/orders')->assertOk()->assertDontSee($key);
    }
}
