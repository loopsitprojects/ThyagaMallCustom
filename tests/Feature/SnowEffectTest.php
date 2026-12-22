<?php

namespace Tests\Feature;

use App\Models\Admin;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class SnowEffectTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @param  list<string>|null  $permissions
     */
    private function adminToken(?array $permissions = null): string
    {
        return Admin::create([
            'name' => 'Editor', 'email' => 'editor@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'editor', 'status' => 'active', 'permissions' => $permissions,
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    public function test_snow_is_off_on_the_storefront_until_an_admin_switches_it_on(): void
    {
        $this->getJson('/api/snow-effect')
            ->assertOk()
            ->assertJsonPath('data.enabled', false)
            ->assertJsonPath('data.logo_hat', false)
            ->assertJsonPath('data.santa_sleigh', false);
    }

    public function test_santa_sleigh_switches_on_and_off_without_changing_the_other_effects(): void
    {
        $token = $this->adminToken();
        $this->withToken($token)->putJson('/api/admin/snow-effect', ['enabled' => true])->assertOk();

        $this->withToken($token)->putJson('/api/admin/snow-effect', ['santa_sleigh' => true])
            ->assertOk()
            ->assertJsonPath('data.santa_sleigh', true)
            ->assertJsonPath('data.enabled', true)
            ->assertJsonPath('data.logo_hat', false);

        $this->getJson('/api/snow-effect')->assertJsonPath('data.santa_sleigh', true);

        $this->withToken($token)->putJson('/api/admin/snow-effect', ['santa_sleigh' => false])->assertOk();

        $this->getJson('/api/snow-effect')
            ->assertJsonPath('data.santa_sleigh', false)
            ->assertJsonPath('data.enabled', true);
    }

    public function test_logo_hat_switches_on_and_off_without_changing_the_snow(): void
    {
        $token = $this->adminToken();
        $this->withToken($token)->putJson('/api/admin/snow-effect', ['enabled' => true])->assertOk();

        $this->withToken($token)->putJson('/api/admin/snow-effect', ['logo_hat' => true])
            ->assertOk()
            ->assertJsonPath('data.logo_hat', true)
            ->assertJsonPath('data.enabled', true);

        $this->withToken($token)->putJson('/api/admin/snow-effect', ['enabled' => false])->assertOk();

        $this->getJson('/api/snow-effect')
            ->assertJsonPath('data.enabled', false)
            ->assertJsonPath('data.logo_hat', true);
    }

    public function test_admin_switching_snow_on_and_off_changes_the_storefront(): void
    {
        $token = $this->adminToken();

        $this->withToken($token)->putJson('/api/admin/snow-effect', ['enabled' => true])
            ->assertOk()
            ->assertJsonPath('data.enabled', true);

        $this->getJson('/api/snow-effect')->assertJsonPath('data.enabled', true);
        $this->assertDatabaseHas('activity_logs', ['action' => 'UPDATE_SNOW_EFFECT']);

        $this->withToken($token)->putJson('/api/admin/snow-effect', ['enabled' => false])->assertOk();

        $this->getJson('/api/snow-effect')->assertJsonPath('data.enabled', false);
    }

    public function test_snow_setting_rejects_visitors_and_admins_without_the_permission(): void
    {
        $this->putJson('/api/admin/snow-effect', ['enabled' => true])->assertUnauthorized();

        $this->withToken($this->adminToken(['orders']))->putJson('/api/admin/snow-effect', ['enabled' => true])->assertForbidden();

        $this->getJson('/api/snow-effect')->assertJsonPath('data.enabled', false);
    }

    public function test_snow_setting_returns_422_for_a_missing_or_invalid_value(): void
    {
        $token = $this->adminToken();

        $this->withToken($token)->putJson('/api/admin/snow-effect', [])->assertUnprocessable()->assertJsonValidationErrors('enabled');
        $this->withToken($token)->putJson('/api/admin/snow-effect', ['enabled' => 'lots'])->assertUnprocessable()->assertJsonValidationErrors('enabled');
        $this->withToken($token)->putJson('/api/admin/snow-effect', ['logo_hat' => 'yes please'])->assertUnprocessable()->assertJsonValidationErrors('logo_hat');
        $this->withToken($token)->putJson('/api/admin/snow-effect', ['santa_sleigh' => 'ho ho'])->assertUnprocessable()->assertJsonValidationErrors('santa_sleigh');

        $this->getJson('/api/snow-effect')
            ->assertJsonPath('data.enabled', false)
            ->assertJsonPath('data.logo_hat', false);
    }
}
