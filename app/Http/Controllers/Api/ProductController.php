<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\SearchQuery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Throwable;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        // Text filters must be plain values: a list (e.g. `search[]=x`) would otherwise crash the query.
        $request->validate([
            'search' => 'nullable|string|max:200',
            'category' => 'nullable|string|max:200',
            'brand' => 'nullable|string|max:1000',
            'sort' => 'nullable|string|max:50',
            'min_price' => 'nullable|numeric',
            'max_price' => 'nullable|numeric',
        ]);

        $query = Product::where('is_active', true)->with(['category', 'brand', 'images']);

        // Search query: every word must appear somewhere (name, description or SKU), in any order,
        // matching the header's quick search suggestions.
        if ($search = $request->query('search')) {
            $words = array_slice(array_values(array_filter(explode(' ', (string) preg_replace('/\s+/', ' ', trim((string) $search))))), 0, 6);
            foreach ($words as $word) {
                $query->where(function ($q) use ($word) {
                    $q->where('name', 'like', "%{$word}%")
                        ->orWhere('description', 'like', "%{$word}%")
                        ->orWhere('sku', 'like', "%{$word}%");
                });
            }
        }

        // Category filter
        if ($categorySlug = $request->query('category')) {
            $category = Category::where('slug', $categorySlug)->first();
            if ($category) {
                $query->whereIn('category_id', $category->selfAndDescendantIds());
            }
        }

        // Brand filter (single slug or comma-separated slugs)
        if ($brandParam = $request->query('brand')) {
            $brandSlugs = array_values(array_filter(array_map('trim', explode(',', (string) $brandParam))));
            if (count($brandSlugs) === 1) {
                $query->whereHas('brand', function ($bq) use ($brandSlugs) {
                    $bq->where('slug', $brandSlugs[0]);
                });
            } elseif (count($brandSlugs) > 1) {
                $query->whereHas('brand', function ($bq) use ($brandSlugs) {
                    $bq->whereIn('slug', $brandSlugs);
                });
            }
        }

        // Price range
        if ($minPrice = $request->query('min_price')) {
            $query->where('regular_price', '>=', (float) $minPrice);
        }
        if ($maxPrice = $request->query('max_price')) {
            $query->where('regular_price', '<=', (float) $maxPrice);
        }

        // Featured only
        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        // Sorting
        $sort = $request->query('sort', 'newest');
        switch ($sort) {
            case 'price_asc':
                $query->orderBy('regular_price', 'asc');
                break;
            case 'price_desc':
                $query->orderBy('regular_price', 'desc');
                break;
            case 'rating':
                $query->orderBy('rating_avg', 'desc');
                break;
            case 'popular':
            case 'best_selling':
                $query->orderBy('reviews_count', 'desc');
                break;
            case 'newest':
            default:
                $query->orderBy('created_at', 'desc');
                break;
        }

        // Many products share a date, price or rating: without a unique tie-breaker, pages repeat and skip items.
        $query->orderByDesc('id');

        $perPage = min(100, max(1, (int) $request->query('per_page', 24)));
        $products = $query->paginate($perPage);

        // A new search from the search bar (not the next page of one) is saved for Admin → Search Insights.
        if (filled($search) && $products->currentPage() === 1) {
            try {
                SearchQuery::record($request, (string) $search, $products->total());
            } catch (Throwable $e) {
                report($e);
            }
        }

        return response()->json([
            'success' => true,
            'data' => $products->items(),
            'pagination' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::where('slug', $slug)
            ->where('is_active', true)
            ->with(['category', 'images', 'flashSaleItems' => function ($q) {
                $q->whereHas('flashSale', function ($sq) {
                    $sq->where('is_active', true)
                        ->where('start_time', '<=', now())
                        ->where('end_time', '>=', now());
                });
            }])
            ->firstOrFail();

        // Related products in same category
        $relatedProducts = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('is_active', true)
            ->with('images')
            ->take(8)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'product' => $product,
                'related' => $relatedProducts,
            ],
        ]);
    }

    /**
     * Search-as-you-type suggestions for the header search box: the best matching products,
     * plus categories and brands to search within. Every typed word must appear in the name.
     */
    public function suggest(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'q' => 'required|string|max:100',
        ]);

        // LIKE wildcards typed by the shopper are treated as spaces.
        $phrase = trim(preg_replace('/\s+/', ' ', str_replace(['%', '_', '\\'], ' ', $validated['q'])));
        $words = array_slice(array_values(array_filter(explode(' ', $phrase), fn (string $word) => $word !== '')), 0, 6);

        if ($words === []) {
            return response()->json(['success' => true, 'data' => ['products' => [], 'categories' => [], 'brands' => []]]);
        }

        // A single letter is inside almost every name, so it only matches the start of a word.
        $isSingleLetter = mb_strlen($phrase) === 1;
        $matchName = function ($query, string $column, string $text) use ($isSingleLetter) {
            if ($isSingleLetter) {
                $query->where(fn ($q) => $q->where($column, 'like', "{$text}%")->orWhere($column, 'like', "% {$text}%"));
            } else {
                $query->where($column, 'like', "%{$text}%");
            }
        };

        $products = Product::where('is_active', true)
            ->where(function ($query) use ($words, $phrase, $matchName) {
                $query->where(function ($nameQuery) use ($words, $matchName) {
                    foreach ($words as $word) {
                        $matchName($nameQuery, 'name', $word);
                    }
                })->orWhere('sku', 'like', "{$phrase}%");
            })
            // Names starting with the phrase first, then a word starting with it, then in-stock items.
            ->orderByRaw('CASE WHEN name LIKE ? THEN 0 WHEN name LIKE ? THEN 1 ELSE 2 END', ["{$phrase}%", "% {$phrase}%"])
            ->orderByRaw('CASE WHEN stock_quantity >= min_order_quantity AND stock_quantity > 0 THEN 0 ELSE 1 END')
            ->orderBy('name')
            ->with('images')
            ->take(6)
            ->get()
            ->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'price' => (float) ($product->sale_price ?: $product->regular_price),
                'regular_price' => (float) $product->regular_price,
                'image' => $product->primary_image,
                'in_stock' => $product->is_in_stock,
            ]);

        $categories = Category::where('is_active', true)
            ->where(fn ($query) => $matchName($query, 'name', $phrase))
            ->orderByRaw('CASE WHEN name LIKE ? THEN 0 ELSE 1 END', ["{$phrase}%"])
            ->orderBy('name')
            ->take(4)
            ->get(['name', 'slug']);

        $brands = Brand::active()
            ->where(fn ($query) => $matchName($query, 'name', $phrase))
            ->orderByRaw('CASE WHEN name LIKE ? THEN 0 ELSE 1 END', ["{$phrase}%"])
            ->orderBy('name')
            ->take(3)
            ->get(['name', 'slug']);

        return response()->json([
            'success' => true,
            'data' => ['products' => $products, 'categories' => $categories, 'brands' => $brands],
        ]);
    }

    /**
     * Live stock for the products in a shopper's cart, so a cart saved earlier can flag what ran out.
     * Products that are hidden or deleted come back as unavailable.
     */
    public function stock(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'ids' => 'required|array|max:100',
            'ids.*' => 'integer',
        ]);

        $products = Product::whereIn('id', $validated['ids'])->get(['id', 'is_active', 'stock_quantity', 'min_order_quantity'])->keyBy('id');

        return response()->json([
            'success' => true,
            'data' => collect($validated['ids'])->unique()->values()->map(function (int $id) use ($products) {
                $product = $products->get($id);

                return [
                    'id' => $id,
                    'available' => $product !== null && $product->is_active,
                    'stock_quantity' => $product?->stock_quantity ?? 0,
                    'min_order_quantity' => $product?->minimumOrderQuantity() ?? 1,
                ];
            }),
        ]);
    }

    public function featured(): JsonResponse
    {
        $featured = Product::where('is_active', true)
            ->where('is_featured', true)
            ->with(['category', 'images'])
            ->take(12)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $featured,
        ]);
    }
}
