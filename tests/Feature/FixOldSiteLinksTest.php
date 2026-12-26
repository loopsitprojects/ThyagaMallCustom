<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\HeroBannerImage;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class FixOldSiteLinksTest extends TestCase
{
    use RefreshDatabase;

    private string $fileName = 'fix-old-links-test-c3d4.png';

    protected function setUp(): void
    {
        parent::setUp();

        file_put_contents(public_path('uploads/'.$this->fileName), 'png-bytes');
    }

    protected function tearDown(): void
    {
        @unlink(public_path('uploads/'.$this->fileName));

        parent::tearDown();
    }

    private function productWithDescription(string $html): Product
    {
        return Product::create([
            'name' => 'Pitcher', 'slug' => 'pitcher-'.uniqid(), 'regular_price' => 500, 'stock_quantity' => 1,
            'is_active' => true, 'description' => $html,
        ]);
    }

    private function slide(string $link, ?string $altText = null): HeroBannerImage
    {
        return HeroBannerImage::create(['image_path' => 'hero/a.jpg', 'link' => $link, 'alt_text' => $altText, 'sort_order' => 1]);
    }

    public function test_old_description_images_point_at_the_copy_on_this_server(): void
    {
        $resized = str_replace('.png', '-800x800.png', $this->fileName);
        $product = $this->productWithDescription(
            "<img src=\"http://mall.thyaga.lk/wp-content/uploads/2026/10/{$resized}\"> <img src=\"http://mall.thyaga.lk/wp-content/uploads/2026/10/not-on-server.png\">"
        );

        $this->artisan('thyaga:fix-old-links')->assertSuccessful();

        $this->assertSame(
            "<img src=\"/uploads/{$this->fileName}\"> <img src=\"http://mall.thyaga.lk/wp-content/uploads/2026/10/not-on-server.png\">",
            $product->fresh()->description,
        );
    }

    public function test_old_slide_links_point_at_this_shop(): void
    {
        Category::create(['name' => 'Gifts', 'slug' => 'gifts']);
        $testSite = $this->slide(
            'https://uat.loopsintegrated.co/thyaga/product/christmas-box/',
            'https://uat.loopsintegrated.co/thyaga/product/christmas-box/',
        );
        $oldCategory = $this->slide('https://mall.thyaga.lk/product-category/gift/?utm_source=chatgpt.com');
        $current = $this->slide('/shop?category=home');

        $this->artisan('thyaga:fix-old-links')->assertSuccessful();

        $this->assertSame('/product/christmas-box/', $testSite->fresh()->link);
        $this->assertStringNotContainsString('loopsintegrated', (string) $testSite->fresh()->alt_text);
        $this->assertSame('/shop?category=gifts', $oldCategory->fresh()->link);
        $this->assertSame('/shop?category=home', $current->fresh()->link);
    }

    public function test_dry_run_changes_nothing(): void
    {
        $html = "<img src=\"http://mall.thyaga.lk/wp-content/uploads/2026/10/{$this->fileName}\">";
        $product = $this->productWithDescription($html);
        $slide = $this->slide('https://uat.loopsintegrated.co/thyaga/product/christmas-box/');

        $this->artisan('thyaga:fix-old-links --dry-run')->assertSuccessful();

        $this->assertSame($html, $product->fresh()->description);
        $this->assertSame('https://uat.loopsintegrated.co/thyaga/product/christmas-box/', $slide->fresh()->link);
    }
}
