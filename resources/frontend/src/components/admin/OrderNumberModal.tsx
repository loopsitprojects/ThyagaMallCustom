'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { api } from '@/services/api';
import { OrderNumberSettings } from '@/types';
import Spinner from '@/components/common/Spinner';

interface OrderNumberModalProps {
  onClose: () => void;
  onSaved: (message: string) => void;
}

const inputClass = 'w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-hidden focus:border-[#36135d] bg-white';

/** Sets the prefix and counter that new orders are numbered with. */
export default function OrderNumberModal({ onClose, onSaved }: OrderNumberModalProps) {
  const [saved, setSaved] = useState<OrderNumberSettings | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [prefix, setPrefix] = useState('');
  const [digits, setDigits] = useState('1');
  const [nextNumber, setNextNumber] = useState('1');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api.getAdminOrderNumbers(localStorage.getItem('thyaga_admin_token') || '')
      .then((res) => {
        if (cancelled) return;
        setSaved(res.data);
        setEnabled(res.data.enabled);
        setPrefix(res.data.prefix);
        setDigits(String(res.data.digits));
        setNextNumber(String(res.data.next_number));
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Could not load the settings');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!saved) return;
    setIsSaving(true);
    setError(null);
    try {
      const next = Number(nextNumber);
      const res = await api.updateAdminOrderNumbers(localStorage.getItem('thyaga_admin_token') || '', {
        enabled,
        prefix: prefix.trim(),
        digits: Number(digits),
        ...(next !== saved.next_number ? { next_number: next } : {}),
      });
      onSaved(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the settings');
      setIsSaving(false);
    }
  };

  const example = (offset: number) =>
    `${prefix.trim().toUpperCase()}${String((Number(nextNumber) || 1) + offset).padStart(Number(digits) || 1, '0')}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <form onSubmit={save} role="dialog" aria-modal="true" aria-labelledby="order-number-title" className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs">
        <div className="flex items-center justify-between">
          <h2 id="order-number-title" className="text-base font-black text-gray-900">Order numbers</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="text-gray-400 hover:text-gray-600 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && <div role="alert" className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl font-semibold">{error}</div>}

        {!saved ? (
          !error && (
            <div className="py-10 flex items-center justify-center gap-2 text-gray-400">
              <Spinner className="w-4 h-4" /> Loading...
            </div>
          )
        ) : (
          <>
            <label className="flex items-center gap-2 font-bold text-gray-800 cursor-pointer">
              <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="w-4 h-4 accent-[#36135d]" />
              Number new orders in sequence
            </label>

            <fieldset disabled={!enabled} className="space-y-3 disabled:opacity-50">
              <div>
                <label htmlFor="order-next-number" className="block font-semibold text-gray-700 mb-1">Next order number</label>
                <input id="order-next-number" type="number" required min="1" max="999999999" step="1" value={nextNumber} onChange={(e) => setNextNumber(e.target.value)} className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="order-prefix" className="block font-semibold text-gray-700 mb-1">Prefix (optional)</label>
                  <input id="order-prefix" type="text" maxLength={15} pattern="[A-Za-z0-9\-]*" title="Letters, numbers and dashes" placeholder="THY-" value={prefix} onChange={(e) => setPrefix(e.target.value)} className={`${inputClass} uppercase placeholder:normal-case`} />
                </div>
                <div>
                  <label htmlFor="order-digits" className="block font-semibold text-gray-700 mb-1">Minimum digits</label>
                  <input id="order-digits" type="number" required min="1" max="10" step="1" value={digits} onChange={(e) => setDigits(e.target.value)} className={inputClass} />
                </div>
              </div>
            </fieldset>

            <p className="bg-purple-50 border border-purple-100 rounded-xl p-3 text-gray-700">
              {enabled ? (
                <>New orders will be <strong className="font-mono">{example(0)}</strong>, <strong className="font-mono">{example(1)}</strong>, <strong className="font-mono">{example(2)}</strong>…</>
              ) : (
                'Off: new orders get a random number such as THY-20261203-AB12CD34EF.'
              )}
              <span className="block mt-1 text-gray-500">Existing orders keep their numbers.</span>
            </p>

            <div className="flex justify-end gap-2">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-600 cursor-pointer">Cancel</button>
              <button type="submit" disabled={isSaving} className="px-4 py-2 rounded-lg bg-[#36135d] hover:bg-[#4d1c83] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50">
                {isSaving && <Spinner className="w-3.5 h-3.5" />} Save
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
