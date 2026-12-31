<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ProductExtraCategoriesTest extends TestCase
{
    use RefreshDatabase;

    private Category $electronics;

    private Category $homeLiving;

    private Category $livingRoom;

    protected function setUp(): void
    {
        parent::setUp();

        $this->electronics = Category::create(['name' => 'Electronics', 'slug' => 'electronics', 'is_active' => true]);
        $this->homeLiving = Category::create(['name' => 'Home & Living', 'slug' => 'home-living', 'is_active' => true]);
        $this->livingRoom = Category::create([
            'name' => 'Living Room', 'slug' => 'living-room', 'parent_id' => $this->homeLiving->id, 'is_active' => true,
        ]);
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    private function product(string $name, array $attributes = []): Product
    {
        return Product::create([
            'name' => $name, 'slug' => str($name)->slug()->toString(), 'sku' => 'SKU-'.str($name)->slug()->upper(),
            'regular_price' => 1000, 'stock_quantity' => 5, 'is_active' => true, ...$attributes,
        ]);
    }

    private function adminToken(): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => 'admin@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    public function test_product_shows_in_its_main_and_extra_categories_including_parents(): void
    {
        $tv = $this->product('Smart TV', ['category_id' => $this->electronics->id]);
        $tv->extraCategories()->attach($this->livingRoom->id);
        $this->product('Sofa Cushion', ['category_id' => $this->livingRoom->id]);
        $this->product('Phone Charger', ['category_id' => $this->electronics->id]);

        $this->assertEqualsCanonicalizing(
            ['Smart TV', 'Phone Charger'],
            $this->getJson('/api/products?category=electronics')->assertOk()->json('data.*.name'),
        );
        $this->assertEqualsCanonicalizing(
            ['Smart TV', 'Sofa Cushion'],
            $this->getJson('/api/products?category=home-living')->assertOk()->json('data.*.name'),
        );
    }

    public function test_brand_filter_and_category_counts_include_extra_categories(): void
    {
        $brand = Brand::create(['name' => 'Samsung', 'slug' => 'samsung', 'is_active' => true]);
        $tv = $this->product('Smart TV', ['category_id' => $this->electronics->id, 'brand_id' => $brand->id]);
        $tv->extraCategories()->attach($this->livingRoom->id);

        $this->getJson('/api/brands?category=home-living')
            ->assertOk()
            ->assertJsonPath('data.0.slug', 'samsung')
            ->assertJsonPath('data.0.products_count', 1);

        $tree = collect($this->getJson('/api/categories')->assertOk()->json('data'))->keyBy('slug');
        $this->assertSame(1, $tree['electronics']['total_products_count']);
        $this->assertSame(1, $tree['home-living']['total_products_count']);
    }

    public function test_category_counts_leave_out_hidden_products_and_count_each_product_once(): void
    {
        $tv = $this->product('Smart TV', ['category_id' => $this->livingRoom->id]);
        $tv->extraCategories()->attach($this->homeLiving->id);
        $this->product('Sofa Cushion', ['category_id' => $this->livingRoom->id]);
        $this->product('Old Lamp', ['category_id' => $this->livingRoom->id, 'is_active' => false]);
        $this->product('Hidden Speaker', ['category_id' => $this->electronics->id, 'is_active' => false]);

        $tree = collect($this->getJson('/api/categories')->assertOk()->json('data'))->keyBy('slug');

        $this->assertSame(2, $tree['home-living']['total_products_count']);
        $this->assertSame(1, $tree['home-living']['products_count']);
        $this->assertSame(2, $tree['home-living']['children'][0]['total_products_count']);
        $this->assertSame(0, $tree['electronics']['total_products_count']);
    }

    public function test_admin_saves_extra_categories_without_repeating_the_main_one(): void
    {
        $token = $this->adminToken();

        $created = $this->withToken($token)->postJson('/api/admin/products', [
            'name' => 'Smart TV', 'category_id' => $this->electronics->id, 'regular_price' => 150000, 'stock_quantity' => 3,
            'extra_category_ids' => [$this->livingRoom->id, $this->electronics->id],
        ])->assertCreated()
            ->assertJsonPath('data.extra_categories.*.id', [$this->livingRoom->id]);

        $productId = $created->json('data.id');

        $this->withToken($token)->putJson("/api/admin/products/{$productId}", ['name' => 'Smart TV 55"'])
            ->assertOk()
            ->assertJsonPath('data.extra_categories.*.id', [$this->livingRoom->id]);

        $this->withToken($token)->putJson("/api/admin/products/{$productId}", ['extra_category_ids' => [$this->homeLiving->id]])
            ->assertOk()
            ->assertJsonPath('data.extra_categories.*.id', [$this->homeLiving->id]);

        $this->withToken($token)->putJson("/api/admin/products/{$productId}", ['category_id' => $this->homeLiving->id])
            ->assertOk()
            ->assertJsonPath('data.category_id', $this->homeLiving->id)
            ->assertJsonPath('data.extra_categories', []);
    }

    public function test_admin_cannot_add_an_unknown_extra_category(): void
    {
        $this->withToken($this->adminToken())->postJson('/api/admin/products', [
            'name' => 'Smart TV', 'regular_price' => 150000, 'stock_quantity' => 3, 'extra_category_ids' => [999999],
        ])->assertUnprocessable()->assertJsonValidationErrors(['extra_category_ids.0']);

        $this->assertDatabaseCount('products', 0);
    }

    public function test_admin_category_filter_includes_products_with_that_extra_category(): void
    {
        $tv = $this->product('Smart TV', ['category_id' => $this->electronics->id]);
        $tv->extraCategories()->attach($this->livingRoom->id);
        $this->product('Phone Charger', ['category_id' => $this->electronics->id]);

        $this->withToken($this->adminToken())->getJson("/api/admin/products?category_id={$this->homeLiving->id}")
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.name', 'Smart TV');
    }

    public function test_csv_import_adds_extra_categories_and_reports_unknown_ones(): void
    {
        $csv = "Name,SKU,Category,Extra Categories,Regular Price,Stock Quantity\n"
            ."Smart TV,TV-55,Electronics,Living Room | Home & Living | Toys,150000,3\n";

        $this->withToken($this->adminToken())
            ->post('/api/admin/products/import', ['file' => UploadedFile::fake()->createWithContent('products.csv', $csv)], ['Accept' => 'application/json'])
            ->assertOk()
            ->assertJsonPath('imported', 1)
            ->assertJsonPath('errors', ["Row 2 ('Smart TV'): extra category 'Toys' was not found, so it was left out"]);

        $tv = Product::where('sku', 'TV-55')->firstOrFail();
        $this->assertSame($this->electronics->id, $tv->category_id);
        $this->assertEqualsCanonicalizing([$this->livingRoom->id, $this->homeLiving->id], $tv->extraCategories->pluck('id')->all());
        $this->assertDatabaseMissing('categories', ['name' => 'Toys']);
    }

    public function test_csv_update_replaces_extra_categories_only_when_the_column_is_given(): void
    {
        $tv = $this->product('Smart TV', ['category_id' => $this->electronics->id]);
        $tv->extraCategories()->attach($this->livingRoom->id);
        $token = $this->adminToken();
        $import = fn (array $row) => $this->withToken($token)->postJson('/api/admin/products/import', [
            'update_existing' => true,
            'products' => [['name' => 'Smart TV', 'sku' => $tv->sku, 'category' => 'Electronics', 'regular_price' => '150000', ...$row]],
        ])->assertOk()->assertJsonPath('updated', 1);

        $import([]);
        $this->assertSame([$this->livingRoom->id], $tv->extraCategories()->pluck('categories.id')->all());

        $import(['extra_categories' => 'Home & Living']);
        $this->assertSame([$this->homeLiving->id], $tv->extraCategories()->pluck('categories.id')->all());

        $import(['extra_categories' => '']);
        $this->assertSame([], $tv->extraCategories()->pluck('categories.id')->all());
    }

    public function test_csv_export_lists_extra_categories(): void
    {
        $tv = $this->product('Smart TV', ['category_id' => $this->electronics->id]);
        $tv->extraCategories()->attach([$this->homeLiving->id, $this->livingRoom->id]);

        $rows = array_map('str_getcsv', explode("\n", trim(
            $this->withToken($this->adminToken())->get('/api/admin/products/export')->assertOk()->streamedContent(),
            "\u{FEFF}\n",
        )));
        $exported = array_combine($rows[0], $rows[1]);

        $this->assertSame('Electronics', $exported['Category']);
        $this->assertEqualsCanonicalizing(['Home & Living', 'Living Room'], explode(' | ', $exported['Extra Categories']));
    }
}
