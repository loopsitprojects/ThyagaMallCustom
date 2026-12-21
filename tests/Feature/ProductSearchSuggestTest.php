<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductSearchSuggestTest extends TestCase
{
    use RefreshDatabase;

    private function product(string $name, array $overrides = []): Product
    {
        return Product::create([
            'name' => $name,
            'slug' => str($name)->slug().'-'.uniqid(),
            'sku' => 'SKU-'.uniqid(),
            'regular_price' => 1000,
            'stock_quantity' => 10,
            'is_active' => true,
            ...$overrides,
        ]);
    }

    /**
     * @return list<string>
     */
    private function suggestedNames(string $query): array
    {
        return collect($this->getJson('/api/products/suggest?q='.urlencode($query))->assertOk()->json('data.products'))
            ->pluck('name')
            ->all();
    }

    public function test_every_typed_word_must_appear_and_names_starting_with_the_phrase_come_first(): void
    {
        $this->product('Stainless Rice Cooker');
        $this->product('Rice Cooker 1.8L');
        $this->product('Electric Kettle');
        $this->product('Rice Bowl Set');

        $this->assertSame(['Rice Cooker 1.8L', 'Stainless Rice Cooker'], $this->suggestedNames('rice cooker'));
        $this->assertSame(['Rice Cooker 1.8L', 'Stainless Rice Cooker'], $this->suggestedNames('cooker rice'));
    }

    public function test_hidden_products_are_left_out_and_out_of_stock_ones_come_last(): void
    {
        $this->product('Collagen Powder Sold Out', ['stock_quantity' => 0]);
        $this->product('Collagen Powder', ['stock_quantity' => 5]);
        $this->product('Collagen Powder Hidden', ['is_active' => false]);

        $this->assertSame(['Collagen Powder', 'Collagen Powder Sold Out'], $this->suggestedNames('collagen'));

        $this->getJson('/api/products/suggest?q=collagen')
            ->assertJsonPath('data.products.0.in_stock', true)
            ->assertJsonPath('data.products.1.in_stock', false);
    }

    public function test_suggestions_show_the_sale_price_and_at_most_six_products(): void
    {
        $this->product('Travel Mug', ['regular_price' => 2000, 'sale_price' => 1500]);
        foreach (range(1, 7) as $number) {
            $this->product("Travel Pillow {$number}");
        }

        $response = $this->getJson('/api/products/suggest?q=travel')->assertOk();

        $this->assertCount(6, $response->json('data.products'));
        $this->getJson('/api/products/suggest?q=travel mug')
            ->assertJsonPath('data.products.0.price', 1500)
            ->assertJsonPath('data.products.0.regular_price', 2000);
    }

    public function test_matching_categories_and_brands_are_suggested(): void
    {
        Category::create(['name' => 'Kitchen Appliances', 'slug' => 'kitchen-appliances', 'is_active' => true]);
        Category::create(['name' => 'Kitchen Hidden', 'slug' => 'kitchen-hidden', 'is_active' => false]);
        Brand::create(['name' => 'KitchenAid', 'slug' => 'kitchenaid', 'is_active' => true]);

        $this->getJson('/api/products/suggest?q=kitchen')
            ->assertOk()
            ->assertJsonPath('data.categories', [['name' => 'Kitchen Appliances', 'slug' => 'kitchen-appliances']])
            ->assertJsonPath('data.brands', [['name' => 'KitchenAid', 'slug' => 'kitchenaid']]);
    }

    public function test_a_single_letter_suggests_names_with_a_word_starting_with_it(): void
    {
        $this->product('Rice Cooker');
        $this->product('Stainless Rice Bowl');
        $this->product('Beauty Cream');
        Category::create(['name' => 'Rice & Grains', 'slug' => 'rice-grains', 'is_active' => true]);
        Category::create(['name' => 'Beverages', 'slug' => 'beverages', 'is_active' => true]);

        $this->assertSame(['Rice Cooker', 'Stainless Rice Bowl'], $this->suggestedNames('r'));
        $this->getJson('/api/products/suggest?q=r')
            ->assertJsonPath('data.categories', [['name' => 'Rice & Grains', 'slug' => 'rice-grains']]);
    }

    public function test_wildcards_alone_return_nothing(): void
    {
        $this->product('Rice Cooker');

        $this->assertSame([], $this->suggestedNames('%%'));
        $this->assertSame([], $this->suggestedNames('_'));
        $this->getJson('/api/products/suggest')->assertUnprocessable()->assertJsonValidationErrors('q');
    }

    public function test_see_all_results_finds_the_same_products_in_any_word_order(): void
    {
        $this->product('Rice Cooker 1.8L');
        $this->product('Electric Kettle');

        $names = collect($this->getJson('/api/products?search='.urlencode('cooker rice'))->assertOk()->json('data'))->pluck('name')->all();

        $this->assertSame(['Rice Cooker 1.8L'], $names);
    }
}
