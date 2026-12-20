<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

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

        // Search query
        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%");
            });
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
