<?php

namespace App\Models;

use App\Support\AdminPermissions;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Admin extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'password',
        'role',
        'permissions',
        'status',
        'avatar',
        'last_login_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = [
        'effective_permissions',
        'has_custom_permissions',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'permissions' => 'array',
            'last_login_at' => 'datetime',
        ];
    }

    /**
     * @return list<string>
     */
    public function resolvedPermissions(): array
    {
        return AdminPermissions::forAdmin($this);
    }

    /**
     * @return list<string>
     */
    public function getEffectivePermissionsAttribute(): array
    {
        return $this->resolvedPermissions();
    }

    public function getHasCustomPermissionsAttribute(): bool
    {
        return $this->role !== 'super_admin' && is_array($this->permissions);
    }

    public function hasPermission(string $permission): bool
    {
        return in_array($permission, $this->resolvedPermissions(), true);
    }

    /**
     * @param  array<int, string>  $permissions
     */
    public function hasAnyPermission(array $permissions): bool
    {
        $resolved = $this->resolvedPermissions();

        foreach ($permissions as $permission) {
            if (in_array($permission, $resolved, true)) {
                return true;
            }
        }

        return false;
    }
}
