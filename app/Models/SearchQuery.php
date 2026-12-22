<?php

namespace App\Models;

use Database\Factories\SearchQueryFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\MassPrunable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

/**
 * One search a shopper ran from the search bar: the words, normalised, and how many products matched.
 * No account, IP address or other personal details are kept.
 */
class SearchQuery extends Model
{
    /** @use HasFactory<SearchQueryFactory> */
    use HasFactory, MassPrunable;

    public const UPDATED_AT = null;

    /** The same visitor searching the same words again within this many minutes counts once. */
    public const REPEAT_WINDOW_MINUTES = 30;

    /** Searches are kept for this many days. */
    public const KEEP_DAYS = 365;

    protected $fillable = ['term', 'results_count', 'visitor_hash'];

    protected function casts(): array
    {
        return [
            'results_count' => 'integer',
            'created_at' => 'datetime',
        ];
    }

    /**
     * Lower case, single spaces, at most 100 characters, so "Gift  Hamper" and "gift hamper" count together.
     */
    public static function normaliseTerm(string $search): string
    {
        return mb_substr(mb_strtolower(trim((string) preg_replace('/\s+/u', ' ', $search))), 0, 100);
    }

    /**
     * Saves a search from the storefront, once per visitor and term within the repeat window.
     * Searches from crawlers are skipped.
     */
    public static function record(Request $request, string $search, int $resultsCount): void
    {
        $term = self::normaliseTerm($search);
        $userAgent = (string) $request->userAgent();

        if ($term === '' || preg_match('/bot|crawl|spider|slurp|preview|headless/i', $userAgent)) {
            return;
        }

        $visitorHash = hash_hmac('sha256', $request->ip().'|'.$userAgent, (string) config('app.key'));

        $alreadyCounted = self::where('term', $term)
            ->where('visitor_hash', $visitorHash)
            ->where('created_at', '>=', now()->subMinutes(self::REPEAT_WINDOW_MINUTES))
            ->exists();

        if (! $alreadyCounted) {
            self::create(['term' => $term, 'results_count' => $resultsCount, 'visitor_hash' => $visitorHash]);
        }
    }

    /**
     * Searches older than KEEP_DAYS are deleted by `php artisan model:prune`.
     */
    public function prunable(): Builder
    {
        return static::where('created_at', '<', now()->subDays(self::KEEP_DAYS));
    }
}
