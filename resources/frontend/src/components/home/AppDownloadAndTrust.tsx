'use client';

import React from 'react';
import {
  Truck,
  ShieldCheck,
  RefreshCw,
  CreditCard,
  Headphones,
} from 'lucide-react';

const TRUST_BADGES = [
  {
    icon: Truck,
    title: 'Islandwide Delivery',
    subtitle: 'Free over Rs. 2,999 in Colombo 1–15',
  },
  {
    icon: ShieldCheck,
    title: '100% Authentic Products',
    subtitle: 'From trusted brands',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    subtitle: 'Hassle-free within 7 days',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    subtitle: 'Visa & Mastercard',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    subtitle: "We're here to help",
  },
];

export default function AppDownloadAndTrust() {
  return (
    <section className="my-3 sm:my-6">
      {/* Mobile: clean horizontal swipeable pills (no cramped 2-col wrapping or orphaned 5th badge) */}
      <div className="flex md:hidden items-stretch gap-2.5 overflow-x-auto no-scrollbar snap-x pb-0.5">
        {TRUST_BADGES.map((badge) => {
          const Icon = badge.icon;
          return (
            <div
              key={badge.title}
              className="shrink-0 snap-start bg-white rounded-xl border border-gray-200 shadow-2xs px-3 py-2.5 flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-full bg-purple-50 text-[#6d28d9] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div className="whitespace-nowrap">
                <h4 className="text-[11px] font-black text-gray-900 leading-tight">{badge.title}</h4>
                <p className="text-[10px] text-gray-500">{badge.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop: 5 store value badges in a row */}
      <div className="hidden md:grid md:grid-cols-5 bg-white rounded-xl border border-gray-200 shadow-2xs py-4.5 px-6 gap-4">
        {TRUST_BADGES.map((badge) => {
          const Icon = badge.icon;
          return (
            <div key={badge.title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-50 text-[#6d28d9] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-gray-900 leading-tight">{badge.title}</h4>
                <p className="text-[10px] text-gray-500">{badge.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
