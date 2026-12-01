<?php

namespace App\Console\Commands;

use App\Models\Category;
use App\Models\Merchant;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Console\Command;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Throwable;

/**
 * Brings the catalogue in line with a WooCommerce product export without wiping anything:
 * existing products (matched by SKU) get their price, sale price, stock, name and visibility
 * updated, and products the store doesn't have yet are added with their images. Products that
 * are missing from the export are left untouched, as are orders, reviews and categories.
 */
class SyncCsvProducts extends Command
{
    protected $signature = 'thyaga:sync-csv
        {file : Path to the WooCommerce "Products Export" CSV}
        {--dry-run : Show what would change without saving anything}
        {--sql= : Also write the changes as an SQL file to import on servers without SSH}
        {--no-images : Do not download missing product images}
        {--slugs-file= : Product slug list for the static product pages (default: the frontend data file)}';

    protected $description = 'Update existing products and add new ones from a WooCommerce product export (non-destructive)';

    /** Images are only fetched from the store the export came from. */
    private const IMAGE_HOSTS = ['mall.thyaga.lk'];

    private const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

    /** Category paths in the export that don't match a category name directly. */
    private const CATEGORY_ALIASES = [
        'gift>hamper' => 'hamper',
        'gift>hampers' => 'hamper',
        'gifts>hamper' => 'hamper',
        'gifts>hampers' => 'hamper',
        'electronics>accessories' => 'accessories-electronics',
        'beauty>personal care' => 'personalcare',
        'playstation>ps 4 games' => 'ps4-games',
        'playstation>ps 5 games' => 'ps5-games',
    ];

    /** @var array<string, int> lower-case category name or slug → id */
    private array $categoryLookup = [];

    /** @var array<string, string> category id → slug, for the SQL file */
    private array $categorySlugs = [];

    /** @var list<string> */
    private array $sql = [];

    /** @var array<int, true> ids of the merchants that exist */
    private array $merchantIds = [];

    /** @var list<string> slugs of the products added in this run */
    private array $createdSlugs = [];

    public function handle(): int
    {
        $file = (string) $this->argument('file');
        if (! is_file($file)) {
            $this->error("CSV file not found: {$file}");

            return self::FAILURE;
        }

        $dryRun = (bool) $this->option('dry-run');
        $rows = $this->readRows($file);
        $this->buildCategoryLookup();
        $this->merchantIds = Merchant::pluck('id')->flip()->map(fn () => true)->all();

        $existing = Product::all()->keyBy('sku');
        $updates = [];
        $creates = [];
        $skipped = [];

        foreach ($rows as $row) {
            $data = $this->mapRow($row);
            if ($data === null) {
                $skipped[] = trim($row['Title'] ?? '').' (no price)';

                continue;
            }

            $product = $existing[$data['sku']] ?? null;
            if ($product === null) {
                $creates[] = $data;

                continue;
            }

            $changes = $this->changesFor($product, $data);
            if ($changes !== []) {
                $updates[] = [$product, $changes];
            }
        }

        $this->table(['', 'Products'], [
            ['Rows in the export', count($rows)],
            ['Existing products to update', count($updates)],
            ['New products to add', count($creates)],
            ['Skipped (no price)', count($skipped)],
            ['In the store but not in the export (left as is)', $existing->keys()->diff(array_column($rows, 'resolved_sku'))->count()],
        ]);
        foreach ($skipped as $name) {
            $this->line("  skipped: {$name}");
        }

        if ($dryRun) {
            foreach (array_slice($updates, 0, 15) as [$product, $changes]) {
                $this->line("  {$product->sku} {$product->name}: ".$this->describe($product, $changes));
            }
            $this->info('Dry run: nothing was saved.');

            return self::SUCCESS;
        }

        $images = $this->option('no-images') ? ['downloaded' => 0, 'failed' => []] : $this->downloadMissingImages($creates);

        DB::transaction(function () use ($updates, $creates) {
            foreach ($updates as [$product, $changes]) {
                // Saved through the model so restock alerts still go out when an item comes back.
                $product->update($changes);
                $this->sql[] = $this->updateSql($product->sku, $changes);
            }

            $slugs = Product::pluck('slug')->flip();
            foreach ($creates as $data) {
                $this->createProduct($data, $slugs);
            }
        });

        $this->appendSlugs($this->createdSlugs);

        if ($sqlPath = $this->option('sql')) {
            $this->writeSql($sqlPath, count($updates), count($creates));
        }

        $this->info('Updated '.count($updates).' products and added '.count($creates).' new ones.');
        $this->info("Downloaded {$images['downloaded']} product images.");
        foreach ($images['failed'] as $failure) {
            $this->warn("  image not downloaded: {$failure}");
        }

        return self::SUCCESS;
    }

