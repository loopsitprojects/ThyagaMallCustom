<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\Review;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;
use Illuminate\Testing\PendingCommand;
use Tests\TestCase;

class SyncCsvProductsTest extends TestCase
{
    use RefreshDatabase;

    private string $dir;

    private Category $home;

    private Category $kitchen;

    protected function setUp(): void
    {
        parent::setUp();

        $this->dir = storage_path('framework/testing/sync-csv-'.uniqid());
        File::ensureDirectoryExists($this->dir.'/public/uploads');
        $this->app->usePublicPath($this->dir.'/public');
        File::put($this->dir.'/slugs.json', json_encode(['[slug]', 'cake-pan']));

        $this->home = Category::create(['name' => 'Home', 'slug' => 'home', 'is_active' => true]);
        $this->kitchen = Category::create(['name' => 'Kitchen', 'slug' => 'kitchen', 'parent_id' => $this->home->id, 'is_active' => true]);
        Http::preventStrayRequests();
    }

    protected function tearDown(): void
    {
        File::deleteDirectory($this->dir);

        parent::tearDown();
    }

    /**
     * @param  list<array<string, string>>  $rows
     */
    private function exportFile(array $rows): string
    {
        $headers = ['ID', 'Title', 'Content', 'Short Description', 'Sku', 'Price', 'Regular Price', 'Sale Price', 'Stock Status', 'Stock', 'Image URL', 'Image Featured', 'Product categories', 'Status', 'Slug', 'Featured'];
        $handle = fopen($path = $this->dir.'/export.csv', 'w');
        fwrite($handle, "\xEF\xBB\xBF");
        fputcsv($handle, $headers, ',', '"', '\\');
        foreach ($rows as $row) {
            fputcsv($handle, array_map(fn ($h) => $row[$h] ?? '', $headers), ',', '"', '\\');
        }
        fclose($handle);

        return $path;
    }

    private function existingProduct(array $attributes = []): Product
    {
        return Product::create($attributes + [
            'category_id' => $this->kitchen->id, 'name' => 'Cake Pan', 'slug' => 'cake-pan', 'sku' => 'GM/01',
            'regular_price' => 2000, 'sale_price' => 1749, 'stock_quantity' => 10, 'is_active' => true,
        ]);
    }

    private function syncCsv(string $file, array $options = []): PendingCommand
    {
        return $this->artisan('thyaga:sync-csv', ['file' => $file, '--slugs-file' => $this->dir.'/slugs.json'] + $options);
    }

    public function test_existing_products_get_new_prices_stock_and_name_without_losing_their_reviews(): void
    {
        $product = $this->existingProduct();
        Review::create(['product_id' => $product->id, 'user_name' => 'Nimali', 'rating' => 5, 'comment' => 'Great', 'is_approved' => true]);

        $this->syncCsv($this->exportFile([[
            'ID' => '1', 'Title' => 'Cake Pan &#8211; 28cm', 'Sku' => 'GM/01', 'Regular Price' => '2100', 'Sale Price' => '',
            'Stock Status' => 'instock', 'Stock' => '4', 'Status' => 'publish', 'Product categories' => 'Home>Kitchen',
        ]]))->assertSuccessful();

        $product->refresh();
        $this->assertSame('Cake Pan – 28cm', $product->name);
        $this->assertSame('2100.00', $product->regular_price);
        $this->assertNull($product->sale_price);
        $this->assertSame(4, $product->stock_quantity);
        $this->assertSame(1, $product->reviews()->count());
    }

