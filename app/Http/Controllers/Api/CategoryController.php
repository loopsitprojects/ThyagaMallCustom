<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class CategoryController extends Controller
{
    /**
     * Active category tree (any depth), ordered for display.
     * Each node carries its own `products_count` and a `total_products_count`
     * that includes all of its sub-categories. Only products shoppers can see are
     * counted, and a product is counted once per node even when it sits in several
     * of the categories below it.
     */
    public function index(): JsonResponse
    {
        $categories = Category::where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $this->buildTree($categories->groupBy(fn (Category $c) => $c->parent_id ?? 0), 0, $this->visibleProductIdsByCategory()),
        ]);
    }

    /**
     * Ids of shown products in each category, by main or extra category.
     *
     * @return array<int, array<int, true>>
     */
    private function visibleProductIdsByCategory(): array
    {
        $byCategory = [];

        $mainCategories = Product::where('is_active', true)->whereNotNull('category_id')->pluck('category_id', 'id');
        foreach ($mainCategories as $productId => $categoryId) {
            $byCategory[$categoryId][$productId] = true;
        }

        $extraCategories = DB::table('category_product')
            ->join('products', 'products.id', '=', 'category_product.product_id')
            ->where('products.is_active', true)
            ->get(['category_product.category_id', 'category_product.product_id']);
        foreach ($extraCategories as $row) {
            $byCategory[$row->category_id][$row->product_id] = true;
        }

        return $byCategory;
    }

    public function show(string $slug): JsonResponse
    {
        $category = Category::where('slug', $slug)
            ->with(['children', 'products' => function ($q) {
                $q->where('is_active', true)->with('images');
            }])
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $category,
        ]);
    }

    /**
     * @param  Collection<int, Collection<int, Category>>  $byParent
     * @param  array<int, array<int, true>>  $productIdsByCategory
     * @return array<int, array<string, mixed>>
     */
    private function buildTree(Collection $byParent, int $parentId, array $productIdsByCategory): array
    {
        return $byParent->get($parentId, collect())->map(function (Category $category) use ($byParent, $productIdsByCategory) {
            $ownProductIds = $productIdsByCategory[$category->id] ?? [];
            $subtreeProductIds = $ownProductIds + $this->subtreeProductIds($byParent, $category->id, $productIdsByCategory);

            return array_merge($category->toArray(), [
                'children' => $this->buildTree($byParent, $category->id, $productIdsByCategory),
                'products_count' => count($ownProductIds),
                'total_products_count' => count($subtreeProductIds),
            ]);
        })->values()->all();
    }

    /**
     * Shown product ids anywhere below a category.
     *
     * @param  Collection<int, Collection<int, Category>>  $byParent
     * @param  array<int, array<int, true>>  $productIdsByCategory
     * @return array<int, true>
     */
    private function subtreeProductIds(Collection $byParent, int $categoryId, array $productIdsByCategory): array
    {
        $ids = [];
        foreach ($byParent->get($categoryId, collect()) as $child) {
            $ids += ($productIdsByCategory[$child->id] ?? []) + $this->subtreeProductIds($byParent, $child->id, $productIdsByCategory);
        }

        return $ids;
    }
}
