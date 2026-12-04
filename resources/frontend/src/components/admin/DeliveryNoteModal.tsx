'use client';

import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Hash,
  Loader2,
  Printer,
  StickyNote,
  Truck,
  X,
} from 'lucide-react';
import { api } from '@/services/api';
import { DeliveryNote } from '@/types';

interface DeliveryNoteModalProps {
  orderId: number;
  orderNumber: string;
  onClose: () => void;
}

/**
 * Generates and previews a printable Customer Delivery Note for a delivery order.
 */
export default function DeliveryNoteModal({ orderId, orderNumber, onClose }: DeliveryNoteModalProps) {
  const [note, setNote] = useState<DeliveryNote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Quick pre-print overrides
  const [dispatchDate, setDispatchDate] = useState('');
  const [courierName, setCourierName] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [openingTab, setOpeningTab] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const loadNote = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('thyaga_admin_token') || '';
        const res = await api.getAdminOrderDeliveryNote(token, orderId);
        if (cancelled) return;
        setNote(res.data);
        setDispatchDate(res.data.dispatch_date || '');
        setCourierName(res.data.courier_name || '');
        setTrackingNumber(res.data.tracking_number || '');
        setDeliveryNotes(res.data.recipient.notes || '');
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load delivery note.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadNote();
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  const handlePrint = () => {
    window.print();
  };

  const openPrintPage = async () => {
    if (!note || openingTab) return;
    setOpeningTab(true);
    try {
      const token = localStorage.getItem('thyaga_admin_token') || '';
      const blob = await api.getAdminDeliveryNotePrintPage(token, orderId, {
        dispatch_date: dispatchDate,
        courier_name: courierName,
        tracking_number: trackingNumber,
        delivery_notes: deliveryNotes,
      });
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not open printable delivery note.');
    } finally {
      setOpeningTab(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 delivery-note-modal-backdrop">
      <div className="bg-gray-100 rounded-2xl max-w-4xl w-full max-h-[95vh] flex flex-col shadow-2xl overflow-hidden delivery-note-modal-shell">
        {/* Top Modal Header (Hidden when printing) */}
        <div className="no-print bg-white px-5 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-gray-900 flex items-center gap-2">
                <span>Delivery Note Generator</span>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                  Order #{orderNumber}
                </span>
              </h2>
              <p className="text-[11px] text-gray-500">
                Dispatch slip &amp; proof of delivery note for customer shipment
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPrintPage}
              disabled={isLoading || !note || openingTab}
              className="bg-white border border-gray-300 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              {openingTab ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ExternalLink className="w-3.5 h-3.5" />}
              <span>Open in new tab</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              disabled={isLoading || !note}
              className="bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Delivery Note</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close delivery note modal"
              className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Pre-Print Quick Edit Toolbar */}
        {!isLoading && note && (
          <div className="no-print bg-emerald-50/70 border-b border-emerald-100 px-5 py-2.5 grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-[11px]">
            <div>
              <label className="font-bold text-gray-700 mb-0.5 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-emerald-700" />
                <span>Dispatch Date</span>
              </label>
              <input
                type="text"
                value={dispatchDate}
                onChange={(e) => setDispatchDate(e.target.value)}
                placeholder="DD/MM/YYYY"
                className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 mb-0.5 flex items-center gap-1">
                <Truck className="w-3 h-3 text-emerald-700" />
                <span>Courier / Rider</span>
              </label>
              <input
                type="text"
                value={courierName}
                onChange={(e) => setCourierName(e.target.value)}
                placeholder="e.g. PromptXP / Rider Name"
                className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 mb-0.5 flex items-center gap-1">
                <Hash className="w-3 h-3 text-emerald-700" />
                <span>Tracking #</span>
              </label>
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Optional tracking code"
                className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 mb-0.5 flex items-center gap-1">
                <StickyNote className="w-3 h-3 text-emerald-700" />
                <span>Delivery Notes</span>
              </label>
              <input
                type="text"
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
                placeholder="Special instructions"
                className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
              />
            </div>
          </div>
        )}

        {/* Modal Body / Delivery Note Preview */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/60 printable-delivery-note-content">
          {isLoading ? (
            <div className="p-16 flex flex-col items-center justify-center text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin text-[#36135d] mb-2" />
              <span className="text-xs font-semibold">Generating delivery note...</span>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center">
              {error}
            </div>
          ) : note ? (
            <div className="delivery-note-paper-sheet bg-white max-w-[780px] mx-auto p-7 sm:p-10 rounded-sm shadow-md border border-gray-300 text-black select-text">
              {/* Header */}
              <div className="flex items-center justify-between gap-4 mb-3">
                <img
                  src="/thyaga/logo.png"
                  alt="Thyaga Mall"
                  className="h-11 w-auto object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/logo.png';
                  }}
                />
                <div className="text-right">
                  <h1 className="font-serif text-lg sm:text-xl font-bold tracking-[0.28em] text-gray-900 uppercase">
                    D E L I V E R Y &nbsp; N O T E
                  </h1>
                  <div className="font-mono text-xs font-bold text-gray-900 mt-1">
                    {note.delivery_note_number}
                  </div>
                </div>
              </div>

              <div className="border-b-2 border-black mb-4"></div>

              {/* Meta Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border border-black px-3 py-2.5 mb-4 font-mono text-[11px]">
                <div>
                  <span className="block text-[9px] font-bold uppercase text-gray-500">Order Number</span>
                  <span className="font-bold uppercase">{note.order_number}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-bold uppercase text-gray-500">Order Date</span>
                  <span className="font-bold uppercase">{note.order_date}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-bold uppercase text-gray-500">Dispatch Date</span>
                  <span className="font-bold uppercase">{dispatchDate || note.dispatch_date}</span>
                </div>
                <div>
                  <span className="block text-[9px] font-bold uppercase text-gray-500">Total Items</span>
                  <span className="font-bold uppercase">{note.total_quantity} PCS</span>
                </div>
              </div>

              {/* Recipient & Dispatch Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 text-xs">
                <div className="border border-black p-3 space-y-1">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                    Deliver To (Recipient)
                  </div>
                  <div><strong>Name:</strong> {note.recipient.name}</div>
                  <div><strong>Phone:</strong> {note.recipient.phone}</div>
                  {note.recipient.email && <div><strong>Email:</strong> {note.recipient.email}</div>}
                  <div><strong>Address:</strong> {note.recipient.address}</div>
                  <div>
                    <strong>City:</strong> {note.recipient.city}
                    {note.recipient.postal_code ? ` (${note.recipient.postal_code})` : ''}
                  </div>
                </div>

                <div className="border border-black p-3 space-y-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                      Dispatch &amp; Payment Info
                    </div>
                    <div><strong>Dispatched By:</strong> {note.sender.name}</div>
                    <div><strong>Contact:</strong> {note.sender.dispatch_contact}</div>
                    <div>
                      <strong>Payment:</strong>{' '}
                      <span className="uppercase">
                        {note.totals.payment_method} ({note.totals.payment_status})
                      </span>
                    </div>
                    {courierName.trim() && (
                      <div><strong>Courier / Rider:</strong> {courierName}</div>
                    )}
                    {trackingNumber.trim() && (
                      <div><strong>Tracking #:</strong> {trackingNumber}</div>
                    )}
                  </div>

                  <div className="mt-2 px-2.5 py-1.5 border border-black bg-gray-50 font-mono text-[11px] font-bold uppercase flex items-center justify-between">
                    {note.totals.is_paid ? (
                      <>
                        <span>Payment Status</span>
                        <span>PAID IN FULL</span>
                      </>
                    ) : (
                      <>
                        <span>Collect on Delivery</span>
                        <span>Rs. {Number(note.totals.amount_to_collect).toFixed(2)}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Items Table & Totals */}
              <div className="border-2 border-black mb-5 font-mono text-xs">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-black font-bold uppercase">
                      <th className="p-2 text-center border-r border-black w-[7%]">#</th>
                      <th className="p-2 text-left border-r border-black w-[49%]">Item Description</th>
                      <th className="p-2 text-center border-r border-black w-[10%]">Qty</th>
                      <th className="p-2 text-right border-r border-black w-[17%]">Unit Price</th>
                      <th className="p-2 text-right w-[17%]">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {note.items.map((item, idx) => (
                      <tr key={item.id || idx} className="border-b border-gray-300">
                        <td className="p-2 text-center border-r border-black">{idx + 1}</td>
                        <td className="p-2 border-r border-black font-semibold">
                          <div>{item.product_name}</div>
                          {item.sku && (
                            <div className="text-[10px] text-gray-500 font-normal">
                              SKU: {item.sku}
                            </div>
                          )}
                        </td>
                        <td className="p-2 text-center border-r border-black font-bold">{item.quantity}</td>
                        <td className="p-2 text-right border-r border-black">
                          {Number(item.unit_price).toFixed(2)}
                        </td>
                        <td className="p-2 text-right font-bold">
                          {Number(item.total_price).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-black text-[11px]">
                  <div className="p-3 border-b sm:border-b-0 sm:border-r border-black flex flex-col justify-between gap-2">
                    <div>
                      <div className="font-bold uppercase mb-1">Delivery Notes / Instructions</div>
                      <div className="text-gray-700 whitespace-pre-line">
                        {deliveryNotes.trim() || 'Please verify package count and condition upon delivery.'}
                      </div>
                    </div>
                    <div className="text-[10px] text-gray-500">
                      For inquiries contact {note.sender.dispatch_contact}.
                    </div>
                  </div>

                  <div className="p-3 space-y-1 font-bold uppercase">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>Rs. {Number(note.totals.subtotal).toFixed(2)}</span>
                    </div>
                    {Number(note.totals.discount) > 0 && (
                      <div className="flex justify-between">
                        <span>
                          Discount{note.totals.voucher_code ? ` (${note.totals.voucher_code})` : ''}
                        </span>
                        <span>- Rs. {Number(note.totals.discount).toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Delivery Charge</span>
                      <span>
                        {Number(note.totals.shipping_fee) > 0
                          ? `Rs. ${Number(note.totals.shipping_fee).toFixed(2)}`
                          : 'FREE'}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-black pt-1 text-xs font-black">
                      <span>Order Total</span>
                      <span>Rs. {Number(note.totals.total).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t border-dashed border-black pt-1 text-xs font-black">
                      <span>Amount to Collect</span>
                      <span>
                        {note.totals.is_paid
                          ? 'Rs. 0.00 (PAID)'
                          : `Rs. ${Number(note.totals.amount_to_collect).toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Signatures */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4 font-mono text-[10px]">
                <div className="border border-black p-2.5 min-h-[84px] flex flex-col justify-between">
                  <div className="font-bold uppercase">Dispatched By (Thyaga Mall)</div>
                  <div className="border-t border-black pt-1 text-[9px] text-gray-600">
                    Signature &amp; Date
                  </div>
                </div>
                <div className="border border-black p-2.5 min-h-[84px] flex flex-col justify-between">
                  <div className="font-bold uppercase">Courier / Delivery Rider</div>
                  <div className="border-t border-black pt-1 text-[9px] text-gray-600">
                    Name, Signature &amp; Date
                  </div>
                </div>
                <div className="border border-black p-2.5 min-h-[84px] flex flex-col justify-between">
                  <div className="font-bold uppercase">Received in Good Condition By</div>
                  <div className="border-t border-black pt-1 text-[9px] text-gray-600">
                    Customer Name, Signature &amp; Date
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-wrap justify-between items-center border-t border-gray-300 pt-2 font-mono text-[10px] font-bold uppercase">
                <div>{note.sender.address}</div>
                <div>{note.sender.dispatch_contact}</div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Scoped Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            background: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print,
          .delivery-note-modal-backdrop > *:not(.delivery-note-modal-shell),
          header,
          footer,
          nav,
          aside {
            display: none !important;
          }
          .delivery-note-modal-backdrop {
            position: static !important;
            background: #ffffff !important;
            padding: 0 !important;
          }
          .delivery-note-modal-shell {
            max-width: 100% !important;
            max-height: none !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            background: #ffffff !important;
          }
          .printable-delivery-note-content {
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
            background: #ffffff !important;
            overflow: visible !important;
          }
          .delivery-note-paper-sheet {
            max-width: 100% !important;
            margin: 0 !important;
            padding: 12mm 10mm !important;
            border: none !important;
            box-shadow: none !important;
          }
          @page {
            size: A4 portrait;
            margin: 10mm;
          }
        }
      `}</style>
    </div>
  );
}
