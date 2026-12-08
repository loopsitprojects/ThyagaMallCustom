'use client';

import React from 'react';
import Link from 'next/link';
import { useFlashSale } from '@/context/FlashSaleContext';

export default function Navbar() {
  const { isActive } = useFlashSale();

  return (
    <nav className="bg-white border-b border-gray-200 relative z-30">
      <div className="max-w-site mx-auto px-3 sm:px-4 lg:px-6 py-2 flex items-center justify-between gap-2">
        {/* Clean Top Navigation Links (Categories live solely in the Hero category sidebar) */}
        <div className="flex items-center gap-4 sm:gap-6 text-xs font-semibold text-gray-700 overflow-x-auto no-scrollbar">
          <Link href="/" className="text-[#36135d] font-bold hover:text-[#e11d48] whitespace-nowrap transition">
            Home
          </Link>
          <Link href="/shop" className="hover:text-[#e11d48] whitespace-nowrap transition">
            Shop
          </Link>
          {isActive && (
            <Link href="/flash-deals" className="hover:text-[#e11d48] whitespace-nowrap transition font-bold text-[#e11d48]">
              Today&apos;s Deals
            </Link>
          )}
          <Link href="/shop?sort=newest" className="hover:text-[#e11d48] whitespace-nowrap transition">
            New Arrivals
          </Link>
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
