'use client';

import React from 'react';
import { openCookieSettings, useCookieConsent } from '@/hooks/useCookieConsent';

/** Privacy Policy button that reopens the cookie notice and says what the visitor chose. */
export default function CookieSettingsButton() {
  const consent = useCookieConsent();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={openCookieSettings}
        className="px-4 py-2 rounded-xl border border-[#36135d] text-[#36135d] text-xs font-bold hover:bg-purple-50 transition cursor-pointer"
      >
        Change cookie settings
      </button>
      {consent === 'accepted' && <span className="text-[11px] text-gray-500">You have accepted analytics cookies.</span>}
      {consent === 'declined' && <span className="text-[11px] text-gray-500">You have chosen essential cookies only.</span>}
    </div>
  );
}
