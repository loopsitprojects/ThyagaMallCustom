'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Admin } from '@/types';
import { getFirstAllowedAdminPath } from '@/utils/adminPermissions';

export default function ThyagaAdminPortalIndex() {
  const router = useRouter();

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('thyaga_admin_token') : null;
    if (token) {
      let target = '/thyaga-portal-admin/dashboard';
      try {
        const stored = localStorage.getItem('thyaga_admin_user');
        if (stored) {
          target = getFirstAllowedAdminPath(JSON.parse(stored) as Admin) || target;
        }
      } catch {
        // ignore
      }
      router.replace(target);
    } else {
      router.replace('/thyaga-portal-admin/login');
    }
  }, [router]);

  return null;
}
