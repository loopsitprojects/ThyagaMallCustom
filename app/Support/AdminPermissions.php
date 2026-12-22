<?php

namespace App\Support;

use App\Models\Admin;
use App\Models\SiteSetting;

class AdminPermissions
{
    public const SETTING_KEY = 'admin_role_permissions';

    /**
     * Canonical list of Admin Portal pages & permissions.
     *
     * @var list<array{key: string, label: string, group: string, description: string}>
     */
    public const PAGES = [
        ['key' => 'dashboard', 'label' => 'Dashboard', 'group' => 'Core & Operations', 'description' => 'Store analytics overview and key metrics'],
        ['key' => 'orders', 'label' => 'Orders & Waybills', 'group' => 'Core & Operations', 'description' => 'View orders, update statuses, and generate merchant waybills'],
        ['key' => 'reports', 'label' => 'Reports', 'group' => 'Core & Operations', 'description' => 'View analytics summaries and download CSV reports'],
        ['key' => 'search-insights', 'label' => 'Search Insights', 'group' => 'Core & Operations', 'description' => 'See what shoppers search for and which searches find nothing'],
        ['key' => 'payments', 'label' => 'Card Payments', 'group' => 'Core & Operations', 'description' => 'Switch card payment (WebXpay) at checkout on or off'],
        ['key' => 'store-pickup', 'label' => 'Store Pickup', 'group' => 'Core & Operations', 'description' => 'Configure store pickup address and availability'],
        ['key' => 'products', 'label' => 'Products', 'group' => 'Catalog & Merchandising', 'description' => 'Manage products, stock, bulk pricing, and CSV import/export'],
        ['key' => 'categories', 'label' => 'Categories', 'group' => 'Catalog & Merchandising', 'description' => 'Manage categories, sub-categories, and tile styling'],
        ['key' => 'brands', 'label' => 'Brands', 'group' => 'Catalog & Merchandising', 'description' => 'Manage brand partners and homepage marquee'],
        ['key' => 'merchants', 'label' => 'Merchants', 'group' => 'Catalog & Merchandising', 'description' => 'Manage merchant partners and commissions'],
        ['key' => 'flash-sales', 'label' => 'Flash Sales', 'group' => 'Catalog & Merchandising', 'description' => 'Create and manage flash deal campaigns'],
        ['key' => 'hero-slides', 'label' => 'Hero Slides', 'group' => 'Storefront Content', 'description' => 'Configure 3D hero slides and image carousels'],
        ['key' => 'home-sections', 'label' => 'Homepage Sections', 'group' => 'Storefront Content', 'description' => 'Curate Trending & Best Sellers homepage products'],
        ['key' => 'onboarding-ad', 'label' => 'Onboarding Ad', 'group' => 'Storefront Content', 'description' => 'Configure welcome popup ad banner'],
        ['key' => 'snow-effect', 'label' => 'Christmas Effects', 'group' => 'Storefront Content', 'description' => 'Switch the storefront snowfall, the Santa hat on the logo and Santa\'s sleigh on or off'],
        ['key' => 'reviews', 'label' => 'Reviews', 'group' => 'Customers & Engagement', 'description' => 'Moderate customer product reviews'],
        ['key' => 'restock-alerts', 'label' => 'Restock Alerts', 'group' => 'Customers & Engagement', 'description' => 'View customer out-of-stock notification requests'],
        ['key' => 'users', 'label' => 'Customers', 'group' => 'Customers & Engagement', 'description' => 'View and manage customer accounts'],
        ['key' => 'subscribers', 'label' => 'Subscribers', 'group' => 'Customers & Engagement', 'description' => 'Manage newsletter email subscribers'],
        ['key' => 'maintenance', 'label' => 'Maintenance Mode', 'group' => 'Administration', 'description' => 'Close the store to all shoppers for maintenance, or open it again'],
        ['key' => 'admins', 'label' => 'Administrators & Permissions', 'group' => 'Administration', 'description' => 'Manage staff accounts and role permissions'],
        ['key' => 'email-settings', 'label' => 'Email Settings', 'group' => 'Administration', 'description' => 'Configure order alert notification recipients'],
        ['key' => 'activity-logs', 'label' => 'Activity Logs', 'group' => 'Administration', 'description' => 'Audit staff logins and administrative changes'],
    ];

