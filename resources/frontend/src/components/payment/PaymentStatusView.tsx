'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  XCircle,
  CreditCard,
  Printer,
  ShoppingBag,
  Truck,
  RefreshCw,
  Copy,
  Check,
  ChevronRight,
  Phone,
  ShieldCheck,
  Receipt,
} from 'lucide-react';
import { api } from '@/services/api';
import { Order } from '@/types';
import { useCart } from '@/context/CartContext';
import OrderReceipt from '@/components/order/OrderReceipt';
import { lastOrderKey } from '@/utils/lastOrder';
import BrandLoader from '@/components/common/BrandLoader';

export type PaymentStatusVariant = 'received' | 'success' | 'unsuccessful';

interface PaymentStatusViewProps {
  variant: PaymentStatusVariant;
}

const VARIANT_COPY: Record<
  PaymentStatusVariant,
  {
    breadcrumb: string;
    title: string;
    subtitle: string;
    badge: string;
  }
> = {
  received: {
    breadcrumb: 'Payment Received',
    title: 'Payment Received!',
    subtitle:
      'Thank you! Your payment has been received by Thyaga Mall and linked to your order.',
    badge: 'Payment Received',
  },
  success: {
    breadcrumb: 'Transaction Successful',
    title: 'Transaction Successful!',
    subtitle:
      'Your online payment has been verified and confirmed. Your order is now being prepared.',
    badge: 'Transaction Approved & Paid',
  },
  unsuccessful: {
    breadcrumb: 'Transaction Unsuccessful',
    title: 'Transaction Unsuccessful',
    subtitle:
      'We could not complete your payment transaction. No confirmed payment was recorded for this attempt.',
    badge: 'Payment Not Completed',
  },
};

