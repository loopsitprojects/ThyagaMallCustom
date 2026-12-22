'use client';

import React, { useEffect, useState } from 'react';
import { CreditCard, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '@/services/api';
import { CardPayments } from '@/types';
import Spinner from '@/components/common/Spinner';

export default function AdminCardPaymentsPage() {
  const [cardPayments, setCardPayments] = useState<CardPayments | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const token = () => localStorage.getItem('thyaga_admin_token') || '';

  const notify = (type: 'success' | 'error', text: string) => {
    setFeedback({ type, message: text });
    setTimeout(() => setFeedback(null), 5000);
  };

  useEffect(() => {
    let cancelled = false;
    api.getAdminCardPayments(token())
      .then((res) => {
        if (!cancelled && res.success) setCardPayments(res.data);
      })
      .catch((err) => {
        if (!cancelled) notify('error', err instanceof Error ? err.message : 'Failed to load card payment settings');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!cardPayments) {
    return (
      <div className="py-24 flex items-center justify-center text-gray-400 text-xs gap-2">
        {feedback?.type === 'error' ? (
          <span className="text-red-600">{feedback.message}</span>
        ) : (
          <>
            <Spinner className="w-4 h-4" /> Loading card payment settings...
          </>
        )}
      </div>
    );
  }

  const on = cardPayments.enabled;

  const save = async (enabled: boolean) => {
    if (
      enabled &&
      !window.confirm('Turn on card payments? Shoppers will be able to pay by card through WebXpay. Make sure WebXpay is set up with your live account first.')
    ) {
      return;
    }

    setSaving(true);
    try {
      const res = await api.updateAdminCardPayments(token(), { enabled });
      setCardPayments(res.data);
      notify('success', res.message);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not save card payment settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-purple-100 text-[#36135d] font-extrabold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-wider">
            <CreditCard className="w-3 h-3" />
            <span>Checkout</span>
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900">Card Payments</h1>
        <p className="text-xs text-gray-500">
          Choose whether shoppers can pay by credit or debit card (WebXpay) at checkout. Thyāga gift vouchers and Pay at Store for pickup work
          either way.
        </p>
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

      <section
        className={`rounded-2xl border-2 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          on ? 'border-emerald-200 bg-white' : 'border-amber-300 bg-amber-50'
        }`}
      >
        <div className="space-y-1.5 text-xs text-gray-600">
          <h2 className="text-sm font-black text-gray-900 flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${on ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            {on ? 'Card payments are on' : 'Card payments are off'}
          </h2>
          <p>
            {on
              ? 'Checkout offers "Credit / Debit Card (WebXpay)". Shoppers can pay any balance their voucher does not cover by card.'
              : 'Checkout does not offer card payment. Home deliveries need a Thyāga voucher that covers the full amount; pickup orders can be paid at the store.'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          disabled={saving}
          onClick={() => save(!on)}
          className={`shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-xs font-bold transition cursor-pointer disabled:cursor-wait ${
            on ? 'border-emerald-500 bg-white text-emerald-700' : 'border-gray-300 bg-white text-gray-700'
          }`}
        >
          <span className={`relative w-10 h-6 rounded-full transition ${on ? 'bg-emerald-500' : 'bg-gray-300'}`}>
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${on ? 'left-5' : 'left-1'}`} />
          </span>
          {saving ? 'Saving...' : on ? 'On — turn off' : 'Off — turn on'}
        </button>
      </section>
    </div>
  );
}
