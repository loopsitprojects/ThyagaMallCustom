'use client';

import React, { useEffect } from 'react';
import { Wrench, Phone, Mail } from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';
import { refreshMaintenanceMode } from '@/hooks/useMaintenanceMode';

const CHECK_EVERY_MS = 60_000;

const DEFAULT_MESSAGE =
  "We're making some improvements to Thyaga Mall and will be back shortly. Thank you for your patience.";

/** Shown instead of the whole storefront while Admin → Maintenance Mode is on. */
export default function MaintenancePage({ message }: { message: string | null }) {
  // Check every minute and reload once the store is open again.
  useEffect(() => {
    const timer = window.setInterval(async () => {
      const status = await refreshMaintenanceMode();
      if (!status.enabled) window.location.reload();
    }, CHECK_EVERY_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-12 bg-linear-to-b from-purple-50 via-[#f8f9fa] to-[#f8f9fa]">
      <title>Down for maintenance | Thyaga Mall</title>
      <div className="w-full max-w-lg text-center space-y-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={getAssetUrl('/logo.png')} alt="Thyaga Mall" className="h-14 w-auto mx-auto" />

        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-sm p-8 sm:p-10 space-y-4">
          <span className="mx-auto w-14 h-14 rounded-2xl bg-purple-100 text-[#36135d] flex items-center justify-center">
            <Wrench className="w-7 h-7" aria-hidden="true" />
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-poppins">We&apos;ll be back soon</h1>
          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{message || DEFAULT_MESSAGE}</p>
          <p className="text-[11px] text-gray-400">This page refreshes by itself when the store is open again.</p>
        </div>

        <div className="text-xs text-gray-600 space-y-2">
          <p className="font-bold text-gray-900">Need help with an order?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5">
            <a href="tel:+94706850414" className="inline-flex items-center gap-1.5 text-[#36135d] font-semibold hover:underline">
              <Phone className="w-3.5 h-3.5" aria-hidden="true" /> +94 70 685 0414
            </a>
            <a href="mailto:mall@thyaga.lk" className="inline-flex items-center gap-1.5 text-[#36135d] font-semibold hover:underline">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" /> mall@thyaga.lk
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
