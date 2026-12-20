<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class ProductMinimumQuantityTest extends TestCase
{
    use RefreshDatabase;

    private function product(int $stock, int $minimum = 1, bool $active = true): Product
    {
        return Product::create([
            'name' => 'DY Collagen',
            'slug' => 'dy-collagen-'.uniqid(),
            'sku' => 'SKU-'.uniqid(),
            'regular_price' => 1000,
            'stock_quantity' => $stock,
            'min_order_quantity' => $minimum,
            'is_active' => $active,
        ]);
    }

    private function adminToken(): string
    {
        return Admin::create([
            'name' => 'Store Admin',
            'email' => 'admin@thyaga.lk',
            'password' => Hash::make('secret123'),
            'role' => 'editor',
            'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    private function order(Product $product, int $quantity): TestResponse
    {
        return $this->postJson('/api/orders', [
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '10 Havelock Road',
            'shipping_city' => 'Colombo 05',
            'items' => [['product_id' => $product->id, 'quantity' => $quantity]],
            'payment_method' => 'cod',
        ]);
    }

    public function test_admin_sets_and_changes_the_minimum_quantity(): void
    {
        $token = $this->adminToken();

        $id = $this->withToken($token)->postJson('/api/admin/products', [
            'name' => 'DY Collagen',
            'regular_price' => 12800,
            'stock_quantity' => 50,
            'min_order_quantity' => 3,
        ])->assertCreated()->json('data.id');

        $this->assertSame(3, Product::findOrFail($id)->min_order_quantity);

        $this->withToken($token)->putJson("/api/admin/products/{$id}", ['min_order_quantity' => 1])->assertOk();

        $this->assertSame(1, Product::findOrFail($id)->min_order_quantity);
    }

    public function test_new_products_have_no_minimum_unless_one_is_set(): void
    {
        $id = $this->withToken($this->adminToken())->postJson('/api/admin/products', [
            'name' => 'Rice Cooker',
            'regular_price' => 3150,
            'stock_quantity' => 5,
        ])->assertCreated()->json('data.id');

        $this->assertSame(1, Product::findOrFail($id)->min_order_quantity);
    }

    public function test_minimum_quantity_must_be_between_1_and_100(): void
    {
        $token = $this->adminToken();
        $product = $this->product(stock: 50);

        foreach ([0, 101, 'three'] as $invalid) {
            $this->withToken($token)->putJson("/api/admin/products/{$product->id}", ['min_order_quantity' => $invalid])
                ->assertUnprocessable()
                ->assertJsonValidationErrors('min_order_quantity');
        }

        $this->assertSame(1, $product->fresh()->min_order_quantity);
    }

    public function test_orders_below_the_minimum_are_refused_without_taking_stock(): void
    {
        Mail::fake();
        $product = $this->product(stock: 10, minimum: 3);

        $this->order($product, 2)->assertUnprocessable()->assertJsonValidationErrors('items');
        $this->assertDatabaseCount('orders', 0);
        $this->assertSame(10, $product->fresh()->stock_quantity);

        $this->order($product, 3)->assertCreated();
        $this->assertSame(7, $product->fresh()->stock_quantity);
    }

    public function test_product_with_less_stock_than_its_minimum_shows_as_out_of_stock(): void
    {
        $product = $this->product(stock: 2, minimum: 3);

        $this->getJson("/api/products/{$product->slug}")
            ->assertOk()
            ->assertJsonPath('data.product.is_in_stock', false)
            ->assertJsonPath('data.product.min_order_quantity', 3);
    }

    public function test_cart_stock_check_returns_live_stock_and_flags_unavailable_products(): void
    {
        $inStock = $this->product(stock: 8, minimum: 2);
        $soldOut = $this->product(stock: 0);
        $hidden = $this->product(stock: 5, active: false);

        $this->getJson('/api/products/stock?'.http_build_query(['ids' => [$inStock->id, $soldOut->id, $hidden->id, 999999]]))
            ->assertOk()
            ->assertExactJson([
                'success' => true,
                'data' => [
                    ['id' => $inStock->id, 'available' => true, 'stock_quantity' => 8, 'min_order_quantity' => 2],
                    ['id' => $soldOut->id, 'available' => true, 'stock_quantity' => 0, 'min_order_quantity' => 1],
                    ['id' => $hidden->id, 'available' => false, 'stock_quantity' => 5, 'min_order_quantity' => 1],
                    ['id' => 999999, 'available' => false, 'stock_quantity' => 0, 'min_order_quantity' => 1],
                ],
            ]);
    }
}
