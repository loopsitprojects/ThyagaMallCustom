<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use Database\Seeders\ThyagaCategorySeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ThyagaCategorySeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_missing_thyaga_categories_are_added_and_shown_on_the_storefront(): void
    {
        $this->seed(ThyagaCategorySeeder::class);

        $this->assertSame(
            ['Wellness', 'Gifts', 'Sports Nutrition', 'Sports and Gaming'],
            Category::orderBy('sort_order')->pluck('name')->all(),
        );
        $this->assertStringContainsString('images.unsplash.com', (string) Category::where('slug', 'sports-and-gaming')->value('image'));
        $this->assertNotNull(Category::where('slug', 'gifts')->value('image'));

        $this->getJson('/api/categories')
            ->assertOk()
            ->assertJsonFragment(['slug' => 'sports-and-gaming'])
            ->assertJsonFragment(['slug' => 'gifts'])
            ->assertJsonMissing(['slug' => 'gift']);
    }

    public function test_existing_categories_keep_their_admin_edits(): void
    {
        Category::create([
            'name' => 'Gift & Hampers', 'slug' => 'gifts', 'image' => 'https://example.com/hamper.jpg',
            'subtitle' => 'Hand-picked', 'sort_order' => 3, 'is_active' => false,
        ]);
        Category::create(['name' => 'Wellness', 'slug' => 'wellness', 'image' => null, 'sort_order' => 2]);

        $this->seed(ThyagaCategorySeeder::class);

        $gifts = Category::where('slug', 'gifts')->sole();
        $this->assertSame('Gift & Hampers', $gifts->name);
        $this->assertSame('https://example.com/hamper.jpg', $gifts->image);
        $this->assertSame('Hand-picked', $gifts->subtitle);
        $this->assertTrue($gifts->is_active);

        $this->assertStringContainsString('images.unsplash.com', (string) Category::where('slug', 'wellness')->value('image'));
    }

    public function test_running_it_again_adds_nothing_new(): void
    {
        $this->seed(ThyagaCategorySeeder::class);
        $this->seed(ThyagaCategorySeeder::class);

        $this->assertSame(4, Category::count());
    }

    public function test_duplicate_singular_gift_category_is_merged_into_gifts(): void
    {
        $giftImage = 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=400&q=80';
        $duplicate = Category::create([
            'name' => 'Gift',
            'slug' => 'gift',
            'image' => $giftImage,
            'sort_order' => 7,
        ]);
        Category::create([
            'name' => 'Gifts',
            'slug' => 'gifts',
            'image' => 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=400&q=80',
            'sort_order' => 9,
        ]);
        $product = Product::create([
            'category_id' => $duplicate->id,
            'name' => 'Gift Box',
            'slug' => 'gift-box',
            'regular_price' => 500,
            'is_active' => true,
        ]);

        $this->seed(ThyagaCategorySeeder::class);

        $this->assertDatabaseMissing('categories', ['slug' => 'gift']);
        $gifts = Category::where('slug', 'gifts')->sole();
        $this->assertSame($gifts->id, $product->fresh()->category_id);
        $this->assertSame($giftImage, $gifts->image);
    }

    public function test_merge_gift_migration_removes_gift_and_keeps_image_on_gifts(): void
    {
        $giftImage = 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=400&q=80';
        $gift = Category::create([
            'name' => 'Gift',
            'slug' => 'gift',
            'image' => $giftImage,
            'subtitle' => 'Wrapped With Love',
            'sort_order' => 8,
            'is_active' => true,
            'is_featured' => true,
        ]);
        $gifts = Category::create([
            'name' => 'Gifts',
            'slug' => 'gifts',
            'image' => 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=400&q=80',
            'subtitle' => 'For Every Occasion',
            'sort_order' => 9,
            'is_active' => true,
            'is_featured' => true,
        ]);
        $product = Product::create([
            'category_id' => $gift->id,
            'name' => 'Ribbon Box',
            'slug' => 'ribbon-box',
            'regular_price' => 1200,
            'is_active' => true,
        ]);

        $migration = require database_path('migrations/2026_12_08_000001_merge_gift_category_into_gifts.php');
        $migration->up();

        $this->assertDatabaseMissing('categories', ['slug' => 'gift']);
        $updatedGifts = $gifts->fresh();
        $this->assertNotNull($updatedGifts);
        $this->assertSame($giftImage, $updatedGifts->image);
        $this->assertSame($gifts->id, $product->fresh()->category_id);
    }
}
