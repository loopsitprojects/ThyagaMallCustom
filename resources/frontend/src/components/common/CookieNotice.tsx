'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { COOKIE_SETTINGS_EVENT, setCookieConsent, useCookieConsent } from '@/hooks/useCookieConsent';

/** Asks first-time visitors whether Google Analytics cookies may be used; reopened from the Privacy Policy. */
export default function CookieNotice() {
  const consent = useCookieConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  if (consent === 'pending' || (consent !== null && !reopened)) {
    return null;
  }

  const choose = (choice: 'accepted' | 'declined') => {
    setCookieConsent(choice);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie notice"
      className="fixed z-50 left-3 right-3 bottom-20 md:bottom-4 md:left-4 md:right-auto md:max-w-md bg-white rounded-2xl border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-4 sm:p-5 print:hidden"
    >
      <div className="flex items-start gap-3">
        <span className="shrink-0 w-9 h-9 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center">
          <Cookie className="w-5 h-5" aria-hidden="true" />
        </span>
        <div className="space-y-1.5 text-xs text-gray-600 leading-relaxed">
          <p className="text-sm font-black text-gray-900">We value your privacy</p>
          <p>
            We keep your cart and sign-in on this device so the store works. With your permission, we also use Google Analytics cookies to
            understand how visitors use Thyaga Mall and improve it.{' '}
            <Link href="/privacy" className="text-[#36135d] font-semibold hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
        <button
          type="button"
          onClick={() => choose('declined')}
          className="px-4 py-2 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
        >
          Only essential
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="px-4 py-2 rounded-xl bg-[#36135d] text-white text-xs font-bold hover:bg-[#2a0f49] transition cursor-pointer"
        >
          Accept analytics cookies
        </button>
      </div>
    </div>
  );
}