export default function PaymentStatusView({ variant }: PaymentStatusViewProps) {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();

  const orderNumber = useMemo(() => {
    return (
      searchParams?.get('order') ||
      searchParams?.get('order_number') ||
      searchParams?.get('order_id') ||
      ''
    ).trim();
  }, [searchParams]);

  const txId = useMemo(() => {
    return (searchParams?.get('tx') || searchParams?.get('transaction_id') || '').trim();
  }, [searchParams]);

  const failureReason = useMemo(() => {
    return (
      searchParams?.get('reason') ||
      searchParams?.get('payment_error') ||
      searchParams?.get('message') ||
      ''
    ).trim();
  }, [searchParams]);

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(orderNumber));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (variant !== 'unsuccessful') {
      try {
        clearCart();
      } catch {
        // ignore cart storage errors
      }
    }
  }, [variant, clearCart]);

  useEffect(() => {
    if (!orderNumber) {
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    api
      .getOrder(orderNumber, { key: lastOrderKey(orderNumber) })
      .then((res) => {
        if (!cancelled && res.success && res.data) {
          setOrder(res.data);
        }
      })
      .catch(() => {
        // Keep query details visible even if public lookup requires verification
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [orderNumber]);

  const isFailed = variant === 'unsuccessful';
  const isPickup = order?.delivery_method === 'pickup';
  const copy = VARIANT_COPY[variant];
  const isPaid = !isFailed && (variant === 'success' || order?.payment_status === 'paid');

  const extractedTxId = useMemo(() => {
    if (txId) return txId;
    const match = order?.notes?.match(/\[WebXpay Transaction ID:\s*([^\]]+)\]/i);
    return match ? match[1].trim() : '';
  }, [txId, order?.notes]);

  const handleCopyOrder = () => {
    if (!orderNumber || typeof navigator === 'undefined') return;
    navigator.clipboard.writeText(orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    if (typeof window === 'undefined' || !order) return;
    const previousTitle = document.title;
    document.title = `Thyaga-Mall-Receipt-${order.order_number}`;
    window.print();
    document.title = previousTitle;
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center mb-4">
          <BrandLoader size={30} />
        </div>
        <h2 className="text-base font-bold text-gray-800 mb-1">
          Verifying payment status...
        </h2>
        <p className="text-xs text-gray-500 max-w-sm">
          Please wait while we confirm your transaction details.
        </p>
      </div>
    );
  }

  return (
    <>
      {order && !isFailed && <OrderReceipt order={order} isPaid={isPaid} />}

      <div className="max-w-2xl mx-auto my-6 sm:my-12 px-4 space-y-6 print:hidden">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#36135d]">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/checkout" className="hover:text-[#36135d]">
            Checkout
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="font-semibold text-gray-800">{copy.breadcrumb}</span>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-3xl border border-gray-200/90 p-6 sm:p-10 text-center shadow-sm relative overflow-hidden">
          <div
            className={`absolute top-0 left-0 right-0 h-2 ${
              isFailed
                ? 'bg-gradient-to-r from-rose-500 via-red-500 to-amber-500'
                : variant === 'received'
                ? 'bg-gradient-to-r from-[#36135d] via-indigo-600 to-emerald-500'
                : 'bg-gradient-to-r from-[#36135d] via-[#a7144c] to-emerald-500'
            }`}
          />

          {/* Status Icon */}
          <div
            className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4 ring-8 shadow-inner ${
              isFailed
                ? 'bg-rose-50 text-rose-600 ring-rose-50/50'
                : variant === 'received'
                ? 'bg-purple-50 text-[#36135d] ring-purple-50/50'
                : 'bg-emerald-50 text-emerald-600 ring-emerald-50/50'
            }`}
          >
            {isFailed ? (
              <XCircle className="w-12 h-12" />
            ) : variant === 'received' ? (
              <Receipt className="w-11 h-11" />
            ) : (
              <CheckCircle2 className="w-12 h-12" />
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-2">
            {copy.title}
          </h1>

          <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto leading-relaxed mb-5">
            {isFailed && failureReason ? failureReason : copy.subtitle}
          </p>

          {/* Status Pill */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6 border shadow-2xs ${
              isFailed
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : variant === 'received'
                ? 'bg-purple-50 border-purple-200 text-[#36135d]'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>{copy.badge}</span>
          </div>

          {/* Transaction & Order Reference Details */}
          {(orderNumber || extractedTxId || order) && (
            <div className="max-w-md mx-auto bg-gray-50 border border-gray-200/80 rounded-2xl p-4 sm:p-5 text-left space-y-3 mb-6">
              {orderNumber && (
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Order Number
                    </div>
                    <div className="font-mono font-black text-base text-[#36135d]">
                      {orderNumber}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-100 text-xs font-bold text-gray-700 transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {extractedTxId && (
                <div className="pt-2 border-t border-gray-200/70 flex items-center justify-between text-xs">
                  <span className="text-gray-500 font-medium">Transaction Reference</span>
                  <span className="font-mono font-bold text-gray-900">{extractedTxId}</span>
                </div>
              )}

              {order && (
                <div className="pt-2 border-t border-gray-200/70 flex items-center justify-between text-xs">
                  <span className="text-gray-500 font-medium">Order Total</span>
                  <span className="font-black text-gray-900">
                    Rs. {Number(order.total).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}
            </div>
          )}

          {isFailed && (
            <div className="max-w-md mx-auto bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 text-left mb-6">
              <strong>What happens next?</strong> Your card payment was not confirmed, so your items and cart are ready if you&apos;d like to retry checkout with WebXpay, Cash on Delivery, or Cash / Bank Transfer.
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {isFailed ? (
              <>
                <Link
                  href="/checkout"
                  className="bg-[#36135d] hover:bg-[#4c1c82] text-white px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 shadow-sm"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Try Payment Again</span>
                </Link>
                <Link
                  href="/shop"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Continue Shopping</span>
                </Link>
                <Link
                  href="/contact"
                  className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Contact Support</span>
                </Link>
              </>
            ) : (
              <>
                {orderNumber && (
                  <Link
                    href={`/order-success/?order=${encodeURIComponent(orderNumber)}&payment=paid`}
                    className="bg-[#36135d] hover:bg-[#4c1c82] text-white px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 shadow-sm"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>View Order Summary</span>
                  </Link>
                )}
                {order && (
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="bg-purple-50 hover:bg-purple-100 text-[#36135d] border border-purple-200 px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Receipt</span>
                  </button>
                )}
                {orderNumber && !isPickup && (
                  <Link
                    href={`/track-order?order_number=${encodeURIComponent(orderNumber)}`}
                    className="bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2"
                  >
                    <Truck className="w-4 h-4" />
                    <span>Track Order</span>
                  </Link>
                )}
                <Link
                  href="/shop"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Continue Shopping</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
