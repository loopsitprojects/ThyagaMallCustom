<?php

namespace App\Console\Commands;

use App\Models\Category;
use App\Models\HeroBannerImage;
use App\Models\Product;
use Illuminate\Console\Command;

/**
 * Repoints links left over from the old WordPress shop and the old test sites (loopsintegrated.co)
 * at this shop on mall.thyaga.lk: product description images and hero slide links.
 */
class FixOldSiteLinks extends Command
{
    protected $signature = 'thyaga:fix-old-links {--dry-run : List what would change without changing anything}';

    protected $description = 'Point old WordPress and test-site links in product descriptions and hero slides at mall.thyaga.lk';

    private const OLD_IMAGE_PATTERN = '#https?://(?:mall|store|www)?\.?thyaga\.lk/wp-content/uploads/[^"\'\s<>)]+#i';

    public function handle(): int
    {
        $dryRun = (bool) $this->option('dry-run');
        $prefix = $dryRun ? '[dry run] ' : '';

        $this->info($prefix.'Product descriptions: '.$this->fixProductDescriptions($dryRun).' product(s) with old image links fixed.');
        $this->info($prefix.'Hero slides: '.$this->fixHeroSlides($dryRun).' link(s) fixed.');

        return self::SUCCESS;
    }

    private function fixProductDescriptions(bool $dryRun): int
    {
        $fixed = 0;

        Product::where('short_description', 'like', '%/wp-content/uploads/%')
            ->orWhere('description', 'like', '%/wp-content/uploads/%')
            ->orderBy('id')
            ->each(function (Product $product) use ($dryRun, &$fixed): void {
                $changes = [];

                foreach (['short_description', 'description'] as $field) {
                    $html = (string) $product->{$field};
                    $newHtml = preg_replace_callback(self::OLD_IMAGE_PATTERN, function (array $match) use ($product): string {
                        $localPath = $this->localCopyOf($match[0]);
                        if ($localPath === null) {
                            $this->warn(" - product #{$product->id}: no copy on this server of {$match[0]}");

                            return $match[0];
                        }

                        return $localPath;
                    }, $html);

                    if ($newHtml !== $html) {
                        $changes[$field] = $newHtml;
                    }
                }

                if ($changes === []) {
                    return;
                }

                $this->line(" - product #{$product->id} {$product->name}");
                $fixed++;

                if (! $dryRun) {
                    $product->forceFill($changes)->saveQuietly();
                }
            });

        return $fixed;
    }

    /**
     * The /uploads path of an old WordPress image on this server, trying the full-size original
     * when WordPress linked a resized copy such as photo-800x800.png.
     */
    private function localCopyOf(string $url): ?string
    {
        $fileName = rawurldecode(basename((string) parse_url($url, PHP_URL_PATH)));
        $original = (string) preg_replace('/-\d+x\d+(\.[a-z0-9]+)$/i', '$1', $fileName);

        foreach (array_unique([$fileName, $original]) as $candidate) {
            if ($candidate !== '' && is_file(public_path('uploads/'.$candidate))) {
                return '/uploads/'.$candidate;
            }
        }

        return null;
    }

    private function fixHeroSlides(bool $dryRun): int
    {
        $fixed = 0;

        foreach (HeroBannerImage::orderBy('id')->get() as $slide) {
            $link = $this->newSlideLink((string) $slide->link);
            $altText = preg_match('#^https?://#i', (string) $slide->alt_text) === 1 ? ($slide->title ?: 'Thyaga Mall') : $slide->alt_text;

            if ($link === $slide->link && $altText === $slide->alt_text) {
                continue;
            }

            $this->line(" - slide #{$slide->id}: {$slide->link} -> {$link}");
            $fixed++;

            if (! $dryRun) {
                $slide->update(['link' => $link, 'alt_text' => $altText]);
            }
        }

        return $fixed;
    }

    private function newSlideLink(string $link): string
    {
        // The old test sites served the shop under /thyaga or /ThyagaMall.
        if (preg_match('#^https?://[a-z.]*loopsintegrated\.co/(?:thyaga|ThyagaMall)(/[^?\#]*)?#i', $link, $match) === 1) {
            return ($match[1] ?? '') !== '' ? $match[1] : '/';
        }

        // Old WordPress category pages become the shop filtered by that category.
        if (preg_match('#^https?://(?:mall|store)\.thyaga\.lk/product-category/(?:[^/?\#]+/)*?([^/?\#]+)/?(?:[?\#].*)?$#i', $link, $match) === 1) {
            return '/shop?category='.$this->existingCategorySlug($match[1]);
        }

        return $link;
    }

    /**
     * The old shop used singular slugs for some categories that are plural here (gift -> gifts).
     */
    private function existingCategorySlug(string $slug): string
    {
        foreach ([$slug, $slug.'s'] as $candidate) {
            if (Category::where('slug', $candidate)->exists()) {
                return $candidate;
            }
        }

        return $slug;
    }
}
