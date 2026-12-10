'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useFlashSale } from '@/context/FlashSaleContext';

type NavKey = 'home' | 'shop' | 'deals' | 'new';

const LINK_BASE = 'whitespace-nowrap transition hover:text-[#e11d48]';
const LINK_UNDERLINE = 'underline decoration-2 decoration-[#e11d48] underline-offset-4';
const LINK_ACTIVE = `text-[#36135d] font-bold ${LINK_UNDERLINE}`;

/** Works out which top-nav link matches the current page. "New Arrivals" is the shop sorted by newest. */
function useActiveNav(sort: string | null): NavKey | null {
  const pathname = (usePathname() || '/').replace(/\/+$/, '') || '/';

  if (pathname === '/') {
    return 'home';
  }
  if (pathname === '/flash-deals') {
    return 'deals';
  }
  if (pathname === '/shop') {
    return sort === 'newest' ? 'new' : 'shop';
  }
  return null;
}

function NavLinks({ sort }: { sort: string | null }) {
  const { isActive } = useFlashSale();
  const active = useActiveNav(sort);
  const linkClass = (key: NavKey, extra = '') => {
    if (active !== key) {
      return `${LINK_BASE} ${extra}`;
    }
    // Today's Deals keeps its red colour; it only gains the underline.
    return `${LINK_BASE} ${extra} ${key === 'deals' ? LINK_UNDERLINE : LINK_ACTIVE}`;
  };
  const current = (key: NavKey) => (active === key ? ('page' as const) : undefined);

  return (
    <>
      <Link href="/" aria-current={current('home')} className={linkClass('home')}>
        Home
      </Link>
      <Link href="/shop" aria-current={current('shop')} className={linkClass('shop')}>
        Shop
      </Link>
      {isActive && (
        <Link href="/flash-deals" aria-current={current('deals')} className={linkClass('deals', 'font-bold text-[#e11d48]')}>
          Today&apos;s Deals
        </Link>
      )}
      <Link href="/shop?sort=newest" aria-current={current('new')} className={linkClass('new')}>
        New Arrivals
      </Link>
    </>
  );
}

function NavLinksWithQuery() {
  const searchParams = useSearchParams();
  return <NavLinks sort={searchParams.get('sort')} />;
}

export default function Navbar() {
  const { isActive } = useFlashSale();

  return (
    <nav className="bg-white border-b border-gray-200 relative z-30">
      <div className="max-w-site mx-auto px-3 sm:px-4 lg:px-6 py-1 flex items-center justify-between gap-2">
        {/* Clean Top Navigation Links (Categories live solely in the Hero category sidebar) */}
        <div className="flex items-center gap-4 sm:gap-6 text-xs font-semibold text-gray-700 overflow-x-auto no-scrollbar py-1.5">
          <Suspense fallback={<NavLinks sort={null} />}>
            <NavLinksWithQuery />
          </Suspense>
        </div>

        {/* Right Nav CTA - Track Order shortcut on mobile + Flash Deals when active */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link
            href="/track-order"
            className="lg:hidden text-[11px] font-bold text-[#36135d] bg-purple-50 hover:bg-purple-100 px-2.5 py-1.5 rounded-full whitespace-nowrap transition"
          >
            Track Order
          </Link>
          {isActive && (
            <Link
              href="/flash-deals"
              className="flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-black text-[#e11d48] hover:text-[#be123c] bg-red-50 hover:bg-red-100 px-2.5 sm:px-3 py-1.5 rounded-full whitespace-nowrap transition"
            >
              <span className="animate-pulse">⚡</span>
              <span>Flash Deals</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
