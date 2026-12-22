'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Target } from 'lucide-react';
import { api } from '@/services/api';
import { getAssetUrl } from '@/utils/assets';
import type { Brand } from '@/types';

/**
 * Wordmark styles for brands without an uploaded logo, keyed by brand slug.
 * Brands not listed here fall back to DEFAULT_WORDMARK.
 */
const WORDMARKS: Record<string, { label?: string; fontClass: string }> = {
  samsung: { label: 'SAMSUNG', fontClass: 'font-black tracking-widest text-blue-900 text-sm' },
  apple: { label: ' Apple', fontClass: 'font-bold text-gray-900 text-base' },
  hp: { label: 'hp', fontClass: 'font-black italic text-blue-600 text-lg tracking-tighter' },
  mi: { label: 'mi', fontClass: 'font-black bg-orange-500 text-white px-1.5 py-0.5 rounded text-xs tracking-wider' },
  lenovo: { fontClass: 'font-black text-red-600 tracking-tight text-sm' },
  nike: { label: 'NIKE', fontClass: 'font-black italic tracking-tighter text-gray-900 text-base' },
  adidas: { label: 'adidas', fontClass: 'font-bold tracking-tight text-gray-900 text-sm' },
  tefal: { fontClass: 'font-black text-red-700 tracking-wider text-sm' },
  philips: { label: 'PHILIPS', fontClass: 'font-black tracking-widest text-blue-800 text-xs' },
  lego: { label: 'LEGO', fontClass: 'font-black bg-red-600 text-yellow-300 px-2 py-0.5 rounded text-xs tracking-wider' },
  google: { fontClass: 'font-bold text-gray-800 text-base' },
  cadbury: { fontClass: 'font-black italic text-purple-800 text-base' },
  panasonic: { label: 'Panasonic', fontClass: 'font-black text-blue-700 tracking-tight text-sm' },
  sony: { label: 'SONY', fontClass: 'font-black tracking-[0.2em] text-gray-900 text-sm' },
  'black-decker': { label: 'BLACK+DECKER', fontClass: 'font-black bg-orange-400 text-black px-1.5 py-0.5 rounded text-[10px] tracking-wide' },
  abans: { label: 'ABANS', fontClass: 'font-black tracking-wider text-red-600 text-sm' },
  hisense: { label: 'Hisense', fontClass: 'font-black text-teal-600 text-sm' },
  sharp: { label: 'SHARP', fontClass: 'font-black tracking-widest text-red-600 text-sm' },
  geepas: { label: 'GEEPAS', fontClass: 'font-black tracking-wider text-red-700 text-sm' },
};

const DEFAULT_WORDMARK = 'font-black tracking-tight text-gray-800 uppercase';

/**
 * Picks a text size for a brand name with no logo, so long names fit the tile on up to two lines
 * instead of being cut off with an ellipsis.
 */
function wordmarkSizeClass(name: string): string {
  const longestWord = Math.max(...name.split(/\s+/).map((word) => word.length));

  if (name.length > 16 || longestWord > 10) {
    return 'text-[9px] sm:text-[11px]';
  }

  if (name.length > 9) {
    return 'text-[11px] sm:text-xs';
  }

  return 'text-xs sm:text-sm';
}

/** Fewer than this many brands look sparse in a marquee, so show a static row instead. */
const MIN_FOR_MARQUEE = 5;

/** Seconds each brand takes to scroll past, so the speed stays the same however many brands there are. */
const SECONDS_PER_BRAND = 4.5;

function BrandTile({ brand, hidden }: { brand: Brand; hidden?: boolean }) {
  const wordmark = WORDMARKS[brand.slug];

  return (
    <Link
      href={`/shop?brand=${encodeURIComponent(brand.slug)}`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      title={`${brand.name}${brand.products_count ? ` (${brand.products_count})` : ''}`}
      className="h-12 sm:h-14 w-28 sm:w-36 shrink-0 rounded-xl border border-gray-100 hover:border-purple-300 bg-gray-50/50 hover:bg-white flex items-center justify-center p-2 text-center transition-all duration-300 hover:shadow-lg hover:shadow-purple-200/50 hover:-translate-y-1 group"
    >
      {brand.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={getAssetUrl(brand.logo)}
          alt={brand.name}
          loading="lazy"
          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
        />
      ) : (
        <span
          className={`${wordmark?.fontClass ?? `${DEFAULT_WORDMARK} ${wordmarkSizeClass(brand.name)}`} line-clamp-2 wrap-break-word leading-tight max-w-full group-hover:scale-110 transition-transform duration-300 select-none`}
        >
          {wordmark?.label ?? brand.name}
        </span>
      )}
    </Link>
  );
}

export default function TopBrands() {
  const [brands, setBrands] = useState<Brand[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    api.getBrands({ hasProducts: true })
      .then((res) => {
        if (!cancelled) {
          const list = res.success && Array.isArray(res.data) ? res.data : [];
          setBrands(list.filter((b) => b.slug !== 'surya-proshield'));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setBrands([]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (brands !== null && brands.length === 0) {
    return null;
  }

  const useMarquee = brands !== null && brands.length >= MIN_FOR_MARQUEE;

  return (
    <section className="my-6 bg-white rounded-xl border border-gray-200 shadow-2xs p-4 sm:p-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-[#36135d]" />
          <h2 className="text-base sm:text-lg font-black text-gray-900 tracking-tight font-poppins">
            Top Brands You Love
          </h2>
        </div>

        <Link
          href="/shop"
          className="text-xs font-bold text-[#6d28d9] hover:text-[#5b21b6] flex items-center gap-1 group shrink-0"
        >
          <span className="sm:hidden">View All</span>
          <span className="hidden sm:inline">View All Brands</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {brands === null ? (
        <div className="flex gap-2.5 sm:gap-3 overflow-hidden py-1" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-12 sm:h-14 w-28 sm:w-36 shrink-0 rounded-xl bg-gray-100 animate-pulse" />
          ))}
        </div>
      ) : useMarquee ? (
        /* Infinite brand marquee — pauses on hover */
        <div className="marquee-wrap relative overflow-hidden py-1 mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div
            className="marquee-track flex w-max gap-2.5 sm:gap-3"
            style={{ '--marquee-duration': `${brands.length * SECONDS_PER_BRAND}s` } as React.CSSProperties}
          >
            {[...brands, ...brands].map((b, i) => (
              <BrandTile key={`${b.id}-${i}`} brand={b} hidden={i >= brands.length} />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2.5 sm:gap-3 py-1">
          {brands.map((b) => (
            <BrandTile key={b.id} brand={b} />
          ))}
        </div>
      )}
    </section>
  );
}
