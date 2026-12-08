<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ProductListingTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @return array<string, array{string}>
     */
    public static function sorts(): array
    {
        return [
            'newest' => ['newest'], 'price low to high' => ['price_asc'], 'price high to low' => ['price_desc'],
            'rating' => ['rating'], 'popular' => ['popular'],
        ];
    }

    #[DataProvider('sorts')]
    public function test_products_that_tie_on_the_sort_are_listed_in_a_fixed_order_across_pages(string $sort): void
    {
        $this->freezeTime();
        $ids = collect(range(1, 7))->map(fn (int $number): int => Product::create([
            'name' => "Mug {$number}", 'slug' => "mug-{$number}", 'sku' => "MUG-{$number}",
            'regular_price' => 500, 'stock_quantity' => 5, 'is_active' => true,
        ])->id);

        $listed = collect([1, 2, 3])->flatMap(
            fn (int $page): array => $this->getJson("/api/products?sort={$sort}&per_page=3&page={$page}")->assertOk()->json('data.*.id'),
        );

        $this->assertSame($ids->reverse()->values()->all(), $listed->all());
    }

    public function test_products_can_be_filtered_by_brand_slug(): void
    {
        $brandA = Brand::create(['name' => 'Samsung', 'slug' => 'samsung', 'is_active' => true]);
        $brandB = Brand::create(['name' => 'Philips', 'slug' => 'philips', 'is_active' => true]);

        Product::create([
            'name' => 'Samsung Galaxy Buds',
            'slug' => 'samsung-galaxy-buds',
            'sku' => 'SAM-1',
            'brand_id' => $brandA->id,
            'regular_price' => 15000,
            'stock_quantity' => 5,
            'is_active' => true,
        ]);

        Product::create([
            'name' => 'Philips Kettle',
            'slug' => 'philips-kettle',
            'sku' => 'PHI-1',
            'brand_id' => $brandB->id,
            'regular_price' => 12000,
            'stock_quantity' => 5,
            'is_active' => true,
        ]);

        $this->getJson('/api/products?brand=samsung')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.name', 'Samsung Galaxy Buds')
            ->assertJsonPath('data.0.brand.slug', 'samsung');

        $this->getJson('/api/products?brand=samsung,philips')
            ->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_brands_endpoint_can_be_scoped_by_category_for_category_filters(): void
    {
        $electronics = Category::create(['name' => 'Electronics', 'slug' => 'electronics', 'is_active' => true]);
        $audioSub = Category::create([
            'parent_id' => $electronics->id,
            'name' => 'Audio',
            'slug' => 'audio',
            'is_active' => true,
        ]);
        $food = Category::create(['name' => 'Food', 'slug' => 'food', 'is_active' => true]);

        $samsung = Brand::create(['name' => 'Samsung', 'slug' => 'samsung', 'is_active' => true, 'sort_order' => 1]);
        $philips = Brand::create(['name' => 'Philips', 'slug' => 'philips', 'is_active' => true, 'sort_order' => 2]);
        $cadbury = Brand::create(['name' => 'Cadbury', 'slug' => 'cadbury', 'is_active' => true, 'sort_order' => 3]);

        Product::create([
            'category_id' => $audioSub->id,
            'brand_id' => $samsung->id,
            'name' => 'Samsung Soundbar',
            'slug' => 'samsung-soundbar',
            'sku' => 'EL-1',
            'regular_price' => 45000,
            'stock_quantity' => 5,
            'is_active' => true,
        ]);

        Product::create([
            'category_id' => $electronics->id,
            'brand_id' => $philips->id,
            'name' => 'Philips Blender',
            'slug' => 'philips-blender',
            'sku' => 'EL-2',
            'regular_price' => 18000,
            'stock_quantity' => 5,
            'is_active' => true,
        ]);

        Product::create([
            'category_id' => $food->id,
            'brand_id' => $cadbury->id,
            'name' => 'Dairy Milk',
            'slug' => 'dairy-milk',
            'sku' => 'FD-1',
            'regular_price' => 950,
            'stock_quantity' => 10,
            'is_active' => true,
        ]);

        $this->getJson('/api/brands?category=electronics')
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonFragment(['slug' => 'samsung', 'products_count' => 1])
            ->assertJsonFragment(['slug' => 'philips', 'products_count' => 1])
            ->assertJsonMissing(['slug' => 'cadbury']);

        $this->getJson('/api/brands?category=food')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'cadbury')
            ->assertJsonPath('data.0.products_count', 1);

        $this->getJson('/api/products?category=electronics&brand=samsung')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'samsung-soundbar');
    }
}
