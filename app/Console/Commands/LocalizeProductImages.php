<?php

namespace App\Console\Commands;

use App\Models\ProductImage;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use Throwable;

/**
 * Some product images still load from the old WordPress shop. This copies them into public/uploads
 * and points the products at the copies, so the shop no longer depends on the old site.
 */
class LocalizeProductImages extends Command
{
    protected $signature = 'thyaga:localize-images {--dry-run : List what would be copied without downloading or changing anything}';

    protected $description = 'Copy product images still hosted on mall.thyaga.lk into public/uploads';

    private const IMAGE_HOSTS = ['mall.thyaga.lk'];

    private const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

    public function handle(): int
    {
        $dryRun = (bool) $this->option('dry-run');
        $copied = 0;
        $failed = [];

        $images = ProductImage::where(function ($query) {
            foreach (self::IMAGE_HOSTS as $host) {
                $query->orWhere('image_url', 'like', "https://{$host}/%")
                    ->orWhere('image_url', 'like', "http://{$host}/%");
            }
        })->orderBy('id')->get();

        $this->info(($dryRun ? '[dry run] ' : '')."Found {$images->count()} product image(s) on the old site.");

        foreach ($images as $image) {
            $url = (string) $image->image_url;
            $fileName = rawurldecode(basename((string) parse_url($url, PHP_URL_PATH)));

            if (! in_array(parse_url($url, PHP_URL_HOST), self::IMAGE_HOSTS, true)
                || preg_match('/^[\w.\-() ]+\.(jpe?g|png|webp|avif|gif)$/i', $fileName) !== 1) {
                $failed[] = "#{$image->id} {$url} (not a plain image file name)";

                continue;
            }

            $target = public_path('uploads/'.$fileName);

            if ($dryRun) {
                $this->line(" - #{$image->id} {$url} -> /uploads/{$fileName}".(is_file($target) ? ' (already on this server)' : ''));

                continue;
            }

            if (! is_file($target)) {
                try {
                    $response = Http::timeout(60)->retry(2, 1000, throw: false)->get($url);
                    $type = (string) $response->header('Content-Type');

                    if (! $response->successful() || ! str_starts_with($type, 'image/') || strlen($response->body()) > self::MAX_IMAGE_BYTES) {
                        $failed[] = "#{$image->id} {$url} (HTTP {$response->status()}, {$type})";

                        continue;
                    }

                    file_put_contents($target, $response->body());
                } catch (Throwable $e) {
                    $failed[] = "#{$image->id} {$url} ({$e->getMessage()})";

                    continue;
                }
            }

            $image->update(['image_url' => '/uploads/'.$fileName]);
            $copied++;
        }

        if (! $dryRun) {
            $this->info("Copied {$copied} image(s).");
        }

        foreach ($failed as $failure) {
            $this->warn("Not copied: {$failure}");
        }

        return self::SUCCESS;
    }
}
