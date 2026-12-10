<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BrandController extends Controller
{
    /**
     * List active brands for storefront (optionally scoped to a category slug and its subcategories,
     * or limited to brands that have at least one active product with `has_products=1`).
     */
    public function index(Request $request): JsonResponse
    {
        $request->validate(['category' => 'nullable|string|max:200']);

        $categorySlug = trim((string) $request->query('category', ''));
        $categoryIds = null;

        if ($categorySlug !== '') {
            $category = Category::where('slug', $categorySlug)->first();
            if (! $category) {
                return response()->json([
                    'success' => true,
                    'data' => [],
                ]);
            }
            $categoryIds = $category->selfAndDescendantIds();
        }

        $query = Brand::active()->withCount(['products' => function ($q) use ($categoryIds) {
            $q->where('is_active', true);
            if ($categoryIds !== null) {
                $q->whereIn('category_id', $categoryIds);
            }
        }]);

        if ($categoryIds !== null || $request->boolean('has_products')) {
            $query->whereHas('products', function ($q) use ($categoryIds) {
                $q->where('is_active', true);
                if ($categoryIds !== null) {
                    $q->whereIn('category_id', $categoryIds);
                }
            });
        }

        if ($request->boolean('featured')) {
            $query->featured();
        }

        $brands = $query->ordered()->get();

        return response()->json([
            'success' => true,
            'data' => $brands,
        ]);
    }

    /**
     * Show a brand and its active products.
     */
    public function show(string $slug): JsonResponse
    {
        $brand = Brand::where('slug', $slug)
            ->where('is_active', true)
            ->withCount(['products' => function ($q) {
                $q->where('is_active', true);
            }])
            ->firstOrFail();

        $products = $brand->products()
            ->where('is_active', true)
            ->with(['category', 'images'])
            ->latest()
            ->orderByDesc('id')
            ->paginate(24);

        return response()->json([
            'success' => true,
            'data' => [
                'brand' => $brand,
                'products' => $products,
            ],
        ]);
    }
}
