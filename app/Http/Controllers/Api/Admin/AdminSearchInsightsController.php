<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\SearchQuery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * Admin → Search Insights: what shoppers type in the search bar, the most searched words,
 * and searches that found nothing.
 */
class AdminSearchInsightsController extends Controller
{
    /** Periods the page offers, in days. */
    private const PERIODS = [7, 30, 90, 365];

    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'days' => 'nullable|integer|in:'.implode(',', self::PERIODS),
        ]);

        $days = (int) ($validated['days'] ?? 30);
        $since = now()->subDays($days);
        $inPeriod = fn () => SearchQuery::query()->where('created_at', '>=', $since);

        $totalSearches = $inPeriod()->count();
        $searchesWithoutResults = $inPeriod()->where('results_count', 0)->count();

        $topSearches = $inPeriod()
            ->select('term', DB::raw('COUNT(*) as searches'), DB::raw('MAX(created_at) as last_searched_at'), DB::raw('MIN(results_count) as fewest_results'), DB::raw('MAX(results_count) as most_results'))
            ->groupBy('term')
            ->orderByDesc('searches')
            ->orderByDesc('last_searched_at')
            ->limit(50)
            ->get();

        $searchesWithNoResults = $inPeriod()
            ->where('results_count', 0)
            ->select('term', DB::raw('COUNT(*) as searches'), DB::raw('MAX(created_at) as last_searched_at'))
            ->groupBy('term')
            ->orderByDesc('searches')
            ->orderByDesc('last_searched_at')
            ->limit(50)
            ->get();

        $recentSearches = $inPeriod()
            ->latest('created_at')
            ->latest('id')
            ->limit(50)
            ->get(['term', 'results_count', 'created_at']);

        return response()->json([
            'success' => true,
            'data' => [
                'days' => $days,
                'summary' => [
                    'total_searches' => $totalSearches,
                    'different_terms' => $inPeriod()->distinct()->count('term'),
                    'searches_without_results' => $searchesWithoutResults,
                ],
                'top_searches' => $topSearches,
                'no_result_searches' => $searchesWithNoResults,
                'recent_searches' => $recentSearches,
            ],
        ]);
    }
}