    public function test_new_products_are_added_with_their_category_and_downloaded_images(): void
    {
        Http::fake(['mall.thyaga.lk/*' => Http::response('fake-png-bytes', 200, ['Content-Type' => 'image/png'])]);

        $this->syncCsv($this->exportFile([[
            'ID' => '2', 'Title' => 'Glass Bowl Set', 'Sku' => 'GM/02', 'Regular Price' => '3000', 'Sale Price' => '2700',
            'Stock Status' => 'instock', 'Stock' => '', 'Status' => 'publish', 'Product categories' => 'Home>Kitchen', 'Slug' => 'glass-bowl-set',
            'Image Featured' => 'https://mall.thyaga.lk/wp-content/uploads/2026/11/bowl.png',
            'Image URL' => 'https://mall.thyaga.lk/wp-content/uploads/2026/11/bowl.png|https://mall.thyaga.lk/wp-content/uploads/2026/11/bowl-2.png',
        ]]))->assertSuccessful();

        $product = Product::where('sku', 'GM/02')->sole();
        $this->assertSame($this->kitchen->id, $product->category_id);
        $this->assertSame('2700.00', $product->sale_price);
        $this->assertSame(50, $product->stock_quantity);
        $this->assertSame(['/uploads/bowl.png', '/uploads/bowl-2.png'], $product->images()->orderBy('sort_order')->pluck('image_url')->all());
        $this->assertFileExists($this->dir.'/public/uploads/bowl-2.png');
        $this->assertContains('glass-bowl-set', json_decode(File::get($this->dir.'/slugs.json'), true));
    }

    public function test_products_missing_from_the_export_and_category_names_are_left_alone(): void
    {
        $kept = $this->existingProduct(['sku' => 'GM/99', 'slug' => 'kept']);
        $this->kitchen->update(['name' => 'Kitchen & Dining']);

        $this->syncCsv($this->exportFile([[
            'ID' => '3', 'Title' => 'Mug', 'Sku' => 'GM/03', 'Regular Price' => '500', 'Status' => 'publish', 'Product categories' => 'Home>Kitchen',
        ]]), ['--no-images' => true])->assertSuccessful();

        $this->assertTrue($kept->fresh()->is_active);
        $this->assertSame('Kitchen & Dining', $this->kitchen->fresh()->name);
    }

    public function test_rows_without_a_price_are_skipped(): void
    {
        $this->syncCsv($this->exportFile([['ID' => '4', 'Title' => 'Kids hamper', 'Status' => 'draft']]))->assertSuccessful();

        $this->assertSame(0, Product::count());
    }

    public function test_dry_run_saves_nothing(): void
    {
        $product = $this->existingProduct();

        $this->syncCsv($this->exportFile([
            ['ID' => '1', 'Title' => 'Cake Pan', 'Sku' => 'GM/01', 'Regular Price' => '9999', 'Status' => 'publish'],
            ['ID' => '5', 'Title' => 'New thing', 'Sku' => 'GM/05', 'Regular Price' => '100', 'Status' => 'publish'],
        ]), ['--dry-run' => true])->assertSuccessful();

        $this->assertSame('2000.00', $product->fresh()->regular_price);
        $this->assertSame(1, Product::count());
        Http::assertNothingSent();
    }

    public function test_images_from_other_sites_are_not_downloaded(): void
    {
        Http::fake();

        $this->syncCsv($this->exportFile([[
            'ID' => '6', 'Title' => 'Lamp', 'Sku' => 'GM/06', 'Regular Price' => '800', 'Status' => 'publish',
            'Image Featured' => 'https://evil.example/uploads/lamp.png',
        ]]))->assertSuccessful();

        Http::assertNothingSent();
        $this->assertFileDoesNotExist($this->dir.'/public/uploads/lamp.png');
    }

    public function test_sql_file_repeats_the_changes_for_servers_without_ssh(): void
    {
        $this->existingProduct();
        $sqlPath = $this->dir.'/changes.sql';

        $this->syncCsv($this->exportFile([
            ['ID' => '1', 'Title' => 'Cake Pan', 'Sku' => 'GM/01', 'Regular Price' => '2100', 'Sale Price' => '1749', 'Stock' => '10', 'Status' => 'publish'],
            ['ID' => '7', 'Title' => "Chef's Knife", 'Sku' => 'GM/07', 'Regular Price' => '1500', 'Status' => 'publish', 'Product categories' => 'Home>Kitchen'],
        ]), ['--no-images' => true, '--sql' => $sqlPath])->assertSuccessful();

        $sql = File::get($sqlPath);
        $this->assertStringContainsString('UPDATE `products` SET `regular_price` = 2100', $sql);
        $this->assertStringContainsString("WHERE `sku` = 'GM/01'", $sql);
        $this->assertStringContainsString("WHERE `slug` = 'kitchen'", $sql);
        $this->assertStringContainsString("WHERE NOT EXISTS (SELECT 1 FROM `products` WHERE `sku` = 'GM/07')", $sql);
    }
}