    /**
     * Built-in role permission defaults.
     *
     * @var array<string, list<string>>
     */
    public const DEFAULT_ROLE_PERMISSIONS = [
        'super_admin' => [
            'dashboard',
            'orders',
            'reports',
            'payments',
            'search-insights',
            'store-pickup',
            'products',
            'categories',
            'brands',
            'merchants',
            'flash-sales',
            'hero-slides',
            'home-sections',
            'onboarding-ad',
            'snow-effect',
            'reviews',
            'restock-alerts',
            'users',
            'subscribers',
            'admins',
            'email-settings',
            'activity-logs',
        ],
        'manager' => [
            'dashboard',
            'orders',
            'reports',
            'payments',
            'search-insights',
            'store-pickup',
            'products',
            'categories',
            'brands',
            'merchants',
            'flash-sales',
            'hero-slides',
            'home-sections',
            'onboarding-ad',
            'snow-effect',
            'reviews',
            'restock-alerts',
            'users',
            'subscribers',
            'maintenance',
        ],
        'editor' => [
            'dashboard',
            'search-insights',
            'store-pickup',
            'products',
            'categories',
            'brands',
            'flash-sales',
            'hero-slides',
            'home-sections',
            'onboarding-ad',
            'snow-effect',
            'reviews',
            'restock-alerts',
        ],
    ];

    /**
     * @return list<string>
     */
    public static function allKeys(): array
    {
        return array_column(self::PAGES, 'key');
    }

    /**
     * @param  array<int, mixed>  $permissions
     * @return list<string>
     */
    public static function sanitize(array $permissions): array
    {
        $valid = array_flip(self::allKeys());
        $clean = [];

        foreach ($permissions as $key) {
            if (is_string($key) && isset($valid[$key]) && ! in_array($key, $clean, true)) {
                $clean[] = $key;
            }
        }

        return $clean;
    }

    /**
     * Return the effective role permission map across super_admin, manager, and editor.
     *
     * @return array<string, list<string>>
     */
    public static function getRolePermissions(): array
    {
        $defaults = self::DEFAULT_ROLE_PERMISSIONS;
        $raw = SiteSetting::getValue(self::SETTING_KEY);

        if (! $raw) {
            return $defaults;
        }

        $decoded = json_decode($raw, true);
        if (! is_array($decoded)) {
            return $defaults;
        }

        $result = [
            'super_admin' => self::allKeys(),
        ];

        foreach (['manager', 'editor'] as $role) {
            if (isset($decoded[$role]) && is_array($decoded[$role])) {
                $result[$role] = self::sanitize($decoded[$role]);
            } else {
                $result[$role] = $defaults[$role];
            }
        }

        return $result;
    }

    /**
     * Persist updated role permissions for non-super-admin roles.
     *
     * @param  array<string, array<int, string>>  $roleMap
     * @return array<string, list<string>>
     */
    public static function saveRolePermissions(array $roleMap): array
    {
        $current = self::getRolePermissions();

        foreach (['manager', 'editor'] as $role) {
            if (array_key_exists($role, $roleMap) && is_array($roleMap[$role])) {
                $current[$role] = self::sanitize($roleMap[$role]);
            }
        }

        $current['super_admin'] = self::allKeys();

        SiteSetting::setValue(self::SETTING_KEY, json_encode([
            'manager' => $current['manager'],
            'editor' => $current['editor'],
        ]));

        return $current;
    }

    /**
     * Resolve effective permissions for an Admin instance.
     *
     * @return list<string>
     */
    public static function forAdmin(Admin $admin): array
    {
        if ($admin->role === 'super_admin') {
            return self::allKeys();
        }

        if (is_array($admin->permissions)) {
            return self::sanitize($admin->permissions);
        }

        $rolePermissions = self::getRolePermissions();

        return $rolePermissions[$admin->role] ?? [];
    }
}
