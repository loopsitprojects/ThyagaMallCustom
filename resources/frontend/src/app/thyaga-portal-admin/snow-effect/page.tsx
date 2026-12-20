'use client';

import React, { useEffect, useState } from 'react';
import { Snowflake, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '@/services/api';
import Spinner from '@/components/common/Spinner';

export default function AdminSnowEffectPage() {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const token = () => localStorage.getItem('thyaga_admin_token') || '';

  const notify = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 4500);
  };

  useEffect(() => {
    let cancelled = false;
    api.getAdminSnowEffect(token())
      .then((res) => {
        if (!cancelled && res.success) setEnabled(res.data.enabled);
      })
      .catch((err) => {
        if (!cancelled) notify('error', err instanceof Error ? err.message : 'Failed to load the snow effect setting');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (enabled === null) {
    return (
      <div className="py-24 flex items-center justify-center text-gray-400 text-xs gap-2">
        {feedback?.type === 'error' ? (
          <span className="text-red-600">{feedback.message}</span>
        ) : (
          <>
            <Spinner className="w-4 h-4" /> Loading snow effect...
          </>
        )}
      </div>
    );
  }

  const toggle = async () => {
    setIsSaving(true);
    try {
      const res = await api.updateAdminSnowEffect(token(), { enabled: !enabled });
      setEnabled(res.data.enabled);
      notify('success', res.message);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not save the snow effect setting');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-sky-100 text-sky-800 font-extrabold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Snowflake className="w-3 h-3" />
              <span>Seasonal</span>
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'}`}>
              {enabled ? 'ON' : 'OFF'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Snow Effect</h1>
          <p className="text-xs text-gray-500">Gentle falling snow across every storefront page for the Christmas season</p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          disabled={isSaving}
          onClick={toggle}
          className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-xs font-bold transition cursor-pointer disabled:cursor-wait ${
            enabled ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-gray-300 bg-white text-gray-700'
          }`}
        >
          <span className={`relative w-10 h-6 rounded-full transition ${enabled ? 'bg-emerald-500' : 'bg-gray-300'}`}>
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${enabled ? 'left-5' : 'left-1'}`} />
          </span>
          {isSaving ? 'Saving...' : enabled ? 'Snowing on the storefront' : 'Off — turn on'}
        </button>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2.5 ${
            feedback.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />}
          <span>{feedback.message}</span>
        </div>
      )}

      <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs space-y-2 text-xs text-gray-600">
        <h2 className="text-sm font-black text-gray-900">How it works</h2>
        <ul className="list-disc pl-4 space-y-1">
          <li>Shoppers see the snow on their next page load after you switch it on or off.</li>
          <li>Snow floats over the page but never blocks clicks, and it stays below the cart and pop-ups.</li>
          <li>Phones get fewer flakes than large screens, and the animation pauses when the tab is in the background.</li>
          <li>Visitors whose device is set to reduce motion see still snowflakes instead of moving ones.</li>
          <li>The admin portal never shows snow.</li>
        </ul>
      </section>
    </div>
  );
}
