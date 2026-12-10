'use client';

import React, { useEffect, useState } from 'react';
import { Send, X } from 'lucide-react';
import { api } from '@/services/api';
import { ProductWithRestockRequests } from '@/types';
import Spinner from '@/components/common/Spinner';

interface RestockEmailModalProps {
  product: ProductWithRestockRequests;
  onClose: () => void;
  /** Called after sending, even if some emails failed. */
  onSent: (sent: number, failed: number, error?: string) => void;
}

/** Shows the back-in-stock email and who gets it; nothing is sent until Send is pressed. */
export default function RestockEmailModal({ product, onClose, onSent }: RestockEmailModalProps) {
  const [preview, setPreview] = useState<{ subject: string; html: string; recipients: string[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [sentCount, setSentCount] = useState(0);

  const isAvailable = product.is_active && product.stock_quantity > 0;

  useEffect(() => {
    let cancelled = false;
    api.getAdminRestockPreview(localStorage.getItem('thyaga_admin_token') || '', product.id)
      .then((res) => {
        if (!cancelled) setPreview(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Could not load the preview');
      });
    return () => {
      cancelled = true;
    };
  }, [product.id]);

  const send = async () => {
    setIsSending(true);
    let sent = 0;
    let failed = 0;
    let afterId: number | null = 0;
    try {
      while (afterId !== null) {
        const res = await api.sendAdminRestockEmails(localStorage.getItem('thyaga_admin_token') || '', product.id, afterId);
        sent += res.data.sent;
        failed += res.data.failed;
        afterId = res.data.next_after_id;
        setSentCount(sent);
      }
      onSent(sent, failed);
    } catch (err) {
      onSent(sent, failed, err instanceof Error ? err.message : 'Sending stopped early');
    }
  };

  const count = preview?.recipients.length ?? 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="restock-email-title" className="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between gap-3 p-4 border-b border-gray-100">
          <div className="min-w-0">
            <h2 id="restock-email-title" className="text-base font-black text-gray-900">Preview restock email</h2>
            <p className="text-xs text-gray-500 truncate">{product.name}</p>
          </div>
          <button type="button" onClick={onClose} disabled={isSending} aria-label="Close" className="text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
          {error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl font-semibold">{error}</div>
          ) : !preview ? (
            <div className="py-16 flex items-center justify-center gap-2 text-gray-400">
              <Spinner className="w-4 h-4" /> Loading preview...
            </div>
          ) : (
            <>
              <div><strong>Subject:</strong> {preview.subject}</div>
              <div>
                <strong>To ({count}):</strong> each shopper gets their own email
                <div className="mt-1 max-h-20 overflow-y-auto bg-gray-50 rounded-lg p-2 text-gray-600 break-words">
                  {preview.recipients.join(', ') || 'Nobody is waiting for this product.'}
                </div>
              </div>
              {/* Sandboxed: the preview can't run scripts or follow links */}
              <iframe title="Email preview" sandbox="" srcDoc={preview.html} className="w-full h-[460px] border border-gray-200 rounded-xl bg-[#f4f2f7]" />
            </>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-end gap-2 text-xs">
          {!isAvailable && <span className="mr-auto text-amber-700 font-semibold">Restock or unhide this product before sending.</span>}
          <button type="button" onClick={onClose} disabled={isSending} className="px-4 py-2 rounded-lg border border-gray-200 font-bold text-gray-600 cursor-pointer disabled:opacity-40">
            Cancel
          </button>
          <button
            type="button"
            onClick={send}
            disabled={isSending || !isAvailable || count === 0}
            className="px-4 py-2 rounded-lg bg-[#36135d] hover:bg-[#4d1c83] text-white font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isSending ? <Spinner className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
            <span>{isSending ? `Sending ${sentCount} of ${count}...` : `Send to ${count} shopper${count === 1 ? '' : 's'}`}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
