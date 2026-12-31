<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Merchant;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class MerchantTagsTest extends TestCase
{
    use RefreshDatabase;

    private function adminToken(): string
    {
        return Admin::create([
            'name' => 'Admin', 'email' => 'admin@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    public function test_admin_adds_tidied_tags_and_can_search_merchants_by_tag(): void
    {
        $token = $this->adminToken();

        $this->withToken($token)->postJson('/api/admin/merchants', [
            'name' => 'New Leeds',
            'tags' => ['  Electronics &   Home ', 'Retail & Gifts', 'electronics & home', ''],
            'commission_rate' => 30,
        ])->assertCreated()
            ->assertJsonPath('data.tags', ['Electronics & Home', 'Retail & Gifts'])
            ->assertJsonPath('data.business_type', 'Electronics & Home, Retail & Gifts')
            ->assertJsonMissingPath('data.commission_rate');

        $this->withToken($token)->postJson('/api/admin/merchants', ['name' => 'Cake House', 'tags' => ['Cakes & Sweet Treats']])->assertCreated();

        $this->withToken($token)->getJson('/api/admin/merchants?search=Retail')
            ->assertOk()
            ->assertJsonPath('data.*.name', ['New Leeds']);
    }

    public function test_admin_replaces_or_clears_tags_and_other_edits_keep_them(): void
    {
        $merchant = Merchant::create(['name' => 'New Leeds', 'slug' => 'new-leeds', 'tags' => ['Electronics & Home'], 'business_type' => 'Electronics & Home']);
        $token = $this->adminToken();

        $this->withToken($token)->putJson("/api/admin/merchants/{$merchant->id}", ['city' => 'Kandy'])
            ->assertOk()
            ->assertJsonPath('data.tags', ['Electronics & Home'])
            ->assertJsonMissingPath('data.commission_rate');

        $this->withToken($token)->putJson("/api/admin/merchants/{$merchant->id}", ['tags' => ['Furniture & Living', 'Retail & Gifts']])
            ->assertOk()
            ->assertJsonPath('data.tags', ['Furniture & Living', 'Retail & Gifts']);

        $this->withToken($token)->putJson("/api/admin/merchants/{$merchant->id}", ['tags' => []])
            ->assertOk()
            ->assertJsonPath('data.tags', [])
            ->assertJsonPath('data.business_type', null);
    }

    public function test_admin_cannot_add_too_many_or_too_long_tags(): void
    {
        $token = $this->adminToken();

        $this->withToken($token)->postJson('/api/admin/merchants', [
            'name' => 'New Leeds',
            'tags' => array_map(fn (int $n): string => "Tag {$n}", range(1, 11)),
        ])->assertUnprocessable()->assertJsonValidationErrors('tags');

        $this->withToken($token)->postJson('/api/admin/merchants', [
            'name' => 'New Leeds',
            'tags' => [str_repeat('x', 41)],
        ])->assertUnprocessable()->assertJsonValidationErrors('tags.0');

        $this->assertDatabaseCount('merchants', 0);
    }
}
