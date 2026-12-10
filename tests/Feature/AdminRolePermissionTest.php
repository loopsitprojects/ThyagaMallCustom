<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Support\AdminPermissions;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AdminRolePermissionTest extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(string $role = 'super_admin', ?array $permissions = null, string $email = ''): Admin
    {
        return Admin::create([
            'name' => ucfirst($role).' User',
            'email' => $email ?: $role.'-'.uniqid().'@thyaga.lk',
            'password' => Hash::make('admin-pass-123'),
            'role' => $role,
            'permissions' => $permissions,
            'status' => 'active',
        ]);
    }

    public function test_login_and_me_include_effective_permissions(): void
    {
        $manager = $this->createAdmin('manager');

        $login = $this->postJson('/api/admin/login', [
            'email' => $manager->email,
            'password' => 'admin-pass-123',
        ])->assertOk();

        $permissions = $login->json('admin.permissions');
        $this->assertContains('orders', $permissions);
        $this->assertContains('reports', $permissions);
        $this->assertNotContains('admins', $permissions);

        $token = $login->json('token');
        $this->withToken($token)
            ->getJson('/api/admin/me')
            ->assertOk()
            ->assertJsonPath('admin.permissions', $permissions);
    }

    public function test_role_defaults_restrict_routes_to_permitted_pages_only(): void
    {
        $editor = $this->createAdmin('editor');
        $editorToken = $editor->createToken('admin-token', ['admin'])->plainTextToken;

        $this->withToken($editorToken)->getJson('/api/admin/stats')->assertOk();
        $this->withToken($editorToken)->getJson('/api/admin/products')->assertOk();
        $this->withToken($editorToken)->getJson('/api/admin/orders')->assertForbidden();
        $this->withToken($editorToken)->getJson('/api/admin/reports/summary')->assertForbidden();
        $this->withToken($editorToken)->getJson('/api/admin/admins')->assertForbidden();
        $this->withToken($editorToken)->getJson('/api/admin/activity-logs')->assertForbidden();

        $this->app['auth']->forgetGuards();

        $manager = $this->createAdmin('manager');
        $managerToken = $manager->createToken('admin-token', ['admin'])->plainTextToken;

        $this->withToken($managerToken)->getJson('/api/admin/orders')->assertOk();
        $this->withToken($managerToken)->getJson('/api/admin/reports/summary')->assertOk();
        $this->withToken($managerToken)->getJson('/api/admin/admins')->assertForbidden();
        $this->withToken($managerToken)->getJson('/api/admin/email-settings')->assertForbidden();
    }

    public function test_super_admin_can_update_role_permissions_and_changes_take_effect_immediately(): void
    {
        $superAdmin = $this->createAdmin('super_admin');
        $superToken = $superAdmin->createToken('admin-token', ['admin'])->plainTextToken;

        $editor = $this->createAdmin('editor');

        // Grant 'orders' and 'reports' to 'editor', revoke 'reports' from 'manager'
        $response = $this->withToken($superToken)->putJson('/api/admin/role-permissions', [
            'roles' => [
                'editor' => ['dashboard', 'orders', 'reports'],
                'manager' => ['dashboard', 'orders'],
            ],
        ]);

        $response->assertOk()
            ->assertJsonPath('data.roles.editor', ['dashboard', 'orders', 'reports'])
            ->assertJsonPath('data.roles.manager', ['dashboard', 'orders'])
            ->assertJsonPath('data.roles.super_admin', AdminPermissions::allKeys());

        $this->app['auth']->forgetGuards();

        $editorToken = $editor->createToken('admin-token', ['admin'])->plainTextToken;
        $this->withToken($editorToken)->getJson('/api/admin/orders')->assertOk();
        $this->withToken($editorToken)->getJson('/api/admin/reports/summary')->assertOk();
        $this->withToken($editorToken)->getJson('/api/admin/reviews')->assertForbidden();
    }

    public function test_super_admin_can_assign_custom_permissions_per_staff_user(): void
    {
        $superAdmin = $this->createAdmin('super_admin');
        $superToken = $superAdmin->createToken('admin-token', ['admin'])->plainTextToken;

        $created = $this->withToken($superToken)->postJson('/api/admin/admins', [
            'name' => 'Reports Operator',
            'email' => 'reports-only@thyaga.lk',
            'role' => 'manager',
            'permissions' => ['reports', 'orders'],
            'password' => 'StrongPass123!',
        ])->assertCreated();

        $created->assertJsonPath('data.has_custom_permissions', true)
            ->assertJsonPath('data.effective_permissions', ['reports', 'orders']);

        $staff = Admin::where('email', 'reports-only@thyaga.lk')->sole();

        $this->app['auth']->forgetGuards();
        $staffToken = $staff->createToken('admin-token', ['admin'])->plainTextToken;

        $this->withToken($staffToken)->getJson('/api/admin/reports/summary')->assertOk();
        $this->withToken($staffToken)->getJson('/api/admin/orders')->assertOk();
        $this->withToken($staffToken)->getJson('/api/admin/stats')->assertForbidden();
        $this->withToken($staffToken)->getJson('/api/admin/products')->assertForbidden();

        // Reset back to role defaults by passing permissions = null
        $this->app['auth']->forgetGuards();
        $this->withToken($superToken)->putJson("/api/admin/admins/{$staff->id}", [
            'permissions' => null,
        ])->assertOk()
            ->assertJsonPath('data.has_custom_permissions', false);

        $this->app['auth']->forgetGuards();
        $this->withToken($staffToken)->getJson('/api/admin/stats')->assertOk();
    }

    public function test_staff_manager_who_is_not_super_admin_cannot_create_or_change_super_admins(): void
    {
        $manager = $this->createAdmin('manager', ['dashboard', 'orders', 'admins']);
        $superAdmin = $this->createAdmin('super_admin');
        $token = $manager->createToken('admin-token', ['admin'])->plainTextToken;

        $this->withToken($token)->postJson('/api/admin/admins', [
            'name' => 'New Boss', 'email' => 'boss@thyaga.lk', 'role' => 'super_admin', 'password' => 'long-password-1',
        ])->assertForbidden();
        $this->assertDatabaseMissing('admins', ['email' => 'boss@thyaga.lk']);

        $this->withToken($token)->putJson("/api/admin/admins/{$superAdmin->id}", ['password' => 'taken-over-123'])
            ->assertForbidden();
        $this->withToken($token)->deleteJson("/api/admin/admins/{$superAdmin->id}")->assertForbidden();
        $this->withToken($token)->putJson('/api/admin/role-permissions', ['roles' => ['manager' => ['dashboard']]])
            ->assertForbidden();

        $this->assertTrue(Hash::check('admin-pass-123', $superAdmin->fresh()->password));
    }

    public function test_staff_manager_can_only_grant_pages_they_have_themselves(): void
    {
        $manager = $this->createAdmin('manager', ['dashboard', 'orders', 'admins']);
        $token = $manager->createToken('admin-token', ['admin'])->plainTextToken;

        $this->withToken($token)->postJson('/api/admin/admins', [
            'name' => 'Helper', 'email' => 'helper@thyaga.lk', 'role' => 'editor',
            'permissions' => ['dashboard', 'email-settings'], 'password' => 'long-password-1',
        ])->assertForbidden()->assertJsonPath('message', fn (string $message) => str_contains($message, 'email-settings'));

        // Role defaults count too: a default manager can open pages this manager can't.
        $this->withToken($token)->postJson('/api/admin/admins', [
            'name' => 'Helper', 'email' => 'helper@thyaga.lk', 'role' => 'manager', 'password' => 'long-password-1',
        ])->assertForbidden();

        $this->withToken($token)->postJson('/api/admin/admins', [
            'name' => 'Helper', 'email' => 'helper@thyaga.lk', 'role' => 'editor',
            'permissions' => ['dashboard', 'orders'], 'password' => 'long-password-1',
        ])->assertCreated();
    }

    public function test_super_admin_can_still_create_super_admins(): void
    {
        $token = $this->createAdmin('super_admin')->createToken('admin-token', ['admin'])->plainTextToken;

        $this->withToken($token)->postJson('/api/admin/admins', [
            'name' => 'Second Boss', 'email' => 'boss2@thyaga.lk', 'role' => 'super_admin', 'password' => 'long-password-1',
        ])->assertCreated();
    }
}
