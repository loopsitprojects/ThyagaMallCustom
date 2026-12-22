'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Wrench, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { api } from '@/services/api';
import { MaintenanceMode } from '@/types';
import Spinner from '@/components/common/Spinner';
import { setMaintenanceMode } from '@/hooks/useMaintenanceMode';

const MESSAGE_LIMIT = 500;

export default function AdminMaintenanceModePage() {
  const [maintenance, setMaintenance] = useState<MaintenanceMode | null>(null);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const token = () => localStorage.getItem('thyaga_admin_token') || '';

  const notify = (type: 'success' | 'error', text: string) => {
    setFeedback({ type, message: text });
    setTimeout(() => setFeedback(null), 5000);
  };

  useEffect(() => {
    let cancelled = false;
    api.getAdminMaintenanceMode(token())
      .then((res) => {
        if (!cancelled && res.success) {
          setMaintenance(res.data);
          setMessage(res.data.message ?? '');
        }
      })
      .catch((err) => {
        if (!cancelled) notify('error', err instanceof Error ? err.message : 'Failed to load maintenance mode');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!maintenance) {
    return (
      <div className="py-24 flex items-center justify-center text-gray-400 text-xs gap-2">
        {feedback?.type === 'error' ? (
          <span className="text-red-600">{feedback.message}</span>
        ) : (
          <>
            <Spinner className="w-4 h-4" /> Loading maintenance mode...
          </>
        )}
      </div>
    );
  }

  const save = async (enabled: boolean) => {
    if (
      enabled &&
      !maintenance.enabled &&
      !window.confirm('Close the store for maintenance? Every shopper will see the maintenance page and no one can place orders until you turn it off.')
    ) {
      return;
    }

    setSaving(true);
    try {
      const res = await api.updateAdminMaintenanceMode(token(), { enabled, message: message.trim() || null });
      setMaintenance(res.data);
      setMessage(res.data.message ?? '');
      setMaintenanceMode(res.data);
      notify('success', res.message);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Could not save maintenance mode');
    } finally {
      setSaving(false);
    }
  };

  const on = maintenance.enabled;
  const messageChanged = message.trim() !== (maintenance.message ?? '');

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-amber-100 text-amber-800 font-extrabold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-wider">
            <Wrench className="w-3 h-3" />
            <span>Store access</span>
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900">Maintenance Mode</h1>
        <p className="text-xs text-gray-500">
          Close the whole store while you work on it. Shoppers see a maintenance page instead of the store, and no one can browse, sign in or
          place orders. The admin portal keeps working.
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
          on ? 'border-red-300 bg-red-50' : 'border-emerald-200 bg-white'
        }`}
      >
        <div className="space-y-1.5 text-xs text-gray-600">
          <h2 className="text-sm font-black text-gray-900 flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${on ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} />
            {on ? 'The store is closed for maintenance' : 'The store is open'}
          </h2>
          <p>
            {on
              ? 'Shoppers see the maintenance page. Pages already open switch to it on their next action, and it reopens by itself within a minute of turning this off.'
              : 'Turning this on closes the store for everyone straight away.'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          disabled={saving}
          onClick={() => save(!on)}
          className={`shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-xs font-bold transition cursor-pointer disabled:cursor-wait ${
            on ? 'border-red-500 bg-white text-red-700' : 'border-gray-300 bg-white text-gray-700'
          }`}
        >
          <span className={`relative w-10 h-6 rounded-full transition ${on ? 'bg-red-500' : 'bg-gray-300'}`}>
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${on ? 'left-5' : 'left-1'}`} />
          </span>
          {saving ? 'Saving...' : on ? 'On — turn off to reopen' : 'Off — turn on'}
        </button>
      </section>

      <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs space-y-3">
        <div className="space-y-1 text-xs text-gray-600">
          <label htmlFor="maintenance-message" className="text-sm font-black text-gray-900 block">
            Message for shoppers <span className="font-semibold text-gray-400">(optional)</span>
          </label>
          <p>Shown on the maintenance page, for example when you expect to be back. Leave it empty for the standard message.</p>
        </div>
        <textarea
          id="maintenance-message"
          rows={3}
          maxLength={MESSAGE_LIMIT}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="We're making some improvements to Thyaga Mall and will be back shortly. Thank you for your patience."
          className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] text-gray-400">
            {message.length}/{MESSAGE_LIMIT}
          </span>
          <button
            type="button"
            disabled={saving || !messageChanged}
            onClick={() => save(on)}
            className="px-4 py-2 rounded-xl bg-[#36135d] text-white text-xs font-bold hover:bg-[#2a0f49] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save message'}
          </button>
        </div>
      </section>

      {on && (
        <Link href="/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#36135d] hover:underline">
          <ExternalLink className="w-3.5 h-3.5" /> Open the store to see what shoppers see
        </Link>
      )}
    </div>
  );
}
