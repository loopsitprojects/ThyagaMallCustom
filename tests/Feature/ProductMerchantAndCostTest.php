<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Brand;
use App\Models\Merchant;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ProductMerchantAndCostTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @param  array<string, mixed>  $attributes
     */
    private function product(array $attributes = []): Product
    {
        return Product::create([
            'name' => 'Water Bottle', 'slug' => 'water-bottle', 'sku' => '#0002GM/77',
            'regular_price' => 1106, 'stock_quantity' => 5, 'is_active' => true, ...$attributes,
        ]);
    }

    private function adminToken(): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => 'admin@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    /**
     * @return array<string, array{string, ?string}>
     */
    public static function skus(): array
    {
        return [
            'with hash' => ['#0002GM/77', '0002GM'],
            'without slash' => ['0025SP201', '0025SP'],
            'numbers only' => ['#030/PG001', '030'],
            'in-house' => ['THY-30006', null],
        ];
    }

    #[DataProvider('skus')]
    public function test_merchant_code_is_read_from_the_sku(string $sku, ?string $code): void
    {
        $this->assertSame($code, Merchant::codeFromSku($sku));
    }

    public function test_new_product_gets_the_merchant_of_its_sku_unless_one_was_chosen(): void
    {
        $giftMax = Merchant::create(['name' => 'Gift Max', 'slug' => 'gift-max', 'code' => '0002GM']);
        $other = Merchant::create(['name' => 'Other', 'slug' => 'other', 'code' => 'OTHER']);

        $this->assertSame($giftMax->id, $this->product()->merchant_id);
        $this->assertSame($other->id, $this->product(['slug' => 'b', 'sku' => '0002GM/78', 'merchant_id' => $other->id])->merchant_id);
    }

    public function test_shoppers_never_see_the_cost_price(): void
    {
        $this->product(['cost_price' => 790]);

        $this->getJson('/api/products')->assertOk()->assertSee('water-bottle')->assertDontSee('cost_price');
        $this->getJson('/api/products/water-bottle')->assertOk()->assertDontSee('cost_price');
    }

    public function test_admin_sets_and_sees_the_cost_price(): void
    {
        $product = $this->product();
        $token = $this->adminToken();

        $this->withToken($token)->putJson("/api/admin/products/{$product->id}", ['cost_price' => 790])
            ->assertOk()->assertJsonPath('data.cost_price', '790.00');
        $this->withToken($token)->getJson('/api/admin/products')->assertJsonPath('data.0.cost_price', '790.00');
    }

    /**
     * @return array{Product, Product, Product}
     */
    private function productsWithAndWithoutCost(): array
    {
        return [
            $this->product(['name' => 'Costed Bottle', 'slug' => 'costed-bottle', 'sku' => 'C-1', 'cost_price' => 790]),
            $this->product(['name' => 'No Cost Bottle', 'slug' => 'no-cost-bottle', 'sku' => 'N-1', 'cost_price' => null]),
            $this->product(['name' => 'Zero Cost Bottle', 'slug' => 'zero-cost-bottle', 'sku' => 'Z-1', 'cost_price' => 0]),
        ];
    }

    public function test_admin_lists_only_products_missing_a_merchant_cost(): void
    {
        [, $noCost, $zeroCost] = $this->productsWithAndWithoutCost();

        $ids = $this->withToken($this->adminToken())->getJson('/api/admin/products?missing_cost=1')
            ->assertOk()->json('data.*.id');

        $this->assertEqualsCanonicalizing([$noCost->id, $zeroCost->id], $ids);
    }

    public function test_export_of_products_missing_a_merchant_cost_leaves_out_costed_ones(): void
    {
        $this->productsWithAndWithoutCost();

        $csv = $this->withToken($this->adminToken())->get('/api/admin/products/export?missing_cost=1')
            ->assertOk()->streamedContent();

        $this->assertStringContainsString('No Cost Bottle', $csv);
        $this->assertStringContainsString('Zero Cost Bottle', $csv);
        $this->assertStringNotContainsString('Costed Bottle', $csv);
    }

    public function test_bulk_pricing_all_matching_the_missing_cost_filter_skips_costed_products(): void
    {
        [$costed, $noCost] = $this->productsWithAndWithoutCost();

        $this->withToken($this->adminToken())->postJson('/api/admin/products/bulk-pricing', [
            'select_all_matching' => true,
            'filters' => ['missing_cost' => true],
            'target' => 'regular_price',
            'regular_action' => 'set_exact',
            'regular_value' => 2000,
        ])->assertOk();

        $this->assertSame('1106.00', $costed->refresh()->regular_price);
        $this->assertSame('2000.00', $noCost->refresh()->regular_price);
    }

    public function test_csv_import_updates_the_cost_and_keeps_it_when_the_column_is_empty(): void
    {
        $product = $this->product();
        $token = $this->adminToken();
        $import = fn (string $cost) => $this->withToken($token)->postJson('/api/admin/products/import', [
            'update_existing' => true,
            'products' => [['name' => 'Water Bottle', 'sku' => '#0002GM/77', 'regular_price' => '1106', 'cost_price' => $cost]],
        ])->assertOk();

        $import('790.00');
        $this->assertSame('790.00', $product->refresh()->cost_price);

        $import('');
        $this->assertSame('790.00', $product->refresh()->cost_price);
    }

    public function test_admin_can_create_and_update_product_with_optional_brand(): void
    {
        $brand = Brand::create(['name' => 'Singer', 'slug' => 'singer', 'is_active' => true]);
        $token = $this->adminToken();

        $createdWithoutBrand = $this->withToken($token)->postJson('/api/admin/products', [
            'name' => 'Kettle',
            'regular_price' => 4500,
            'stock_quantity' => 10,
        ])->assertCreated();

        $this->assertNull($createdWithoutBrand->json('data.brand_id'));

        $createdWithBrand = $this->withToken($token)->postJson('/api/admin/products', [
            'name' => 'Blender',
            'brand_id' => $brand->id,
            'regular_price' => 8900,
            'stock_quantity' => 5,
        ])->assertCreated()
            ->assertJsonPath('data.brand_id', $brand->id)
            ->assertJsonPath('data.brand.name', 'Singer');

        $productId = $createdWithBrand->json('data.id');

        $this->withToken($token)->putJson("/api/admin/products/{$productId}", [
            'brand_id' => null,
        ])->assertOk()
            ->assertJsonPath('data.brand_id', null);

        $this->withToken($token)->postJson('/api/admin/products', [
            'name' => 'Invalid Brand Product',
            'brand_id' => 999999,
            'regular_price' => 1000,
            'stock_quantity' => 1,
        ])->assertUnprocessable()->assertJsonValidationErrors(['brand_id']);
    }

    public function test_admin_can_move_picked_products_to_another_merchant(): void
    {
        $from = Merchant::create(['name' => 'Gift Max', 'slug' => 'gift-max', 'code' => '0002GM']);
        $to = Merchant::create(['name' => 'Damro', 'slug' => 'damro', 'code' => '0030DM']);
        $picked = $this->product(['slug' => 'bulk-1', 'sku' => 'BULK-1', 'merchant_id' => $from->id]);
        $notPicked = $this->product(['slug' => 'bulk-2', 'sku' => 'BULK-2', 'merchant_id' => $from->id]);

        $this->withToken($this->adminToken())
            ->postJson('/api/admin/products/bulk-merchant', ['product_ids' => [$picked->id], 'merchant_id' => $to->id])
            ->assertOk()
            ->assertJsonPath('updated_count', 1);

        $this->assertSame($to->id, $picked->fresh()->merchant_id);
        $this->assertSame($from->id, $notPicked->fresh()->merchant_id);
    }

    public function test_bulk_merchant_change_can_cover_every_matching_product_or_clear_the_merchant(): void
    {
        $from = Merchant::create(['name' => 'Gift Max', 'slug' => 'gift-max', 'code' => '0002GM']);
        $other = Merchant::create(['name' => 'Damro', 'slug' => 'damro', 'code' => '0030DM']);
        $hiddenFromGiftMax = $this->product(['slug' => 'bulk-3', 'sku' => 'BULK-3', 'merchant_id' => $from->id, 'is_active' => false]);
        $shownFromGiftMax = $this->product(['slug' => 'bulk-4', 'sku' => 'BULK-4', 'merchant_id' => $from->id]);
        $fromDamro = $this->product(['slug' => 'bulk-5', 'sku' => 'BULK-5', 'merchant_id' => $other->id, 'is_active' => false]);

        $this->withToken($this->adminToken())
            ->postJson('/api/admin/products/bulk-merchant', [
                'select_all_matching' => true,
                'filters' => ['merchant_id' => $from->id, 'hidden_only' => true],
                'merchant_id' => null,
            ])
            ->assertOk()
            ->assertJsonPath('updated_count', 1);

        $this->assertNull($hiddenFromGiftMax->fresh()->merchant_id);
        $this->assertSame($from->id, $shownFromGiftMax->fresh()->merchant_id);
        $this->assertSame($other->id, $fromDamro->fresh()->merchant_id);
    }

    public function test_bulk_merchant_change_rejects_an_unknown_merchant(): void
    {
        $product = $this->product(['slug' => 'bulk-6', 'sku' => 'BULK-6']);

        $this->withToken($this->adminToken())
            ->postJson('/api/admin/products/bulk-merchant', ['product_ids' => [$product->id], 'merchant_id' => 999])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['merchant_id']);
    }
}
