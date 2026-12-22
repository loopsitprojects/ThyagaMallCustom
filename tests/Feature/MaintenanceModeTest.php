<?php

namespace Tests\Feature;

use App\Models\Admin;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class MaintenanceModeTest extends TestCase
{
    use RefreshDatabase;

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

    private function closeStore(string $token, ?string $message = null): void
    {
        $this->withToken($token)->putJson('/api/admin/maintenance', ['enabled' => true, 'message' => $message])->assertOk();
    }

    public function test_store_is_open_until_an_admin_switches_maintenance_on(): void
    {
        $this->getJson('/api/maintenance')
            ->assertOk()
            ->assertJsonPath('data.enabled', false)
            ->assertJsonPath('data.message', null);

        $this->getJson('/api/products')->assertOk();
    }

    public function test_maintenance_mode_refuses_every_storefront_request(): void
    {
        $this->closeStore($this->adminToken(), 'Back at 6 pm today.');

        $this->getJson('/api/maintenance')
            ->assertOk()
            ->assertJsonPath('data.enabled', true)
            ->assertJsonPath('data.message', 'Back at 6 pm today.');

        foreach ([
            ['GET', '/api/products'],
            ['GET', '/api/categories'],
            ['POST', '/api/orders'],
            ['POST', '/api/auth/login'],
            ['POST', '/api/vouchers/apply'],
        ] as [$method, $uri]) {
            $this->json($method, $uri)
                ->assertStatus(503)
                ->assertJsonPath('error_code', 'MAINTENANCE_MODE');
        }

        $this->assertDatabaseHas('activity_logs', ['action' => 'UPDATE_MAINTENANCE_MODE']);
    }

    public function test_admin_portal_health_check_and_payment_callback_stay_open_during_maintenance(): void
    {
        $token = $this->adminToken();
        $this->closeStore($token);

        $this->withToken($token)->getJson('/api/admin/maintenance')->assertOk()->assertJsonPath('data.enabled', true);
        $this->postJson('/api/admin/login', ['email' => 'nobody@thyaga.lk', 'password' => 'wrong-password'])->assertStatus(422);
        $this->getJson('/api/health')->assertOk();
        $this->assertNotSame(503, $this->postJson('/api/payment/webxpay/callback')->status());
    }

    public function test_switching_maintenance_off_reopens_the_store_and_clears_an_empty_message(): void
    {
        $token = $this->adminToken();
        $this->closeStore($token, 'Back soon');

        $this->withToken($token)->putJson('/api/admin/maintenance', ['enabled' => false, 'message' => '   '])
            ->assertOk()
            ->assertJsonPath('data.enabled', false)
            ->assertJsonPath('data.message', null);

        $this->getJson('/api/products')->assertOk();
    }

    public function test_only_admins_with_the_maintenance_permission_can_change_it(): void
    {
        $this->putJson('/api/admin/maintenance', ['enabled' => true])->assertUnauthorized();
        $this->withToken($this->adminToken('editor'))->putJson('/api/admin/maintenance', ['enabled' => true])->assertForbidden();
        $this->app['auth']->forgetGuards();
        $this->withToken($this->adminToken('manager', ['orders']))->putJson('/api/admin/maintenance', ['enabled' => true])->assertForbidden();

        $this->getJson('/api/maintenance')->assertJsonPath('data.enabled', false);

        $this->app['auth']->forgetGuards();
        $this->withToken($this->adminToken('manager'))->putJson('/api/admin/maintenance', ['enabled' => true])->assertOk();
    }

    public function test_maintenance_setting_returns_422_for_a_missing_or_invalid_value(): void
    {
        $token = $this->adminToken();

        $this->withToken($token)->putJson('/api/admin/maintenance', [])->assertUnprocessable()->assertJsonValidationErrors('enabled');
        $this->withToken($token)->putJson('/api/admin/maintenance', ['enabled' => 'soon'])->assertUnprocessable()->assertJsonValidationErrors('enabled');
        $this->withToken($token)->putJson('/api/admin/maintenance', ['enabled' => true, 'message' => str_repeat('a', 501)])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('message');

        $this->getJson('/api/maintenance')->assertJsonPath('data.enabled', false);
    }
}
