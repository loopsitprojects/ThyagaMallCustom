<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Product;
use App\Models\SearchQuery;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class SearchInsightsTest extends TestCase
{
    use RefreshDatabase;

    private const BROWSER = 'Mozilla/5.0 (Macintosh) Chrome/131.0 Safari/537.36';

    protected function setUp(): void
    {
        parent::setUp();

        foreach (['Rice Cooker', 'Rice Bowl Set', 'Electric Kettle'] as $index => $name) {
            Product::create([
                'name' => $name, 'slug' => 'product-'.$index, 'sku' => 'SKU-'.$index,
                'regular_price' => 1000, 'stock_quantity' => 5, 'is_active' => true,
            ]);
        }
    }

    private function search(string $query, array $extra = [], string $userAgent = self::BROWSER, string $ip = '203.0.113.7'): void
    {
        $this->withHeaders(['User-Agent' => $userAgent])
            ->withServerVariables(['REMOTE_ADDR' => $ip])
            ->getJson('/api/products?'.http_build_query(['search' => $query] + $extra))
            ->assertOk();
    }

    /**
     * @param  list<string>|null  $permissions
     */
    private function adminToken(string $role = 'super_admin', ?array $permissions = null): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => fake()->unique()->safeEmail(), 'password' => Hash::make('admin-pass-123'),
            'role' => $role, 'status' => 'active', 'permissions' => $permissions,
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    public function test_a_search_is_saved_with_its_words_tidied_and_the_number_of_products_found(): void
    {
        $this->search('  Rice   COOKER ');
        $this->search('perfume');

        $this->assertDatabaseHas('search_queries', ['term' => 'rice cooker', 'results_count' => 1]);
        $this->assertDatabaseHas('search_queries', ['term' => 'perfume', 'results_count' => 0]);
        $this->assertNotSame('203.0.113.7', SearchQuery::first()->visitor_hash);
    }

    public function test_the_same_visitor_repeating_a_search_counts_once_until_the_window_passes(): void
    {
        $this->search('rice');
        $this->search('Rice', ['sort' => 'price_asc']);
        $this->search('rice', ['page' => 2, 'per_page' => 1]);
        $this->assertSame(1, SearchQuery::count());

        $this->search('rice', [], self::BROWSER, '198.51.100.20');
        $this->assertSame(2, SearchQuery::count());

        $this->travel(SearchQuery::REPEAT_WINDOW_MINUTES + 1)->minutes();
        $this->search('rice');
        $this->assertSame(3, SearchQuery::count());
    }

    public function test_browsing_without_a_search_and_crawlers_are_not_saved(): void
    {
        $this->getJson('/api/products?category=kitchen')->assertOk();
        $this->search('rice', [], 'Mozilla/5.0 (compatible; Googlebot/2.1)');

        $this->assertSame(0, SearchQuery::count());
    }

    public function test_admin_sees_most_searched_words_searches_that_found_nothing_and_latest_searches(): void
    {
        SearchQuery::factory()->count(3)->create(['term' => 'rice cooker', 'results_count' => 1]);
        SearchQuery::factory()->withoutResults()->count(2)->create(['term' => 'iphone']);
        SearchQuery::factory()->create(['term' => 'kettle', 'results_count' => 1, 'created_at' => now()->subMinute()]);
        SearchQuery::factory()->withoutResults()->create(['term' => 'old search', 'created_at' => now()->subDays(40)]);

        $response = $this->withToken($this->adminToken())->getJson('/api/admin/search-insights?days=30')->assertOk();

        $response->assertJsonPath('data.summary.total_searches', 6)
            ->assertJsonPath('data.summary.different_terms', 3)
            ->assertJsonPath('data.summary.searches_without_results', 2)
            ->assertJsonPath('data.top_searches.0.term', 'rice cooker')
            ->assertJsonPath('data.top_searches.0.searches', 3)
            ->assertJsonCount(1, 'data.no_result_searches')
            ->assertJsonPath('data.no_result_searches.0.term', 'iphone')
            ->assertJsonPath('data.no_result_searches.0.searches', 2)
            ->assertJsonCount(6, 'data.recent_searches');

        $this->withToken($this->adminToken())->getJson('/api/admin/search-insights?days=90')
            ->assertJsonPath('data.summary.total_searches', 7);
    }

    public function test_search_insights_returns_422_for_a_period_it_does_not_offer(): void
    {
        $this->withToken($this->adminToken())->getJson('/api/admin/search-insights?days=3')
            ->assertUnprocessable()
            ->assertJsonValidationErrors('days');
    }

    public function test_only_admins_with_the_search_insights_permission_can_see_it(): void
    {
        $this->getJson('/api/admin/search-insights')->assertUnauthorized();
        $this->withToken($this->adminToken('manager', ['orders']))->getJson('/api/admin/search-insights')->assertForbidden();

        $this->app['auth']->forgetGuards();
        $this->withToken($this->adminToken('editor'))->getJson('/api/admin/search-insights')->assertOk();
    }

    public function test_searches_older_than_a_year_are_deleted(): void
    {
        SearchQuery::factory()->create(['term' => 'kept', 'created_at' => now()->subDays(SearchQuery::KEEP_DAYS - 1)]);
        SearchQuery::factory()->create(['term' => 'removed', 'created_at' => now()->subDays(SearchQuery::KEEP_DAYS + 1)]);

        $this->artisan('model:prune', ['--model' => [SearchQuery::class]])->assertSuccessful();

        $this->assertDatabaseHas('search_queries', ['term' => 'kept']);
        $this->assertDatabaseMissing('search_queries', ['term' => 'removed']);
    }
}
