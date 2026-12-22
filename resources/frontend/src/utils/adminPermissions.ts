import { Admin, AdminPermissionKey } from '@/types';

export const ADMIN_ROUTE_PERMISSIONS: Array<{ path: string; permission: AdminPermissionKey }> = [
  { path: '/thyaga-portal-admin/dashboard', permission: 'dashboard' },
  { path: '/thyaga-portal-admin/products', permission: 'products' },
  { path: '/thyaga-portal-admin/categories', permission: 'categories' },
  { path: '/thyaga-portal-admin/brands', permission: 'brands' },
  { path: '/thyaga-portal-admin/merchants', permission: 'merchants' },
  { path: '/thyaga-portal-admin/flash-sales', permission: 'flash-sales' },
  { path: '/thyaga-portal-admin/hero-slides', permission: 'hero-slides' },
  { path: '/thyaga-portal-admin/home-sections', permission: 'home-sections' },
  { path: '/thyaga-portal-admin/onboarding-ad', permission: 'onboarding-ad' },
  { path: '/thyaga-portal-admin/snow-effect', permission: 'snow-effect' },
  { path: '/thyaga-portal-admin/orders', permission: 'orders' },
  { path: '/thyaga-portal-admin/card-payments', permission: 'payments' },
  { path: '/thyaga-portal-admin/store-pickup', permission: 'store-pickup' },
  { path: '/thyaga-portal-admin/reviews', permission: 'reviews' },
  { path: '/thyaga-portal-admin/restock-alerts', permission: 'restock-alerts' },
  { path: '/thyaga-portal-admin/users', permission: 'users' },
  { path: '/thyaga-portal-admin/subscribers', permission: 'subscribers' },
  { path: '/thyaga-portal-admin/reports', permission: 'reports' },
  { path: '/thyaga-portal-admin/search-insights', permission: 'search-insights' },
  { path: '/thyaga-portal-admin/maintenance', permission: 'maintenance' },
  { path: '/thyaga-portal-admin/admins', permission: 'admins' },
  { path: '/thyaga-portal-admin/email-settings', permission: 'email-settings' },
  { path: '/thyaga-portal-admin/activity-logs', permission: 'activity-logs' },
];

const FALLBACK_ROLE_DEFAULTS: Record<Admin['role'], AdminPermissionKey[]> = {
  super_admin: ADMIN_ROUTE_PERMISSIONS.map((r) => r.permission),
  manager: [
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
  editor: [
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
};

export function resolveAdminPermissions(admin: Admin | null): AdminPermissionKey[] {
  if (!admin) return [];
  if (admin.role === 'super_admin') {
    return FALLBACK_ROLE_DEFAULTS.super_admin;
  }
  if (Array.isArray(admin.effective_permissions)) {
    return admin.effective_permissions;
  }
  if (Array.isArray(admin.permissions)) {
    return admin.permissions;
  }
  return FALLBACK_ROLE_DEFAULTS[admin.role] || [];
}

export function hasAdminPermission(admin: Admin | null, permission?: AdminPermissionKey | null): boolean {
  if (!permission) return true;
  if (!admin) return false;
  if (admin.role === 'super_admin') return true;
  return resolveAdminPermissions(admin).includes(permission);
}

export function getRequiredPermissionForPath(pathname: string | null): AdminPermissionKey | null {
  if (!pathname) return null;
  const normalized = pathname.replace(/\/+$/, '');
  const matched = ADMIN_ROUTE_PERMISSIONS.find(
    (entry) => normalized === entry.path || normalized.startsWith(`${entry.path}/`)
  );
  return matched ? matched.permission : null;
}

export function getFirstAllowedAdminPath(admin: Admin | null): string | null {
  if (!admin) return null;
  for (const route of ADMIN_ROUTE_PERMISSIONS) {
    if (hasAdminPermission(admin, route.permission)) {
      return route.path;
    }
  }
  return null;
}
