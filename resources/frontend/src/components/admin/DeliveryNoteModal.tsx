'use client';

import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Hash,
  MapPin,
  Phone,
  Printer,
  StickyNote,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { api } from '@/services/api';
import { DeliveryNote } from '@/types';
import Spinner from '@/components/common/Spinner';
import BrandLoader from '@/components/common/BrandLoader';
import { getAssetUrl } from '@/utils/assets';

interface DeliveryNoteModalProps {
  orderId: number;
  orderNumber: string;
  onClose: () => void;
}

/**
 * Generates and previews a printable Parcel Delivery Sticker / Note for a delivery order.
 */
export default function DeliveryNoteModal({ orderId, orderNumber, onClose }: DeliveryNoteModalProps) {
  const [note, setNote] = useState<DeliveryNote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Quick pre-print fields
  const [labelSize, setLabelSize] = useState<'a4' | '4x6'>('a4');
  const [dispatchDate, setDispatchDate] = useState('');
  const [courierName, setCourierName] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderAddress, setSenderAddress] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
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
        setSenderName(res.data.sender.name || 'Thyaga Mall');
        setSenderAddress(res.data.sender.address || '');
        setSenderPhone(res.data.sender.phone || res.data.sender.dispatch_contact || '');
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load parcel delivery note.');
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
        sender_name: senderName,
        sender_address: senderAddress,
        sender_phone: senderPhone,
        label_size: labelSize,
      });
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not open printable parcel sticker.');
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
                <span>Parcel Delivery Sticker</span>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                  Order #{orderNumber}
                </span>
              </h2>
              <p className="text-[11px] text-gray-500">
                Shipping label to stick on the parcel with order, recipient, COD, and store return details
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Label Format Switch */}
            <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setLabelSize('a4')}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                  labelSize === 'a4'
                    ? 'bg-white text-[#36135d] shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                A4 Cut &amp; Stick
              </button>
              <button
                type="button"
                onClick={() => setLabelSize('4x6')}
                className={`px-2.5 py-1 rounded-md transition cursor-pointer ${
                  labelSize === '4x6'
                    ? 'bg-white text-[#36135d] shadow-xs'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                4&times;6 Label
              </button>
            </div>

            <button
              type="button"
              onClick={openPrintPage}
              disabled={isLoading || !note || openingTab}
              className="bg-white border border-gray-300 hover:border-[#36135d] text-gray-700 hover:text-[#36135d] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              {openingTab ? <Spinner className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
              <span>Open in new tab</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              disabled={isLoading || !note}
              className="bg-[#36135d] hover:bg-[#4d1c83] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Sticker</span>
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
          <div className="no-print bg-emerald-50/70 border-b border-emerald-100 px-5 py-3 space-y-2.5 text-[11px]">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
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
                  placeholder="e.g. PromptXP"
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
                  placeholder="Optional tracking ID"
                  className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 mb-0.5 flex items-center gap-1">
                  <StickyNote className="w-3 h-3 text-emerald-700" />
                  <span>Delivery Note</span>
                </label>
                <input
                  type="text"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="Landmark / instructions"
                  className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 border-t border-emerald-200/60">
              <div>
                <label className="font-bold text-gray-700 mb-0.5 flex items-center gap-1">
                  <Store className="w-3 h-3 text-emerald-700" />
                  <span>From Store Name</span>
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
                />
              </div>
              <div>
                <label className="font-bold text-gray-700 mb-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-emerald-700" />
                  <span>From Store Address</span>
                </label>
                <input
                  type="text"
                  value={senderAddress}
                  onChange={(e) => setSenderAddress(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
                />
              </div>
              <div>
                <label className="font-bold text-gray-700 mb-0.5 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-emerald-700" />
                  <span>From Contact #</span>
                </label>
                <input
                  type="text"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded px-2 py-1 text-xs font-semibold focus:outline-hidden focus:border-[#36135d]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Modal Body / Parcel Sticker Preview */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-200/70 printable-delivery-note-content">
          {isLoading ? (
            <div className="p-16 flex flex-col items-center justify-center text-gray-400">
              <BrandLoader className="mb-2" />
              <span className="text-xs font-semibold">Generating parcel delivery sticker...</span>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-xs font-semibold text-center">
              {error}
            </div>
          ) : note ? (
            <div className="delivery-sticker-cut-frame max-w-[430px] mx-auto bg-white p-3.5 border border-dashed border-gray-400 rounded shadow-md text-black select-text">
              <div className="cut-hint text-center text-[9px] font-bold tracking-widest uppercase text-gray-500 mb-2">
                Parcel Delivery Sticker &bull; Cut &amp; Affix to Package
              </div>

              <div className="border-2 border-black bg-white">
                {/* Header */}
                <div className="flex items-center justify-between gap-3 px-3 py-2 border-b-2 border-black">
                  <img
                    src={getAssetUrl('/logo.png')}
                    alt="Thyaga Mall"
                    className="h-7 w-auto object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/logo.png';
                    }}
                  />
                  <div className="text-right">
                    <span className="inline-block bg-black text-white text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5">
                      DELIVERY NOTE
                    </span>
                    <div className="font-mono text-[10px] font-bold mt-0.5">
                      DATE: {dispatchDate || note.dispatch_date}
                    </div>
                  </div>
                </div>

                {/* Order Number Banner */}
                <div className="px-3 py-2 border-b-2 border-black bg-gray-50 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[9px] font-extrabold uppercase tracking-wider text-gray-600">
                      Order Number
                    </div>
                    <div className="font-mono text-base font-black tracking-tight text-black">
                      {note.order_number}
                    </div>
                  </div>
                  <div className="text-right font-mono text-[10px] font-bold">
                    <div>{note.delivery_note_number}</div>
                    <div>
                      {note.total_quantity} {note.total_quantity === 1 ? 'ITEM' : 'ITEMS'}
                    </div>
                  </div>
                </div>

                {/* Optional Courier / Tracking Strip */}
                {(courierName.trim() || trackingNumber.trim()) && (
                  <div className="px-3 py-1.5 border-b border-black flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                    <span>{courierName.trim() ? `COURIER: ${courierName}` : 'DISPATCH PARCEL'}</span>
                    {trackingNumber.trim() && <span>TRK: {trackingNumber}</span>}
                  </div>
                )}

                {/* Deliver To (Customer Shipping Details & Mobile) */}
                <div className="px-3 py-3 border-b-2 border-black">
                  <div className="inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1.5">
                    Deliver To (Customer Shipping Details)
                  </div>
                  <div className="text-[15px] font-black leading-tight text-black mb-1">
                    {note.recipient.name}
                  </div>
                  <div className="text-xs font-semibold leading-snug text-gray-900">
                    {note.recipient.address}
                  </div>
                  <div className="text-xs font-extrabold uppercase mt-0.5">
                    {note.recipient.city}
                    {note.recipient.postal_code ? ` - ${note.recipient.postal_code}` : ''}
                  </div>
                  <div className="mt-2 inline-block border border-black bg-gray-50 px-2 py-0.5 font-mono text-xs font-black tracking-wide">
                    TEL: {note.recipient.phone}
                  </div>
                  {deliveryNotes.trim() && (
                    <div className="mt-2 pt-1.5 border-t border-dashed border-gray-400 text-[10.5px]">
                      <strong>Note:</strong> {deliveryNotes}
                    </div>
                  )}
                </div>

                {/* COD / Prepaid Banner */}
                <div
                  className={`px-3 py-2 border-b-2 border-black font-mono text-xs font-black uppercase flex items-center justify-between ${
                    note.totals.is_paid ? 'bg-gray-100 text-black' : 'bg-black text-white'
                  }`}
                >
                  {note.totals.is_paid ? (
                    <>
                      <span>PREPAID ORDER</span>
                      <span>DO NOT COLLECT CASH</span>
                    </>
                  ) : (
                    <>
                      <span>COD &bull; COLLECT CASH</span>
                      <span>RS. {Number(note.totals.amount_to_collect).toFixed(2)}</span>
                    </>
                  )}
                </div>

                {/* Compact Parcel Contents */}
                <div className="px-3 py-2 border-b-2 border-black text-[11px]">
                  <div className="flex justify-between text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1">
                    <span>Parcel Contents</span>
                    <span>Total: Rs. {Number(note.totals.total).toFixed(2)}</span>
                  </div>
                  <ul className="font-mono text-[10px] space-y-0.5">
                    {note.items.map((item, idx) => (
                      <li key={item.id || idx}>
                        {item.quantity}x {item.product_name}
                        {item.sku ? ` [${item.sku}]` : ''}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* From: Store Address */}
                <div className="px-3 py-2 border-b border-black bg-gray-50 text-[10.5px] leading-snug">
                  <div className="inline-block text-[9px] font-black uppercase tracking-widest border-b border-black pb-0.5 mb-1">
                    From (Store Return Address)
                  </div>
                  <div className="font-extrabold uppercase">{senderName}</div>
                  <div>{senderAddress}</div>
                  <div>
                    <strong>Contact:</strong> {senderPhone}
                  </div>
                </div>

                {/* Receiver Ack Strip */}
                <div className="px-3 py-1.5 flex justify-between items-center font-mono text-[9px] font-bold">
                  <span>HANDLE WITH CARE</span>
                  <span>RCV SIGN: __________________</span>
                </div>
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
          .delivery-sticker-cut-frame {
            box-shadow: none !important;
            ${labelSize === '4x6'
              ? `
                max-width: 100% !important;
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
              `
              : `
                width: 105mm !important;
                max-width: 105mm !important;
                margin: 8mm auto 0 !important;
              `}
          }
          ${labelSize === '4x6'
            ? `.cut-hint { display: none !important; } @page { size: 100mm 150mm; margin: 2.5mm; }`
            : `@page { size: A4 portrait; margin: 10mm; }`}
        }
      `}</style>
    </div>
  );
}
