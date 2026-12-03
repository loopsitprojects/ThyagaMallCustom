<?php

namespace Tests\Feature;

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
}