    /**
     * @return list<array<string, string>>
     */
    private function readRows(string $file): array
    {
        $handle = fopen($file, 'r');
        if (fread($handle, 3) !== "\xEF\xBB\xBF") {
            rewind($handle);
        }

        $headers = array_map('trim', fgetcsv($handle, 0, ',', '"', '\\') ?: []);
        $rows = [];
        while (($values = fgetcsv($handle, 0, ',', '"', '\\')) !== false) {
            if (count($values) !== count($headers) || trim($values[array_search('Title', $headers, true)] ?? '') === '') {
                continue;
            }
            $row = array_combine($headers, array_map('trim', $values));
            $row['resolved_sku'] = $row['Sku'] ?: 'THY-'.$row['ID'];
            $rows[] = $row;
        }
        fclose($handle);

        return $rows;
    }

    /**
     * Product fields from one export row, using the same rules as thyaga:import-csv.
     *
     * @param  array<string, string>  $row
     * @return array<string, mixed>|null null when the row has no usable price
     */
    private function mapRow(array $row): ?array
    {
        $money = fn (string $value): float => (float) preg_replace('/[^0-9.]/', '', $value);

        $regular = $money($row['Regular Price'] ?? '');
        if ($regular <= 0) {
            $regular = $money($row['Price'] ?? '');
        }
        if ($regular <= 0) {
            return null;
        }

        $sale = $money($row['Sale Price'] ?? '');
        $stockRaw = $row['Stock'] ?? '';
        $stock = strtolower($row['Stock Status'] ?? '') === 'outofstock'
            ? 0
            : (is_numeric($stockRaw) ? (int) $stockRaw : 50);

        $images = [];
        foreach (array_merge([$row['Image Featured'] ?? ''], explode('|', $row['Image URL'] ?? '')) as $url) {
            $url = trim($url);
            if ($url !== '' && ! isset($images[$this->imageFileName($url)])) {
                $images[$this->imageFileName($url)] = $url;
            }
        }
        unset($images['']);

        $title = html_entity_decode($row['Title'], ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return [
            'sku' => $row['resolved_sku'],
            'name' => $title,
            'slug' => $row['Slug'] ?: Str::slug($title),
            'regular_price' => round($regular, 2),
            'sale_price' => $sale > 0 && $sale < $regular ? round($sale, 2) : null,
            'stock_quantity' => $stock,
            'is_active' => strtolower($row['Status'] ?? '') === 'publish',
            'is_featured' => strtolower($row['Featured'] ?? '') === 'yes',
            'short_description' => $row['Short Description'] ?: null,
            'description' => $row['Content'] ?: ($row['Short Description'] ?: null),
            'category_id' => $this->resolveCategoryId($row['Product categories'] ?? ''),
            'images' => $images,
        ];
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function changesFor(Product $product, array $data): array
    {
        $changes = [];
        if (abs((float) $product->regular_price - $data['regular_price']) > 0.001) {
            $changes['regular_price'] = $data['regular_price'];
        }
        $currentSale = $product->sale_price === null ? null : (float) $product->sale_price;
        if ($currentSale !== $data['sale_price'] && ! ($currentSale !== null && $data['sale_price'] !== null && abs($currentSale - $data['sale_price']) < 0.001)) {
            $changes['sale_price'] = $data['sale_price'];
        }
        if ((int) $product->stock_quantity !== $data['stock_quantity']) {
            $changes['stock_quantity'] = $data['stock_quantity'];
        }
        if ($product->name !== $data['name']) {
            $changes['name'] = $data['name'];
        }
        if ((bool) $product->is_active !== $data['is_active']) {
            $changes['is_active'] = $data['is_active'];
        }

        return $changes;
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  Collection<string, int>  $slugs
     */
    private function createProduct(array $data, Collection $slugs): void
    {
        $slug = $data['slug'];
        if ($slugs->has($slug)) {
            $slug = $slug.'-'.Str::lower(Str::slug($data['sku']));
        }
        $slugs->put($slug, 0);
        $this->createdSlugs[] = $slug;

        $merchantId = $this->merchantFor($data['category_id']);

        $product = Product::create([
            'category_id' => $data['category_id'],
            'merchant_id' => $merchantId,
            'name' => $data['name'],
            'slug' => $slug,
            'sku' => $data['sku'],
            'short_description' => $data['short_description'],
            'description' => $data['description'],
            'regular_price' => $data['regular_price'],
            'sale_price' => $data['sale_price'],
            'stock_quantity' => $data['stock_quantity'],
            'low_stock_threshold' => 5,
            'rating_avg' => 0,
            'reviews_count' => 0,
            'is_featured' => $data['is_featured'],
            'is_active' => $data['is_active'],
        ]);

        $order = 0;
        foreach (array_keys($data['images']) as $fileName) {
            ProductImage::create([
                'product_id' => $product->id,
                'image_url' => '/uploads/'.$fileName,
                'is_primary' => $order === 0,
                'sort_order' => $order,
            ]);
            $order++;
        }

        $this->sql[] = $this->insertSql($product, $merchantId, array_keys($data['images']));
    }

    /**
     * Fetch images of new products that aren't in public/uploads yet.
     *
     * @param  list<array<string, mixed>>  $creates
     * @return array{downloaded: int, failed: list<string>}
     */
    private function downloadMissingImages(array $creates): array
    {
        $downloaded = 0;
        $failed = [];

        foreach ($creates as $data) {
            foreach ($data['images'] as $fileName => $url) {
                $target = public_path('uploads/'.$fileName);
                if (is_file($target)) {
                    continue;
                }

                $host = parse_url($url, PHP_URL_HOST);
                if (! in_array($host, self::IMAGE_HOSTS, true) || ! preg_match('/^[\w.\-() ]+\.(jpe?g|png|webp|avif|gif)$/i', $fileName)) {
                    $failed[] = "{$fileName} (not a product image from ".implode(', ', self::IMAGE_HOSTS).')';

                    continue;
                }

                try {
                    $response = Http::timeout(60)->retry(2, 1000, throw: false)->get($url);
                    $type = (string) $response->header('Content-Type');
                    if (! $response->successful() || ! str_starts_with($type, 'image/') || strlen($response->body()) > self::MAX_IMAGE_BYTES) {
                        $failed[] = "{$fileName} (HTTP {$response->status()}, {$type})";

                        continue;
                    }
                    file_put_contents($target, $response->body());
                    $downloaded++;
                } catch (Throwable $e) {
                    $failed[] = "{$fileName} ({$e->getMessage()})";
                }
            }
        }

        return ['downloaded' => $downloaded, 'failed' => $failed];
    }

    private function imageFileName(string $url): string
    {
        $path = (string) parse_url($url, PHP_URL_PATH);

        return rawurldecode(basename($path));
    }

    /**
     * Read-only lookup of existing categories, so admin edits to them are never overwritten.
     */
    private function buildCategoryLookup(): void
    {
        foreach (Category::all() as $category) {
            $this->categoryLookup[strtolower($category->name)] ??= $category->id;
            $this->categoryLookup[$category->slug] = $category->id;
            $this->categorySlugs[$category->id] = $category->slug;
        }
    }

    private function resolveCategoryId(string $column): ?int
    {
        $path = strtolower(trim(explode('|', $column)[0]));
        $home = $this->categoryLookup['home'] ?? null;
        if ($path === '') {
            return $home;
        }

        if (isset(self::CATEGORY_ALIASES[$path], $this->categoryLookup[self::CATEGORY_ALIASES[$path]])) {
            return $this->categoryLookup[self::CATEGORY_ALIASES[$path]];
        }

        $parts = array_map('trim', explode('>', $path));
        foreach ([end($parts), $parts[0]] as $name) {
            if (isset($this->categoryLookup[$name])) {
                return $this->categoryLookup[$name];
            }
            if (isset($this->categoryLookup[Str::slug($name)])) {
                return $this->categoryLookup[Str::slug($name)];
            }
        }

        return $home;
    }

    /**
     * Same merchant guess as thyaga:import-csv, keyed by category slug instead of fixed ids.
     */
    private function merchantFor(?int $categoryId): ?int
    {
        $slug = $categoryId ? ($this->categorySlugs[$categoryId] ?? null) : null;

        $merchantId = match ($slug) {
            'personalcare', 'perfumes' => 1,
            'footwear', 'lifestyle' => 2,
            'beverages' => 3,
            'appliances', 'accessories-electronics' => 4,
            'confectionery' => 7,
            'kitchen', 'living' => 6,
            default => null,
        };

        return $merchantId !== null && isset($this->merchantIds[$merchantId]) ? $merchantId : null;
    }

    /**
     * @param  list<string>  $slugs
     */
    private function appendSlugs(array $slugs): void
    {
        $file = $this->option('slugs-file') ?: resource_path('frontend/src/data/product-slugs.json');
        if ($slugs === [] || ! is_file($file)) {
            return;
        }

        $current = json_decode((string) file_get_contents($file), true) ?: ['[slug]'];
        $merged = array_values(array_unique(array_merge($current, $slugs)));
        file_put_contents($file, json_encode($merged, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)."\n");
    }

    /**
     * @param  array<string, mixed>  $changes
     */
    private function describe(Product $product, array $changes): string
    {
        return collect($changes)
            ->map(fn ($value, $field) => $field.' '.json_encode($product->getOriginal($field)).' → '.json_encode($value))
            ->implode(', ');
    }

    private function quote(mixed $value): string
    {
        return match (true) {
            $value === null => 'NULL',
            is_bool($value) => $value ? '1' : '0',
            is_int($value), is_float($value) => (string) $value,
            default => DB::connection()->getPdo()->quote((string) $value),
        };
    }

    /**
     * @param  array<string, mixed>  $changes
     */
    private function updateSql(string $sku, array $changes): string
    {
        $sets = collect($changes)->map(fn ($value, $field) => "`{$field}` = ".$this->quote($value))->implode(', ');

        return "UPDATE `products` SET {$sets}, `updated_at` = NOW() WHERE `sku` = {$this->quote($sku)};";
    }

    /**
     * Insert that finds the category and merchant by slug / id on the target server, and is
     * skipped when a product with the same SKU already exists there.
     *
     * @param  list<string>  $images
     */
    private function insertSql(Product $product, ?int $merchantId, array $images): string
    {
        $categorySlug = $this->categorySlugs[$product->category_id] ?? 'home';
        $q = fn ($v) => $this->quote($v);
        $sku = $q($product->sku);

        $sql = 'INSERT INTO `products` (`category_id`, `brand_id`, `merchant_id`, `name`, `slug`, `sku`, `short_description`, `description`, `regular_price`, `sale_price`, `stock_quantity`, `low_stock_threshold`, `rating_avg`, `reviews_count`, `is_featured`, `is_active`, `created_at`, `updated_at`)'
            ."\nSELECT COALESCE((SELECT `id` FROM `categories` WHERE `slug` = {$q($categorySlug)} LIMIT 1), (SELECT `id` FROM `categories` WHERE `slug` = 'home' LIMIT 1)), NULL, "
            .($merchantId ? "(SELECT `id` FROM `merchants` WHERE `id` = {$merchantId})" : 'NULL').', '
            .implode(', ', [
                $q($product->name), $q($product->slug), $sku, $q($product->short_description), $q($product->description),
                $q((float) $product->regular_price), $q($product->sale_price === null ? null : (float) $product->sale_price),
                $q((int) $product->stock_quantity), '5', '0', '0', $q((bool) $product->is_featured), $q((bool) $product->is_active),
            ])
            .", NOW(), NOW() FROM DUAL\nWHERE NOT EXISTS (SELECT 1 FROM `products` WHERE `sku` = {$sku});";

        foreach ($images as $order => $fileName) {
            $url = $q('/uploads/'.$fileName);
            $sql .= "\nINSERT INTO `product_images` (`product_id`, `image_url`, `is_primary`, `sort_order`, `created_at`, `updated_at`)"
                ."\nSELECT `p`.`id`, {$url}, ".($order === 0 ? 1 : 0).", {$order}, NOW(), NOW() FROM `products` `p`"
                ."\nWHERE `p`.`sku` = {$sku} AND NOT EXISTS (SELECT 1 FROM `product_images` `i` WHERE `i`.`product_id` = `p`.`id` AND `i`.`image_url` = {$url});";
        }

        return $sql;
    }

    private function writeSql(string $path, int $updated, int $added): void
    {
        $header = "-- Product catalogue update from a WooCommerce export ({$updated} updated, {$added} added), generated by `php artisan thyaga:sync-csv`.\n"
            ."-- For servers without SSH: import in phpMyAdmin (select the database -> Import). Safe to run more than once.\n"
            ."-- New products' images must already be in public/uploads/ (they are deployed with the code).\n\n";

        file_put_contents($path, $header.implode("\n\n", $this->sql)."\n");
        $this->info("SQL written to {$path}");
    }
}
