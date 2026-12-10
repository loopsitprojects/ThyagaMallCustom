<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class LocalizeProductImagesTest extends TestCase
{
    use RefreshDatabase;

    private string $fileName = 'localize-test-image-a1b2.jpg';

    protected function tearDown(): void
    {
        @unlink(public_path('uploads/'.$this->fileName));

        parent::tearDown();
    }

    private function remoteImage(string $url): ProductImage
    {
        $product = Product::create(['name' => 'Mug', 'slug' => 'mug-'.uniqid(), 'regular_price' => 500, 'stock_quantity' => 1, 'is_active' => true]);

        return ProductImage::create(['product_id' => $product->id, 'image_url' => $url, 'is_primary' => true, 'sort_order' => 0]);
    }

    public function test_images_on_the_old_site_are_copied_locally_and_repointed(): void
    {
        Http::preventStrayRequests();
        Http::fake(['mall.thyaga.lk/*' => Http::response('jpeg-bytes', 200, ['Content-Type' => 'image/jpeg'])]);
        $image = $this->remoteImage("https://mall.thyaga.lk/wp-content/uploads/2026/08/{$this->fileName}");
        $elsewhere = $this->remoteImage('https://cdn.example.com/other.jpg');

        $this->artisan('thyaga:localize-images')->assertSuccessful();

        $this->assertSame("/uploads/{$this->fileName}", $image->fresh()->image_url);
        $this->assertSame('jpeg-bytes', file_get_contents(public_path('uploads/'.$this->fileName)));
        $this->assertSame('https://cdn.example.com/other.jpg', $elsewhere->fresh()->image_url);
    }

    public function test_dry_run_changes_nothing_and_failed_downloads_keep_the_old_address(): void
    {
        Http::preventStrayRequests();
        Http::fake(['mall.thyaga.lk/*' => Http::response('Forbidden', 403, ['Content-Type' => 'text/html'])]);
        $url = "https://mall.thyaga.lk/wp-content/uploads/2026/08/{$this->fileName}";
        $image = $this->remoteImage($url);

        $this->artisan('thyaga:localize-images --dry-run')->assertSuccessful();
        Http::assertNothingSent();

        $this->artisan('thyaga:localize-images')->assertSuccessful();
        $this->assertSame($url, $image->fresh()->image_url);
        $this->assertFileDoesNotExist(public_path('uploads/'.$this->fileName));
    }
}
