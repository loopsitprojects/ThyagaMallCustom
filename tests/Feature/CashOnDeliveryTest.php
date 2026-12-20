<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class CashOnDeliveryTest extends TestCase
{
    use RefreshDatabase;

    private Product $product;

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
        config(['thyaga.cash_on_delivery' => false]);

        $this->product = Product::create([
            'name' => 'Rice Cooker',
            'slug' => 'rice-cooker',
            'sku' => 'SKU-RICE',
            'regular_price' => 3150,
            'stock_quantity' => 10,
            'is_active' => true,
        ]);
    }

    private function placeOrder(string $paymentMethod): TestResponse
    {
        return $this->postJson('/api/orders', [
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '10 Havelock Road',
            'shipping_city' => 'Kandy',
            'items' => [['product_id' => $this->product->id, 'quantity' => 2]],
            'payment_method' => $paymentMethod,
        ]);
    }

    public function test_cash_payment_methods_are_refused_without_taking_stock(): void
    {
        foreach (['cod', 'voucher_cod'] as $paymentMethod) {
            $this->placeOrder($paymentMethod)->assertUnprocessable()->assertJsonValidationErrors('payment_method');
        }

        $this->assertDatabaseCount('orders', 0);
        $this->assertSame(10, $this->product->fresh()->stock_quantity);
    }

    public function test_voucher_payment_is_refused_when_a_balance_is_left_to_pay(): void
    {
        $this->placeOrder('voucher')->assertUnprocessable()->assertJsonValidationErrors('payment_method');

        $this->assertDatabaseCount('orders', 0);
        $this->assertSame(10, $this->product->fresh()->stock_quantity);
    }

    public function test_card_orders_are_still_accepted(): void
    {
        config(['webxpay.public_key' => openssl_pkey_get_details(openssl_pkey_new(['private_key_bits' => 2048]))['key']]);

        $this->placeOrder('card')
            ->assertCreated()
            ->assertJsonPath('data.redirect_required', true);

        $this->assertSame('card', Order::sole()->payment_method);
    }
}
