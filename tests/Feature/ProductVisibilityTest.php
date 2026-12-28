<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\FlashSale;
use App\Models\FlashSaleItem;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ProductVisibilityTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @param  array<string, mixed>  $attributes
     */
    private function product(array $attributes = []): Product
    {
        return Product::create($attributes + [
            'name' => 'Spray Mop', 'slug' => 'spray-mop-'.uniqid(), 'sku' => 'MOP-'.uniqid(),
            'regular_price' => 2000, 'stock_quantity' => 10, 'is_active' => true,
        ]);
    }

    private function adminToken(): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => 'admin@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    public function test_admin_can_hide_a_product_and_show_it_again_without_changing_anything_else(): void
    {
        $product = $this->product(['name' => 'Spray Mop', 'regular_price' => 2000]);
        $token = $this->adminToken();

        $this->withToken($token)->putJson("/api/admin/products/{$product->id}", ['is_active' => false])->assertOk();

        $this->assertFalse($product->fresh()->is_active);
        $this->assertSame('Spray Mop', $product->fresh()->name);
        $this->getJson("/api/products/{$product->slug}")->assertNotFound();
        $this->getJson('/api/products')->assertJsonCount(0, 'data');

        $this->withToken($token)->putJson("/api/admin/products/{$product->id}", ['is_active' => true])->assertOk();

        $this->getJson("/api/products/{$product->slug}")->assertOk();
    }

    public function test_hidden_products_are_left_out_of_the_flash_sale(): void
    {
        $visible = $this->product(['name' => 'Visible Mop']);
        $hidden = $this->product(['name' => 'Hidden Mop', 'is_active' => false]);
        $sale = FlashSale::create([
            'title' => 'Flash Deals', 'start_time' => now()->subHour(), 'end_time' => now()->addHour(), 'is_active' => true,
        ]);
        foreach ([$visible, $hidden] as $index => $product) {
            FlashSaleItem::create([
                'flash_sale_id' => $sale->id, 'product_id' => $product->id, 'flash_price' => 1500,
                'quantity_limit' => 10, 'quantity_sold' => 0, 'sort_order' => $index,
            ]);
        }

        $this->getJson('/api/flash-sale/active')
            ->assertOk()
            ->assertJsonCount(1, 'data.items')
            ->assertJsonPath('data.items.0.product.name', 'Visible Mop');
    }

    public function test_admin_can_list_only_hidden_products(): void
    {
        $this->product(['name' => 'Visible Mop']);
        $this->product(['name' => 'Hidden Mop', 'is_active' => false]);

        $this->withToken($this->adminToken())
            ->getJson('/api/admin/products?hidden_only=1')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.name', 'Hidden Mop');
    }
}
