<?php

namespace Tests\Feature;

use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class ShippingFeeTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
    }

    private function createProduct(float $price): Product
    {
        return Product::create([
            'name' => 'Test Product '.$price,
            'slug' => 'test-product-'.$price.'-'.uniqid(),
            'sku' => 'SKU-'.uniqid(),
            'regular_price' => $price,
            'stock_quantity' => 20,
            'is_active' => true,
        ]);
    }

    public function test_colombo_1_to_15_over_2999_receives_free_shipping(): void
    {
        $product = $this->createProduct(3500);

        $this->postJson('/api/orders', [
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '10 Havelock Road',
            'shipping_city' => 'Colombo 05',
            'shipping_postal_code' => '00500',
            'items' => [['product_id' => $product->id, 'quantity' => 1]],
            'payment_method' => 'cod',
        ])
            ->assertCreated()
            ->assertJsonPath('data.shipping_fee', '0.00');

        $this->postJson('/api/orders', [
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun2@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '22 Baseline Road',
            'shipping_city' => 'Colombo',
            'shipping_postal_code' => '01500',
            'items' => [['product_id' => $product->id, 'quantity' => 1]],
            'payment_method' => 'cod',
        ])
            ->assertCreated()
            ->assertJsonPath('data.shipping_fee', '0.00');

        $this->postJson('/api/orders', [
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun3@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '5 York Street',
            'shipping_city' => 'Colombo 1',
            'items' => [['product_id' => $product->id, 'quantity' => 1]],
            'payment_method' => 'cod',
        ])
            ->assertCreated()
            ->assertJsonPath('data.shipping_fee', '0.00');
    }

    public function test_outside_colombo_1_to_15_over_2999_is_charged_outstation_delivery(): void
    {
        $product = $this->createProduct(4500);

        foreach ([
            ['city' => 'Kandy', 'postal' => '20000'],
            ['city' => 'Nugegoda', 'postal' => '10250'],
            ['city' => 'Dehiwala', 'postal' => '10350'],
            ['city' => 'Colombo 16', 'postal' => ''],
            ['city' => 'Colombo', 'postal' => ''],
        ] as $idx => $location) {
            $payload = [
                'customer_name' => 'Kamal Silva',
                'customer_email' => "kamal{$idx}@example.com",
                'customer_phone' => '0771234567',
                'shipping_address' => '45 Main Street',
                'shipping_city' => $location['city'],
                'items' => [['product_id' => $product->id, 'quantity' => 1]],
                'payment_method' => 'cod',
            ];
            if ($location['postal'] !== '') {
                $payload['shipping_postal_code'] = $location['postal'];
            }

            $this->postJson('/api/orders', $payload)
                ->assertCreated()
                ->assertJsonPath('data.shipping_fee', '500.00');
        }
    }

    public function test_colombo_1_to_15_below_2999_is_charged_colombo_delivery(): void
    {
        $product = $this->createProduct(2500);

        $this->postJson('/api/orders', [
            'customer_name' => 'Nimali Perera',
            'customer_email' => 'nimali@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '10 Galle Road',
            'shipping_city' => 'Colombo 03',
            'shipping_postal_code' => '00300',
            'items' => [['product_id' => $product->id, 'quantity' => 1]],
            'payment_method' => 'cod',
        ])
            ->assertCreated()
            ->assertJsonPath('data.shipping_fee', '400.00')
            ->assertJsonPath('data.total', '2900.00');
    }
}
