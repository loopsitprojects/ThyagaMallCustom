<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Admin;
use App\Support\AdminPermissions;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AdminStaffController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Admin::latest();

        if ($role = $request->query('role')) {
            $query->where('role', $role);
        }

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        $admins = $query->paginate(15);

        $stats = [
            'total_admins' => Admin::count(),
            'super_admins' => Admin::where('role', 'super_admin')->count(),
            'managers' => Admin::where('role', 'manager')->count(),
            'editors' => Admin::where('role', 'editor')->count(),
            'active_admins' => Admin::where('status', 'active')->count(),
        ];

        return response()->json([
            'success' => true,
            'data' => $admins->items(),
            'stats' => $stats,
            'pagination' => [
                'current_page' => $admins->currentPage(),
                'last_page' => $admins->lastPage(),
                'per_page' => $admins->perPage(),
                'total' => $admins->total(),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:admins,email',
            'phone' => 'nullable|string|max:30',
            'role' => 'required|in:super_admin,manager,editor',
            'permissions' => 'nullable|array',
            'permissions.*' => ['string', Rule::in(AdminPermissions::allKeys())],
            'status' => 'nullable|in:active,suspended,inactive',
            'password' => 'required|string|min:10',
        ]);

        $hashedPassword = Hash::make($validated['password']);
        $customPermissions = ($validated['role'] !== 'super_admin' && array_key_exists('permissions', $validated) && is_array($validated['permissions']))
            ? AdminPermissions::sanitize($validated['permissions'])
            : null;

        if ($denied = $this->escalationError($request->user(), $validated['role'], $customPermissions)) {
            return $denied;
        }

        $admin = Admin::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'role' => $validated['role'],
            'permissions' => $customPermissions,
            'status' => $validated['status'] ?? 'active',
            'password' => $hashedPassword,
            'avatar' => 'https://ui-avatars.com/api/?name='.urlencode($validated['name']).'&background=36135d&color=fff',
        ]);

        ActivityLog::record(
            'CREATE_ADMIN',
            "Created administrator '{$admin->name}' ({$admin->email}) with role ".strtoupper($admin->role),
            'Admin',
            $admin->id,
            $request->user(),
            $request
        );

        return response()->json([
            'success' => true,
            'message' => 'Administrator created successfully',
            'data' => $admin,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $admin = Admin::findOrFail($id);

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => ['sometimes', 'required', 'email', Rule::unique('admins')->ignore($admin->id)],
            'phone' => 'nullable|string|max:30',
            'role' => 'sometimes|required|in:super_admin,manager,editor',
            'permissions' => 'nullable|array',
            'permissions.*' => ['string', Rule::in(AdminPermissions::allKeys())],
            'status' => 'sometimes|required|in:active,suspended,inactive',
            'password' => 'nullable|string|min:10',
        ]);

        // Prevent locking yourself out (or self-promotion) by editing your own role/status.
        if ($admin->is($request->user())
            && ((isset($validated['role']) && $validated['role'] !== $admin->role)
                || (isset($validated['status']) && $validated['status'] !== $admin->status))) {
            return response()->json([
                'success' => false,
                'message' => 'You cannot change your own role or status.',
            ], 422);
        }

        $nextRole = $validated['role'] ?? $admin->role;
        $nextPermissions = $admin->permissions;

        if ($nextRole === 'super_admin') {
            $nextPermissions = null;
        } elseif (array_key_exists('permissions', $validated)) {
            $nextPermissions = is_array($validated['permissions'])
                ? AdminPermissions::sanitize($validated['permissions'])
                : null;
        } elseif ($nextRole !== $admin->role) {
            // Switching roles without specifying custom permissions resets to the new role's defaults.
            $nextPermissions = null;
        }

        if ($denied = $this->escalationError($request->user(), $nextRole, $nextPermissions, $admin)) {
            return $denied;
        }

        $updateData = [
            'name' => $validated['name'] ?? $admin->name,
            'email' => $validated['email'] ?? $admin->email,
            'phone' => array_key_exists('phone', $validated) ? $validated['phone'] : $admin->phone,
            'role' => $nextRole,
            'permissions' => $nextPermissions,
            'status' => $validated['status'] ?? $admin->status,
        ];

        if (! empty($validated['password'])) {
            $updateData['password'] = Hash::make($validated['password']);
        }

        $admin->update($updateData);

        // Sign out existing sessions when access is revoked or the password changes.
        if ($admin->status !== 'active' || ! empty($validated['password'])) {
            $admin->tokens()->delete();
        }

        ActivityLog::record(
            'UPDATE_ADMIN',
            "Updated administrator '{$admin->name}' (Role: ".strtoupper($admin->role).', Status: '.strtoupper($admin->status).')',
            'Admin',
            $admin->id,
            $request->user(),
            $request
        );

        return response()->json([
            'success' => true,
            'message' => 'Administrator updated successfully',
            'data' => $admin->fresh(),
        ]);
    }

    public function rolePermissions(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'pages' => AdminPermissions::PAGES,
                'roles' => AdminPermissions::getRolePermissions(),
                'defaults' => AdminPermissions::DEFAULT_ROLE_PERMISSIONS,
            ],
        ]);
    }

    public function updateRolePermissions(Request $request): JsonResponse
    {
        // Role defaults apply to every manager and editor at once, so only a super admin may change them.
        if ($request->user()?->role !== 'super_admin') {
            return response()->json([
                'success' => false,
                'message' => 'Only a super admin can change role permissions.',
            ], 403);
        }

        $validKeys = AdminPermissions::allKeys();

        $validated = $request->validate([
            'roles' => 'required|array',
            'roles.manager' => 'sometimes|array',
            'roles.manager.*' => ['string', Rule::in($validKeys)],
            'roles.editor' => 'sometimes|array',
            'roles.editor.*' => ['string', Rule::in($validKeys)],
        ]);

        $saved = AdminPermissions::saveRolePermissions($validated['roles']);

        ActivityLog::record(
            'UPDATE_ROLE_PERMISSIONS',
            'Updated role page permissions for Manager and Editor roles',
            'RolePermissions',
            null,
            $request->user(),
            $request
        );

        return response()->json([
            'success' => true,
            'message' => 'Role permissions updated successfully',
            'data' => [
                'pages' => AdminPermissions::PAGES,
                'roles' => $saved,
                'defaults' => AdminPermissions::DEFAULT_ROLE_PERMISSIONS,
            ],
        ]);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $admin = Admin::findOrFail($id);

        if ($admin->email === 'admin@thyaga.lk') {
            return response()->json([
                'success' => false,
                'message' => 'Primary system administrator account cannot be deleted.',
            ], 403);
        }

        if ($admin->is($request->user())) {
            return response()->json([
                'success' => false,
                'message' => 'You cannot delete your own account.',
            ], 403);
        }

        if ($admin->role === 'super_admin' && $request->user()?->role !== 'super_admin') {
            return response()->json([
                'success' => false,
                'message' => 'Only a super admin can remove a super admin.',
            ], 403);
        }

        $adminName = $admin->name;
        $adminEmail = $admin->email;
        $admin->tokens()->delete();
        $admin->delete();

        ActivityLog::record(
            'DELETE_ADMIN',
            "Deleted administrator '{$adminName}' ({$adminEmail})",
            'Admin',
            $id,
            $request->user(),
            $request
        );

        return response()->json([
            'success' => true,
            'message' => "Administrator {$adminName} removed successfully",
        ]);
    }

    /**
     * Staff who manage administrators but are not super admins can't create or change super admins,
     * and can't give anyone a page they can't open themselves. Returns the refusal, or null when allowed.
     *
     * @param  list<string>|null  $permissions  Custom permissions, or null for the role's defaults.
     */
    private function escalationError(Admin $actor, string $role, ?array $permissions, ?Admin $target = null): ?JsonResponse
    {
        if ($actor->role === 'super_admin') {
            return null;
        }

        if ($role === 'super_admin' || $target?->role === 'super_admin') {
            return response()->json([
                'success' => false,
                'message' => 'Only a super admin can create, change or promote a super admin.',
            ], 403);
        }

        $granted = (new Admin)->forceFill(['role' => $role, 'permissions' => $permissions])->resolvedPermissions();
        $beyondOwn = array_values(array_diff($granted, $actor->resolvedPermissions()));

        if ($beyondOwn !== []) {
            return response()->json([
                'success' => false,
                'message' => 'You can only give permissions you have yourself. Not allowed: '.implode(', ', $beyondOwn).'.',
            ], 403);
        }

        return null;
    }
}
