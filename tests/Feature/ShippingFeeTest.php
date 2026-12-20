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

    public function test_delivery_is_free_for_every_order_amount_and_location(): void
    {
        foreach ([
            ['price' => 3500, 'city' => 'Colombo 05', 'postal' => '00500'],
            ['price' => 2500, 'city' => 'Colombo 03', 'postal' => '00300'],
            ['price' => 4500, 'city' => 'Kandy', 'postal' => '20000'],
            ['price' => 900, 'city' => 'Jaffna', 'postal' => '40000'],
        ] as $idx => $order) {
            $product = $this->createProduct($order['price']);

            $this->postJson('/api/orders', [
                'customer_name' => 'Kasun Perera',
                'customer_email' => "kasun{$idx}@example.com",
                'customer_phone' => '0771234567',
                'shipping_address' => '10 Main Street',
                'shipping_city' => $order['city'],
                'shipping_postal_code' => $order['postal'],
                'items' => [['product_id' => $product->id, 'quantity' => 1]],
                'payment_method' => 'cod',
            ])
                ->assertCreated()
                ->assertJsonPath('data.shipping_fee', '0.00')
                ->assertJsonPath('data.total', number_format($order['price'], 2, '.', ''));
        }
    }
}
