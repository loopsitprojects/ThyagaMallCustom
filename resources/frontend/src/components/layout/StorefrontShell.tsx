'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import TopBar from '@/components/layout/TopBar';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BottomNavBar from '@/components/layout/BottomNavBar';
import CartDrawer from '@/components/cart/CartDrawer';
import Toast from '@/components/common/Toast';
import ScrollProgress from '@/components/motion/ScrollProgress';
import OnboardingAdPopup from '@/components/common/OnboardingAd';
import SnowEffect from '@/components/common/SnowEffect';
import SantaSleigh from '@/components/common/SantaSleigh';
import MaintenancePage from '@/components/common/MaintenancePage';
import CookieNotice from '@/components/common/CookieNotice';
import CompleteProfileDialog from '@/components/account/CompleteProfileDialog';
import { useMaintenanceMode } from '@/hooks/useMaintenanceMode';

export default function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/thyaga-portal-admin');
  const maintenance = useMaintenanceMode();

  if (isAdmin) {
    return <>{children}</>;
  }

  // Admin → Maintenance Mode closes the whole store: no header, pages or cart, only the maintenance page.
  if (maintenance.enabled) {
    return <MaintenancePage message={maintenance.message} />;
  }

  return (
    <>
      {/* display:contents keeps the sticky header working; the wrappers only hide the site chrome when printing */}
      <div className="contents print:hidden">
        <ScrollProgress />
        <TopBar />
        <Header />
        <Navbar />
      </div>
      <main className="flex-1 max-w-site w-full mx-auto px-4 lg:px-6 py-4 sm:py-6 pb-20 md:pb-6 print:max-w-none print:p-0">
        {children}
      </main>
      <div className="contents print:hidden">
        <Footer />
        <BottomNavBar />
        <CartDrawer />
        <Toast />
        <OnboardingAdPopup />
        <SnowEffect />
        <SantaSleigh />
        <CookieNotice />
        <CompleteProfileDialog />
      </div>
    </>
  );
}
