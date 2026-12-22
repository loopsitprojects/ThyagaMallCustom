'use client';

import React, { useEffect, useState } from 'react';
import { Snowflake, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '@/services/api';
import { SnowEffect } from '@/types';
import Spinner from '@/components/common/Spinner';
import ChristmasHat from '@/components/common/ChristmasHat';
import { SleighArt } from '@/components/common/SantaSleigh';
import { getAssetUrl } from '@/utils/assets';

type EffectKey = keyof SnowEffect;

export default function AdminChristmasEffectsPage() {
  const [effects, setEffects] = useState<SnowEffect | null>(null);
  const [savingKey, setSavingKey] = useState<EffectKey | null>(null);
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
        if (!cancelled && res.success) setEffects(res.data);
      })
      .catch((err) => {
        if (!cancelled) notify('error', err instanceof Error ? err.message : 'Failed to load the Christmas effects');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!effects) {
    return (
      <div className="py-24 flex items-center justify-center text-gray-400 text-xs gap-2">
        {feedback?.type === 'error' ? (
          <span className="text-red-600">{feedback.message}</span>
        ) : (
          <>
            <Spinner className="w-4 h-4" /> Loading Christmas effects...
          </>
        )}
      </div>
    );
  }

  const toggle = async (key: EffectKey) => {
    setSavingKey(key);
    try {
      const res = await api.updateAdminSnowEffect(token(), { ...effects, [key]: !effects[key] });
      setEffects(res.data);
      notify('success', res.message);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not save the Christmas effects');
    } finally {
      setSavingKey(null);
    }
  };

  const switchButton = (key: EffectKey, onLabel: string) => {
    const on = effects[key];
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        disabled={savingKey !== null}
        onClick={() => toggle(key)}
        className={`shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-xs font-bold transition cursor-pointer disabled:cursor-wait ${
          on ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-gray-300 bg-white text-gray-700'
        }`}
      >
        <span className={`relative w-10 h-6 rounded-full transition ${on ? 'bg-emerald-500' : 'bg-gray-300'}`}>
          <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${on ? 'left-5' : 'left-1'}`} />
        </span>
        {savingKey === key ? 'Saving...' : on ? onLabel : 'Off — turn on'}
      </button>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-sky-100 text-sky-800 font-extrabold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-wider">
            <Snowflake className="w-3 h-3" />
            <span>Seasonal</span>
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900">Christmas Effects</h1>
        <p className="text-xs text-gray-500">Festive touches for the storefront. Shoppers see changes on their next page load.</p>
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

      <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 text-xs text-gray-600">
          <h2 className="text-sm font-black text-gray-900 flex items-center gap-2">
            <Snowflake className="w-4 h-4 text-sky-500" /> Falling snow
          </h2>
          <p>Gentle snow across every storefront page. It never blocks clicks and stays below the cart and pop-ups.</p>
          <p className="text-[11px] text-gray-400">Phones get fewer flakes, it pauses in background tabs, and visitors who reduce motion see still flakes.</p>
        </div>
        {switchButton('enabled', 'Snowing on the storefront')}
      </section>

      <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="relative shrink-0 pt-3 pl-2">
            {effects.logo_hat && (
              <ChristmasHat className="absolute pointer-events-none z-10 w-[30%] left-[-1%] top-[-2%] -rotate-[18deg] drop-shadow-sm" />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getAssetUrl('/logo.png')} alt="Logo preview" className="h-12 w-auto" />
          </div>
          <div className="space-y-1.5 text-xs text-gray-600">
            <h2 className="text-sm font-black text-gray-900">Santa hat on the logo</h2>
            <p>Puts a Santa hat on the gift box in the storefront header logo. The preview shows how it looks.</p>
          </div>
        </div>
        {switchButton('logo_hat', 'Hat on the logo')}
      </section>

      <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="shrink-0 w-36 rounded-xl bg-linear-to-b from-sky-900 to-indigo-950 px-2 py-3">
            <SleighArt />
          </div>
          <div className="space-y-1.5 text-xs text-gray-600">
            <h2 className="text-sm font-black text-gray-900">Santa&apos;s sleigh</h2>
            <p>Santa waves from his sleigh of presents as his reindeer pull it across the top of the page, about every half a minute.</p>
            <p className="text-[11px] text-gray-400">It never blocks clicks, waits while the tab is in the background, and visitors who reduce motion don&apos;t see it.</p>
          </div>
        </div>
        {switchButton('santa_sleigh', 'Santa is flying')}
      </section>

      <p className="text-[11px] text-gray-400">The admin portal never shows these effects.</p>
    </div>
  );
}
