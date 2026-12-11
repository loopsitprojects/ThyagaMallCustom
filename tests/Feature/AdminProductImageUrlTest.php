<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class AdminProductImageUrlTest extends TestCase
{
    use RefreshDatabase;

    private const LOCAL_FILE = 'file:///C:/Users/Joy/Downloads/WhatsApp Image 2026-12-10.jpeg';

    private function adminToken(): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => 'admin@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    /**
     * @return array<string, array{string, bool}>
     */
    public static function imageUrls(): array
    {
        return [
            'uploaded file' => ['/uploads/baby-care-set.jpg', true],
            'https url' => ['https://cdn.example.com/baby-care-set.jpg', true],
            'file on a computer' => [self::LOCAL_FILE, false],
            'windows path' => ['C:\\Users\\Joy\\baby.jpg', false],
            'protocol-relative url' => ['//evil.example.com/baby.jpg', false],
            'javascript' => ['javascript:alert(1)', false],
        ];
    }

    #[DataProvider('imageUrls')]
    public function test_product_image_must_be_a_web_address(string $imageUrl, bool $accepted): void
    {
        $response = $this->withToken($this->adminToken())->postJson('/api/admin/products', [
            'name' => 'Baby Care Set', 'regular_price' => 3000, 'stock_quantity' => 5, 'image_url' => $imageUrl,
        ]);

        if ($accepted) {
            $response->assertCreated();
            $this->assertDatabaseHas('product_images', ['image_url' => $imageUrl, 'is_primary' => true]);
        } else {
            $response->assertUnprocessable()->assertJsonValidationErrors('image_url');
            $this->assertDatabaseCount('products', 0);
        }
    }

    public function test_update_rejects_an_image_from_a_computer(): void
    {
        $product = Product::create([
            'name' => 'Baby Care Set', 'slug' => 'baby-care-set', 'sku' => 'THY-1', 'regular_price' => 3000, 'stock_quantity' => 5,
        ]);

        $this->withToken($this->adminToken())->putJson("/api/admin/products/{$product->id}", ['image_url' => self::LOCAL_FILE])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('image_url');

        $this->assertDatabaseCount('product_images', 0);
    }

    public function test_import_skips_an_image_from_a_computer_but_keeps_the_product(): void
    {
        $this->withToken($this->adminToken())->postJson('/api/admin/products/import', [
            'products' => [['name' => 'Baby Care Set', 'sku' => 'THY-1', 'regular_price' => '3000', 'image_url' => self::LOCAL_FILE]],
        ])->assertOk();

        $this->assertDatabaseHas('products', ['sku' => 'THY-1']);
        $this->assertDatabaseCount('product_images', 0);
    }

    public function test_uploaded_photo_is_saved_and_its_path_works_as_the_product_image(): void
    {
        Storage::fake('public_uploads');
        $token = $this->adminToken();

        $imageUrl = $this->withToken($token)
            ->post('/api/admin/products/image', ['image' => UploadedFile::fake()->image('baby-care-set.jpg')], ['Accept' => 'application/json'])
            ->assertOk()
            ->json('data.image_url');

        $this->assertStringStartsWith('/uploads/products/', $imageUrl);
        Storage::disk('public_uploads')->assertExists(substr($imageUrl, strlen('/uploads/')));

        $this->withToken($token)->postJson('/api/admin/products', [
            'name' => 'Baby Care Set', 'regular_price' => 3000, 'stock_quantity' => 5, 'image_url' => $imageUrl,
        ])->assertCreated();
        $this->assertDatabaseHas('product_images', ['image_url' => $imageUrl, 'is_primary' => true]);
    }

    public function test_upload_rejects_files_that_are_not_photos(): void
    {
        Storage::fake('public_uploads');

        $this->withToken($this->adminToken())
            ->post('/api/admin/products/image', ['image' => UploadedFile::fake()->create('logo.svg', 10, 'image/svg+xml')], ['Accept' => 'application/json'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('image');

        $this->assertEmpty(Storage::disk('public_uploads')->allFiles());
    }

    public function test_only_staff_with_the_products_page_can_upload(): void
    {
        $token = Admin::create([
            'name' => 'Support', 'email' => 'support@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'editor', 'status' => 'active', 'permissions' => ['orders'],
        ])->createToken('admin-token', ['admin'])->plainTextToken;

        $this->post('/api/admin/products/image', ['image' => UploadedFile::fake()->image('a.jpg')], ['Accept' => 'application/json'])->assertUnauthorized();
        $this->withToken($token)->post('/api/admin/products/image', ['image' => UploadedFile::fake()->image('a.jpg')], ['Accept' => 'application/json'])->assertForbidden();
    }

    public function test_product_keeps_several_photos_in_the_chosen_order_with_the_first_as_main(): void
    {
        $token = $this->adminToken();
        $photos = ['/uploads/products/front.jpg', '/uploads/products/side.jpg', 'https://cdn.example.com/back.jpg'];

        $productId = $this->withToken($token)->postJson('/api/admin/products', [
            'name' => 'Baby Care Set', 'regular_price' => 3000, 'stock_quantity' => 5, 'images' => $photos,
        ])->assertCreated()->json('data.id');

        $this->assertSame($photos, Product::find($productId)->images->pluck('image_url')->all());
        $this->assertSame('/uploads/products/front.jpg', Product::find($productId)->primary_image);

        $reordered = ['https://cdn.example.com/back.jpg', '/uploads/products/front.jpg'];
        $this->withToken($token)->putJson("/api/admin/products/{$productId}", ['images' => $reordered])->assertOk();

        $images = Product::find($productId)->images;
        $this->assertSame($reordered, $images->pluck('image_url')->all());
        $this->assertSame([true, false], $images->pluck('is_primary')->all());
        $this->assertSame('https://cdn.example.com/back.jpg', Product::find($productId)->primary_image);
    }

    public function test_saving_an_empty_photo_list_removes_all_photos(): void
    {
        $product = Product::create([
            'name' => 'Baby Care Set', 'slug' => 'baby-care-set', 'sku' => 'THY-1', 'regular_price' => 3000, 'stock_quantity' => 5,
        ]);
        $product->images()->create(['image_url' => '/uploads/products/front.jpg', 'is_primary' => true, 'sort_order' => 0]);

        $this->withToken($this->adminToken())->putJson("/api/admin/products/{$product->id}", ['images' => []])->assertOk();

        $this->assertDatabaseCount('product_images', 0);
    }

    public function test_updating_other_fields_leaves_the_photos_alone(): void
    {
        $product = Product::create([
            'name' => 'Baby Care Set', 'slug' => 'baby-care-set', 'sku' => 'THY-1', 'regular_price' => 3000, 'stock_quantity' => 5,
        ]);
        $product->images()->create(['image_url' => '/uploads/products/front.jpg', 'is_primary' => true, 'sort_order' => 0]);

        $this->withToken($this->adminToken())->putJson("/api/admin/products/{$product->id}", ['stock_quantity' => 9])->assertOk();

        $this->assertDatabaseHas('product_images', ['product_id' => $product->id, 'image_url' => '/uploads/products/front.jpg']);
    }

    /**
     * @return array<string, array{array<int, string>}>
     */
    public static function invalidPhotoLists(): array
    {
        return [
            'too many' => [array_map(fn (int $i): string => "/uploads/products/{$i}.jpg", range(1, 11))],
            'file on a computer' => [['/uploads/products/front.jpg', self::LOCAL_FILE]],
            'same photo twice' => [['/uploads/products/front.jpg', '/uploads/products/front.jpg']],
        ];
    }

    /**
     * @param  array<int, string>  $photos
     */
    #[DataProvider('invalidPhotoLists')]
    public function test_invalid_photo_lists_are_rejected(array $photos): void
    {
        $this->withToken($this->adminToken())->postJson('/api/admin/products', [
            'name' => 'Baby Care Set', 'regular_price' => 3000, 'stock_quantity' => 5, 'images' => $photos,
        ])->assertUnprocessable();

        $this->assertDatabaseCount('products', 0);
    }
}
