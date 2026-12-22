<?php

namespace Database\Factories;

use App\Models\SearchQuery;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SearchQuery>
 */
class SearchQueryFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'term' => fake()->randomElement(['gift hamper', 'rice cooker', 'chocolate', 'perfume', 'kettle']),
            'results_count' => fake()->numberBetween(0, 40),
            'visitor_hash' => hash('sha256', fake()->uuid()),
            'created_at' => now(),
        ];
    }

    public function withoutResults(): static
    {
        return $this->state(fn (): array => ['results_count' => 0]);
    }
}
