'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { cartLineProblem, useCart } from '@/context/CartContext';
import { minimumQuantity } from '@/utils/stock';
import { useAuth } from '@/context/AuthContext';
import { rememberLastOrder } from '@/utils/lastOrder';
import { api } from '@/services/api';
import { getAssetUrl } from '@/utils/assets';
import { SHOW_BANK_TRANSFER, SHOW_CASH_ON_DELIVERY } from '@/utils/paymentMethods';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Ticket,
  CheckCircle2,
  ChevronRight,
  Lock,
  User,
  AlertCircle,
  Smartphone,
  KeyRound,
  RefreshCw,
  X,
  Sparkles,
  Check,
  Store,
  MapPin,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react';
import { ThyagaVoucherDetails, ThyagaRedemption, StorePickup } from '@/types';
import {
  COLOMBO_1_TO_15_ZONES,
  COLOMBO_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  OUTSTATION_SHIPPING_FEE,
  calculateShippingFee,
  type DeliveryMethod,
} from '@/utils/shipping';
import Spinner from '@/components/common/Spinner';

// The verified Thyāga voucher hold for this browser tab, so a page refresh keeps the discount.
const VOUCHER_HOLD_STORAGE_KEY = 'thyaga_voucher_hold';

function rememberVoucherHold(redemption: ThyagaRedemption | null): void {
  try {
    if (redemption) {
      sessionStorage.setItem(VOUCHER_HOLD_STORAGE_KEY, JSON.stringify(redemption));
    } else {
      sessionStorage.removeItem(VOUCHER_HOLD_STORAGE_KEY);
    }
  } catch {
    // Storage unavailable (private mode): the hold is simply not restored after a refresh.
  }
}

function rememberedVoucherHold(): ThyagaRedemption | null {
  try {
    const stored = JSON.parse(sessionStorage.getItem(VOUCHER_HOLD_STORAGE_KEY) || 'null');
    return stored && typeof stored.redemptionId === 'string' ? (stored as ThyagaRedemption) : null;
  } catch {
    return null;
  }
}

/** Shown at checkout when home delivery has a balance to pay but card payment is switched off. */
const CARD_UNAVAILABLE_MESSAGE =
  'To have your order delivered, redeem a Thyāga gift voucher that covers the full amount. Or choose Store Pickup above and pay at the store.';
const NO_PAYMENT_OPTION_MESSAGE =
  'Card payment is not available right now. Please redeem a Thyāga gift voucher that covers the full amount.';

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const {
    items,
    subtotal,
    appliedVoucher,
    voucherDiscount,
    applyVoucherCode,
    removeVoucher,
    clearCart,
    openDrawer,
    removeFromCart,
    updateQuantity,
    refreshStock,
    hasUnavailableItems,
  } = useCart();

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [deliveryZoneType, setDeliveryZoneType] = useState<'colombo_1_15' | 'other'>('colombo_1_15');
  // The pickup store set in Admin → Store Pickup; null hides the option.
  const [storePickup, setStorePickup] = useState<StorePickup | null>(null);
  const [bankDetails, setBankDetails] = useState<{
    bank_name: string;
    account_name: string;
    account_number: string;
    branch: string;
    whatsapp: string;
    email: string;
  }>({
    bank_name: '',
    account_name: '',
    account_number: '',
    branch: '',
    whatsapp: '+94 70 685 0414',
    email: 'mall@thyaga.lk',
  });
  const [transferReference, setTransferReference] = useState('');
  const isPickup = deliveryMethod === 'pickup' && storePickup !== null;
  /** Cash is offered as "Pay at Store" for pickup (when switched on) and as cash on delivery (when enabled). */
  const cashOffered = isPickup ? storePickup?.pay_at_store === true : SHOW_CASH_ON_DELIVERY;
  // Card payment is switched on in Admin → Card Payments; treated as off until the server says otherwise.
  const [cardPaymentsEnabled, setCardPaymentsEnabled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api.getStorePickup()
      .then((res) => {
        if (!cancelled) setStorePickup(res.success ? res.data : null);
      })
      .catch((err) => console.error('Failed to load store pickup details:', err));
    api.getCardPayments()
      .then((res) => {
        if (!cancelled) setCardPaymentsEnabled(res.success && res.data.enabled);
      })
      .catch((err) => console.error('Failed to load card payment availability:', err));
    if (SHOW_BANK_TRANSFER) {
      api.getBankTransferDetails()
        .then((res) => {
          if (!cancelled && res.success && res.data) {
            setBankDetails(res.data);
          }
        })
        .catch(() => {
          // Fallback defaults remain active
        });
    }
    return () => {
      cancelled = true;
    };
  }, []);

  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    shipping_address: '',
    shipping_city: 'Colombo 05',
    shipping_postal_code: '00500',
    payment_method: SHOW_CASH_ON_DELIVERY ? 'cod' : 'card',
    notes: '',
  });

  // Delivery fee: Colombo 1–15 is Rs. 400 (free from Rs. 2,999), elsewhere Rs. 500, pickup is free.
  const homeDeliveryFee = calculateShippingFee({
    subtotal,
    deliveryMethod: 'delivery',
    shippingCity: formData.shipping_city,
    shippingPostalCode: formData.shipping_postal_code,
  });
  const orderShippingFee = isPickup ? 0 : homeDeliveryFee;

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        customer_name: prev.customer_name || user.name || '',
        customer_email: prev.customer_email || user.email || '',
        customer_phone: prev.customer_phone || user.phone || '',
        // The saved delivery address replaces the default city only while no address has been typed.
        ...(user.address && !prev.shipping_address
          ? {
              shipping_address: user.address,
              shipping_city: user.city || prev.shipping_city,
              shipping_postal_code: user.postal_code ?? '',
            }
          : {}),
      }));
    }
  }, [user]);

  // Thyāga Voucher Redemption Flow State
  const [voucherCodeInput, setVoucherCodeInput] = useState('');
  const [voucherMessage, setVoucherMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [thyagaDetails, setThyagaDetails] = useState<ThyagaVoucherDetails | null>(null);
  const [thyagaRedemption, setThyagaRedemption] = useState<ThyagaRedemption | null>(null);
  const [voucherStep, setVoucherStep] = useState<'idle' | 'details' | 'otp' | 'applied'>('idle');
  const [redeemAmountInput, setRedeemAmountInput] = useState<number | string>('');
  const [otpValue, setOtpValue] = useState<string>('');
  const [isVoucherBusy, setIsVoucherBusy] = useState<boolean>(false);
  const [voucherError, setVoucherError] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState<number>(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  // After a refresh, bring back a voucher hold verified earlier in this tab (no new OTP needed).
  useEffect(() => {
    const remembered = rememberedVoucherHold();
    if (!remembered) return;
    let cancelled = false;
    api.getThyagaHold(remembered.redemptionId)
      .then((res) => {
        if (cancelled) return;
        setThyagaRedemption({ ...remembered, amount: Number(res.data.amount) });
        setVoucherStep('applied');
        setVoucherMessage({ text: 'Your Thyāga voucher is still applied.', isError: false });
      })
      .catch(() => {
        // Expired, used or released: forget it; the customer can redeem the voucher again.
        if (!cancelled) rememberVoucherHold(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // OTP resend cooldown timer
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  // Calculated effective discount and order total
  // Capped at the order value, as the server does, e.g. when switching to pickup after a voucher hold.
  const effectiveDiscount = Math.min(
    subtotal + orderShippingFee,
    thyagaRedemption ? thyagaRedemption.amount : (appliedVoucher ? voucherDiscount : 0)
  );

  const effectiveTotal = Math.max(0, (subtotal - effectiveDiscount) + orderShippingFee);

  // Cash is only kept while it is offered for the chosen delivery method.
  useEffect(() => {
    if (!cashOffered && formData.payment_method === 'cod') {
      setFormData((prev) => ({ ...prev, payment_method: 'card' }));
    }
  }, [cashOffered, formData.payment_method]);

  // Without card payment, cash is used where it is offered.
  const paymentMethod = !cardPaymentsEnabled && cashOffered && formData.payment_method === 'card' ? 'cod' : formData.payment_method;

  // A balance left to pay needs card payment, cash (when offered) or bank transfer.
  const noPaymentOptionForDelivery =
    !cashOffered && !SHOW_BANK_TRANSFER && !cardPaymentsEnabled && effectiveTotal > 0;
  /** What to tell the shopper when nothing can pay the balance. Pay at Store is only suggested while it is offered. */
  const noPaymentOptionMessage =
    !isPickup && storePickup?.pay_at_store ? CARD_UNAVAILABLE_MESSAGE : NO_PAYMENT_OPTION_MESSAGE;

  // Auto-switch payment method if voucher covers 100% of order
  useEffect(() => {
    if (effectiveTotal === 0 && (thyagaRedemption || appliedVoucher)) {
      setFormData((prev) => ({ ...prev, payment_method: 'voucher' }));
    } else if (paymentMethod === 'voucher' && effectiveTotal > 0) {
      setFormData((prev) => ({ ...prev, payment_method: SHOW_CASH_ON_DELIVERY ? 'cod' : 'card' }));
    }
  }, [effectiveTotal, thyagaRedemption, appliedVoucher]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const err = params.get('payment_error');
      if (err) {
        setPaymentError(decodeURIComponent(err));
      }
    }
  }, []);

  // "Redeem with Thyāga Voucher" in the cart: take the shopper straight to the voucher field.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('redeem') !== 'voucher') return;
    let attempts = 0;
    // The checkout form renders once the cart has loaded from storage, so wait for the field.
    const timer = window.setInterval(() => {
      const input = document.getElementById('thyaga-voucher-code');
      attempts += 1;
      if (input) {
        window.clearInterval(timer);
        document.getElementById('thyaga-voucher')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus({ preventScroll: true });
      } else if (attempts > 20) {
        window.clearInterval(timer);
      }
    }, 150);
    return () => window.clearInterval(timer);
  }, []);

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200/80 p-12 text-center max-w-lg mx-auto my-12 shadow-xs">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
        <p className="text-xs text-gray-500 mb-6">
          Add some items to your cart before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="bg-[#36135d] hover:bg-[#a7144c] text-white px-6 py-2.5 rounded-lg text-xs font-bold transition"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  // 1. Check voucher code via Thyāga API (with fallback to store promos)
  const handleCheckVoucher = async (e?: React.SyntheticEvent) => {
    e?.preventDefault();
    const code = voucherCodeInput.trim().toUpperCase();
    if (!code) return;

    setIsVoucherBusy(true);
    setVoucherError(null);
    setVoucherMessage(null);

    try {
      const res = await api.getThyagaVoucherDetails(code);
      if (res.success && res.data) {
        setThyagaDetails(res.data);
        const maxRedeemable = Math.min(res.data.amount, subtotal + orderShippingFee);
        setRedeemAmountInput(maxRedeemable);
        setVoucherStep('details');
      } else {
        // Fallback to store promotion voucher if available
        const fallbackRes = await applyVoucherCode(code);
        if (fallbackRes.success) {
          setVoucherMessage({ text: fallbackRes.message, isError: false });
          setVoucherCodeInput('');
        } else {
          setVoucherError(res.message || 'Thyāga voucher not found or invalid.');
        }
      }
    } catch (err: unknown) {
      try {
        const fallbackRes = await applyVoucherCode(code);
        if (fallbackRes.success) {
          setVoucherMessage({ text: fallbackRes.message, isError: false });
          setVoucherCodeInput('');
          return;
        }
      } catch {}
      const msg = err instanceof Error ? err.message : 'Could not verify voucher. Please check your code.';
      setVoucherError(msg);
    } finally {
      setIsVoucherBusy(false);
    }
  };

  // 2. Initiate redemption and trigger SMS OTP
  const handleInitiateRedemption = async () => {
    if (!thyagaDetails) return;
    const amountNum = Number(redeemAmountInput);
    if (isNaN(amountNum) || amountNum <= 0) {
      setVoucherError('Please enter a valid redemption amount greater than 0.');
      return;
    }

    const maxRedeemable = Math.min(thyagaDetails.amount, subtotal + orderShippingFee);
    if (amountNum > maxRedeemable) {
      setVoucherError(`Amount cannot exceed Rs. ${maxRedeemable.toLocaleString('en-US', { minimumFractionDigits: 2 })}`);
      return;
    }

    setIsVoucherBusy(true);
    setVoucherError(null);

    try {
      const res = await api.initiateThyagaRedemption(thyagaDetails.id, amountNum);
      if (res.success && res.data) {
        setThyagaRedemption({
          redemptionId: res.data.redemptionId,
          voucherId: thyagaDetails.id,
          voucherCode: thyagaDetails.code,
          amount: amountNum,
          ownerName: thyagaDetails.ownerName,
          maskedPhone: thyagaDetails.maskedPhone,
        });
        setVoucherStep('otp');
        setResendCooldown(30);
      } else {
        setVoucherError(res.message || 'Failed to send SMS OTP.');
      }
    } catch (err: unknown) {
      setVoucherError(err instanceof Error ? err.message : 'Failed to trigger verification SMS.');
    } finally {
      setIsVoucherBusy(false);
    }
  };

  // 3. Verify OTP and put funds on hold
  const handleVerifyOtp = async () => {
    if (!thyagaRedemption || !otpValue.trim()) {
      setVoucherError('Please enter the 6-digit OTP code.');
      return;
    }

    setIsVoucherBusy(true);
    setVoucherError(null);

    try {
      const res = await api.verifyThyagaOtp(
        thyagaRedemption.redemptionId,
        thyagaRedemption.amount,
        otpValue.trim(),
        thyagaRedemption.voucherCode
      );
      if (res.success && res.data) {
        rememberVoucherHold(thyagaRedemption);
        setVoucherStep('applied');
        setVoucherMessage({
          text: `Thyāga Voucher applied! Saved Rs. ${thyagaRedemption.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
          isError: false,
        });
      } else {
        setVoucherError(res.message || 'Invalid OTP entered. Please try again.');
      }
    } catch (err: unknown) {
      setVoucherError(err instanceof Error ? err.message : 'Failed to verify OTP code.');
    } finally {
      setIsVoucherBusy(false);
    }
  };

  // 4. Resend OTP
  const handleResendOtp = async () => {
    if (resendCooldown > 0 || !thyagaDetails || !thyagaRedemption) return;
    setIsVoucherBusy(true);
    setVoucherError(null);

    try {
      const res = await api.initiateThyagaRedemption(thyagaDetails.id, thyagaRedemption.amount);
      if (res.success && res.data) {
        setThyagaRedemption((prev) => prev ? { ...prev, redemptionId: res.data!.redemptionId } : null);
        setResendCooldown(30);
      } else {
        setVoucherError(res.message || 'Could not resend SMS OTP.');
      }
    } catch (err: unknown) {
      setVoucherError(err instanceof Error ? err.message : 'Failed to resend OTP.');
    } finally {
      setIsVoucherBusy(false);
    }
  };

  // 5. Cancel / Release Voucher
  const handleCancelThyagaVoucher = async () => {
    rememberVoucherHold(null);
    if (thyagaRedemption?.redemptionId) {
      try {
        await api.cancelThyagaRedemption(thyagaRedemption.redemptionId);
      } catch (e) {
        console.error('Failed to cancel redemption hold on Thyāga:', e);
      }
    }
    setThyagaRedemption(null);
    setThyagaDetails(null);
    setVoucherStep('idle');
    setOtpValue('');
    setVoucherError(null);
    setVoucherCodeInput('');
    setVoucherMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hasUnavailableItems) {
      setError('Some items in your order are out of stock or below their minimum quantity. Please remove or adjust them first.');
      return;
    }
    if (noPaymentOptionForDelivery) {
      setError(noPaymentOptionMessage);
      return;
    }
    setIsSubmitting(true);
    setError(null);
    setPaymentError(null);

    try {
      const orderPayload = {
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        delivery_method: (isPickup ? 'pickup' : 'delivery') as DeliveryMethod,
        ...(isPickup
          ? {}
          : {
              shipping_address: formData.shipping_address,
              shipping_city: formData.shipping_city,
              shipping_postal_code: formData.shipping_postal_code || undefined,
            }),
        items: items.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
        })),
        voucher_code: thyagaRedemption ? thyagaRedemption.voucherCode : (appliedVoucher ? appliedVoucher.code : undefined),
        voucher_redemption_id: thyagaRedemption?.redemptionId || undefined,
        voucher_owner_name: thyagaRedemption?.ownerName || undefined,
        voucher_amount: thyagaRedemption ? thyagaRedemption.amount : (appliedVoucher ? appliedVoucher.discount : undefined),
        payment_method: effectiveTotal === 0 ? 'voucher' : paymentMethod,
        transfer_reference:
          paymentMethod === 'cash_transfer' && transferReference.trim()
            ? transferReference.trim()
            : undefined,
        notes: formData.notes || undefined,
      };

      const res = await api.createOrder(orderPayload);
      if (res.success && res.data) {
        rememberVoucherHold(null);
        clearCart();
        rememberLastOrder(res.data.order_number, res.data.access_key);

        // If WebXpay redirect is required, dynamically create and submit POST form
        if (res.data.redirect_required && res.data.payment_url && res.data.payment_params) {
          const form = document.createElement('form');
          form.method = 'POST';
          form.action = res.data.payment_url;

          Object.entries(res.data.payment_params).forEach(([key, value]) => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = String(value);
            form.appendChild(input);
          });

          document.body.appendChild(form);
          form.submit();
          return;
        }

        router.push(`/order-success/?order=${res.data.order_number}`);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to place order. Please try again.');
      // Stock may have changed since the cart was filled: show which items are affected.
      void refreshStock();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#36135d]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <button type="button" onClick={openDrawer} className="hover:text-[#36135d] cursor-pointer">
          Cart
        </button>
        <ChevronRight className="w-3 h-3" />
        <span className="font-semibold text-gray-800">Secure Checkout</span>
      </div>

      {/* Gateway Return Error Notification */}
      {paymentError && (
        <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl text-xs text-amber-900 flex items-start gap-3 shadow-xs">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-1">
            <strong className="font-bold text-sm block text-amber-950">Payment Unsuccessful or Cancelled</strong>
            <p className="text-amber-800">{paymentError}</p>
            <p className="text-[11px] text-amber-700">
              Your items are still safely saved. You can retry your card payment below.
            </p>
          </div>
        </div>
      )}

      {/* Phones: details, payment, then the order summary. Desktop: details on the left; order summary with payment under it on the right. */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-6 lg:gap-x-8">
          {/* Step 1: Customer & Delivery Information */}
          <div className="lg:col-span-7 lg:row-start-1 lg:row-span-2 self-start bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#36135d] text-white flex items-center justify-center text-xs">1</span>
                <span>Delivery & Contact Details</span>
              </h2>
              <span className="text-[11px] text-gray-400">All fields required</span>
            </div>

            {user ? (
              <div className="bg-purple-50 border border-purple-200/80 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs text-purple-900">
                <div className="flex items-center gap-2 truncate">
                  <User className="w-4 h-4 text-[#36135d] shrink-0" />
                  <span className="truncate">
                    Ordering as <strong className="font-bold">{user.name}</strong> ({user.email})
                  </span>
                </div>
                <span className="text-[10px] bg-purple-200/70 text-[#36135d] font-bold px-2 py-0.5 rounded-full uppercase shrink-0">
                  Autofilled
                </span>
              </div>
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs text-gray-600">
                <span>Already have a Thyaga account?</span>
                <Link
                  href="/login?redirect=/checkout"
                  className="font-bold text-[#36135d] hover:text-[#a7144c] underline"
                >
                  Sign in
                </Link>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kasun Perera"
                  value={formData.customer_name}
                  onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 077 123 4567"
                  value={formData.customer_phone}
                  onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
              <input
                type="email"
                required
                placeholder="e.g. kasun@example.com (for order updates)"
                value={formData.customer_email}
                onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
              />
            </div>

            {storePickup && (
            <div>
              <span className="block text-xs font-semibold text-gray-700 mb-1.5">How would you like to get your order? *</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Delivery method">
                {([
                  {
                    value: 'delivery',
                    icon: Truck,
                    title: 'Home Delivery',
                    detail:
                      homeDeliveryFee === 0
                        ? 'Free delivery (Colombo 1–15)'
                        : `Islandwide courier · Rs. ${homeDeliveryFee.toLocaleString()}`,
                  },
                  {
                    value: 'pickup',
                    icon: Store,
                    title: 'Store Pickup',
                    detail: `Free · collect from our ${storePickup.city} store`,
                  },
                ] as const).map((option) => {
                  const Icon = option.icon;
                  const isSelected = deliveryMethod === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border-2 transition cursor-pointer ${
                        isSelected ? 'border-[#36135d] bg-purple-50/50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="delivery_method"
                        value={option.value}
                        checked={isSelected}
                        onChange={() => setDeliveryMethod(option.value)}
                        className="mt-0.5 text-[#36135d] focus:ring-[#36135d]"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-gray-900">
                          <Icon className="w-4 h-4 text-[#36135d] shrink-0" />
                          {option.title}
                        </span>
                        <p className="text-[11px] text-gray-500 mt-0.5">{option.detail}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
            )}

            {isPickup ? (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-900">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <strong className="block font-bold">{storePickup.name}</strong>
                  <span className="block">{storePickup.address}, {storePickup.city}</span>
                  {storePickup.opening_hours && (
                    <span className="block text-[11px] text-emerald-800">Open: {storePickup.opening_hours}</span>
                  )}
                  {storePickup.phone && (
                    <span className="block text-[11px] text-emerald-800">Store phone: {storePickup.phone}</span>
                  )}
                  {storePickup.instructions && (
                    <span className="block text-[11px] text-emerald-800 pt-0.5">{storePickup.instructions}</span>
                  )}
                </div>
              </div>
            ) : (
            <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Street Address *</label>
              <input
                type="text"
                required
                placeholder="House / Apartment number, Street name"
                value={formData.shipping_address}
                onChange={(e) => setFormData({ ...formData, shipping_address: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
              />
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="block text-xs font-semibold text-gray-700">Delivery Area *</label>
                  <span className="text-[11px] font-semibold text-emerald-700">
                    Rs. {COLOMBO_SHIPPING_FEE} Colombo 1–15 · Rs. {OUTSTATION_SHIPPING_FEE} elsewhere
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDeliveryZoneType('colombo_1_15');
                      const matched = COLOMBO_1_TO_15_ZONES.find(
                        (z) => z.city.toLowerCase() === formData.shipping_city.trim().toLowerCase()
                      );
                      const zone = matched ?? COLOMBO_1_TO_15_ZONES[4];
                      setFormData({
                        ...formData,
                        shipping_city: zone.city,
                        shipping_postal_code: zone.postalCode,
                      });
                    }}
                    className={`px-3 py-2 rounded-lg border text-xs font-bold transition cursor-pointer ${
                      deliveryZoneType === 'colombo_1_15'
                        ? 'border-[#36135d] bg-purple-50 text-[#36135d]'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    Colombo 01 – 15
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeliveryZoneType('other');
                      const isPresetColombo = COLOMBO_1_TO_15_ZONES.some(
                        (z) => z.city.toLowerCase() === formData.shipping_city.trim().toLowerCase()
                      );
                      setFormData({
                        ...formData,
                        shipping_city: isPresetColombo ? '' : formData.shipping_city,
                        shipping_postal_code: isPresetColombo ? '' : formData.shipping_postal_code,
                      });
                    }}
                    className={`px-3 py-2 rounded-lg border text-xs font-bold transition cursor-pointer ${
                      deliveryZoneType === 'other'
                        ? 'border-[#36135d] bg-purple-50 text-[#36135d]'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    Outside Colombo 1–15
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  {deliveryZoneType === 'colombo_1_15' ? (
                    <>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">Colombo Zone (01–15) *</label>
                      <select
                        required
                        value={
                          COLOMBO_1_TO_15_ZONES.find(
                            (z) => z.city.toLowerCase() === formData.shipping_city.trim().toLowerCase()
                          )?.city || 'Colombo 05'
                        }
                        onChange={(e) => {
                          const selected = COLOMBO_1_TO_15_ZONES.find((z) => z.city === e.target.value);
                          setFormData({
                            ...formData,
                            shipping_city: e.target.value,
                            shipping_postal_code: selected?.postalCode ?? formData.shipping_postal_code,
                          });
                        }}
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d] bg-white"
                      >
                        {COLOMBO_1_TO_15_ZONES.map((zone) => (
                          <option key={zone.postalCode} value={zone.city}>
                            {zone.city} — {zone.area} ({zone.postalCode})
                          </option>
                        ))}
                      </select>
                    </>
                  ) : (
                    <>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">City / Region *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Nugegoda, Kandy, Galle"
                        value={formData.shipping_city}
                        onChange={(e) => setFormData({ ...formData, shipping_city: e.target.value })}
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
                      />
                    </>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Postal Code (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. 00500"
                    value={formData.shipping_postal_code}
                    onChange={(e) => setFormData({ ...formData, shipping_postal_code: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
                  />
                </div>
              </div>

              {homeDeliveryFee === OUTSTATION_SHIPPING_FEE && subtotal >= FREE_SHIPPING_THRESHOLD && (
                <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  Free delivery on orders over Rs. 2,999 applies only within <strong>Colombo 1–15</strong>. Delivery to other areas is <strong>Rs. {OUTSTATION_SHIPPING_FEE}</strong>.
                </p>
              )}
            </div>
            </>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {isPickup ? 'Order Notes' : 'Delivery Notes / Instructions'}
              </label>
              <textarea
                rows={2}
                placeholder={isPickup ? 'e.g. Someone else will collect on my behalf' : 'e.g. Call before delivery, drop at gate'}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2 self-start space-y-6">
          {/* Step 2: Payment Method */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#36135d] text-white flex items-center justify-center text-xs">2</span>
                <span>Select Payment Method</span>
              </h2>
            </div>

            {/* Interactive Thyāga Gift Voucher Redemption Section */}
            {/* Enter in these fields must not submit the checkout form around them. */}
            <div
              id="thyaga-voucher"
              className="p-4 rounded-xl border border-gray-200 bg-gray-50/60 space-y-3 scroll-mt-24"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target instanceof HTMLInputElement) e.preventDefault();
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                  <Ticket className="w-4 h-4 text-[#a7144c]" />
                  <span>Thyāga Gift Voucher</span>
                </span>
                <span className="text-[10px] bg-purple-100 text-[#36135d] font-bold px-2 py-0.5 rounded-full uppercase">
                  Official GYF
                </span>
              </div>

              {/* Step: Already Applied */}
              {voucherStep === 'applied' && thyagaRedemption ? (
                <div className="p-3.5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-300 rounded-xl space-y-2 shadow-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                          <span>Thyāga Voucher Applied</span>
                          <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100/80 px-1.5 py-0.2 rounded">
                            {thyagaRedemption.voucherCode}
                          </span>
                        </div>
                        <div className="text-[11px] text-emerald-800">
                          Owner: <strong>{thyagaRedemption.ownerName}</strong>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCancelThyagaVoucher}
                      className="text-[11px] text-red-600 font-bold hover:underline shrink-0"
                    >
                      Release
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-emerald-200/60 font-semibold text-emerald-900">
                    <span>Deducted from Total:</span>
                    <span>- Rs. {thyagaRedemption.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              ) : appliedVoucher ? (
                <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{appliedVoucher.code} (-Rs. {voucherDiscount.toLocaleString()})</span>
                  </div>
                  <button
                    type="button"
                    onClick={removeVoucher}
                    className="text-red-600 font-bold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : voucherStep === 'details' && thyagaDetails ? (
                /* Step 2: Voucher Details & Amount Selection */
                <div className="p-3.5 bg-purple-50/70 border border-purple-200 rounded-xl space-y-3">
                  <div className="flex items-start justify-between gap-2 border-b border-purple-100 pb-2">
                    <div>
                      <div className="text-xs font-bold text-[#36135d]">{thyagaDetails.ownerName}</div>
                      <div className="text-[11px] text-gray-500">
                        Phone: <strong className="text-gray-700">{thyagaDetails.maskedPhone}</strong>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-gray-400 uppercase font-semibold">Voucher Balance</div>
                      <div className="text-xs font-black text-emerald-700">
                        Rs. {thyagaDetails.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                      Amount to Redeem (LKR):
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="number"
                        min="1"
                        max={Math.min(thyagaDetails.amount, subtotal + orderShippingFee)}
                        value={redeemAmountInput}
                        onChange={(e) => setRedeemAmountInput(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-white border border-gray-300 rounded-lg font-bold text-gray-900 focus:outline-hidden focus:border-[#36135d]"
                      />
                      <button
                        type="button"
                        onClick={() => setRedeemAmountInput(Math.min(thyagaDetails.amount, subtotal + orderShippingFee))}
                        className="text-[10px] font-bold text-[#36135d] hover:underline whitespace-nowrap px-1"
                      >
                        Max (Rs. {Math.min(thyagaDetails.amount, subtotal + orderShippingFee).toLocaleString()})
                      </button>
                    </div>
                  </div>

                  {voucherError && (
                    <p className="text-[11px] text-red-600 font-medium">{voucherError}</p>
                  )}

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isVoucherBusy}
                      onClick={handleInitiateRedemption}
                      className="flex-1 bg-[#36135d] hover:bg-[#a7144c] text-white py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      {isVoucherBusy ? (
                        <>
                          <Spinner className="w-3.5 h-3.5" />
                          <span>Sending OTP...</span>
                        </>
                      ) : (
                        <>
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>Send SMS OTP</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setVoucherStep('idle');
                        setThyagaDetails(null);
                        setVoucherError(null);
                      }}
                      className="px-3 py-2 text-xs font-semibold text-gray-500 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : voucherStep === 'otp' && thyagaRedemption ? (
                /* Step 3: SMS OTP Verification Form */
                <div className="p-3.5 bg-amber-50/70 border border-amber-300 rounded-xl space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950">
                      <KeyRound className="w-4 h-4 text-amber-600" />
                      <span>Enter 6-Digit SMS OTP</span>
                    </div>
                    <p className="text-[11px] text-amber-800 leading-tight">
                      A verification SMS has been sent to <strong>{thyagaRedemption.maskedPhone}</strong> to confirm redeeming Rs. {thyagaRedemption.amount.toLocaleString()}.
                    </p>
                  </div>

                  <div>
                    <input
                      type="text"
                      maxLength={6}
                      autoFocus
                      placeholder="• • • • • •"
                      value={otpValue}
                      onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                      className="w-full text-center tracking-[0.5em] font-mono text-lg font-bold py-2 bg-white border border-amber-300 rounded-lg text-gray-900 focus:outline-hidden focus:border-purple-600"
                    />
                  </div>

                  {voucherError && (
                    <p className="text-[11px] text-red-600 font-medium">{voucherError}</p>
                  )}

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isVoucherBusy || otpValue.length < 4}
                      onClick={handleVerifyOtp}
                      className="flex-1 bg-[#36135d] hover:bg-emerald-700 text-white py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      {isVoucherBusy ? (
                        <>
                          <Spinner className="w-3.5 h-3.5" />
                          <span>Verifying...</span>
                        </>
                      ) : (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Verify & Deduct</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={isVoucherBusy || resendCooldown > 0}
                      onClick={handleResendOtp}
                      className="px-2.5 py-2 text-[11px] font-semibold text-purple-900 hover:underline disabled:text-gray-400 whitespace-nowrap"
                    >
                      {resendCooldown > 0 ? `Resend (${resendCooldown}s)` : 'Resend OTP'}
                    </button>
                  </div>

                  <div className="text-center pt-0.5">
                    <button
                      type="button"
                      onClick={() => setVoucherStep('details')}
                      className="text-[11px] text-gray-500 hover:text-gray-800 underline"
                    >
                      Change Amount
                    </button>
                  </div>
                </div>
              ) : (
                /* Step 1: Voucher Code Input Form */
                <div className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      id="thyaga-voucher-code"
                      type="text"
                      aria-label="Thyāga gift voucher code"
                      placeholder="e.g. TYG82947192"
                      value={voucherCodeInput}
                      onChange={(e) => setVoucherCodeInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') void handleCheckVoucher(e);
                      }}
                      className="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-lg uppercase font-semibold focus:outline-hidden focus:border-[#36135d]"
                    />
                    <button
                      type="button"
                      onClick={handleCheckVoucher}
                      disabled={isVoucherBusy || !voucherCodeInput.trim()}
                      className="bg-[#36135d] text-white px-3 py-1.5 rounded-lg text-xs font-bold transition hover:bg-[#a7144c] disabled:opacity-50 flex items-center gap-1 cursor-pointer"
                    >
                      {isVoucherBusy ? <Spinner className="w-3 h-3" /> : null}
                      <span>Redeem</span>
                    </button>
                  </div>
                  {voucherError && (
                    <p className="text-[11px] font-medium text-red-600">{voucherError}</p>
                  )}
                  {voucherMessage && (
                    <p className={`text-[11px] font-medium ${voucherMessage.isError ? 'text-red-600' : 'text-emerald-700'}`}>
                      {voucherMessage.text}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-3">
              {/* If voucher fully covers the total */}
              {effectiveTotal === 0 && (thyagaRedemption || appliedVoucher) ? (
                <div className="p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50/70 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Order 100% Covered by Thyāga Gift Voucher</span>
                  </div>
                  <p className="text-[11px] text-emerald-800 leading-relaxed">
                    Your redeemed voucher balance covers the whole order, so no card payment is needed.
                  </p>
                </div>
              ) : (
                <>
                  {/* Option 1: Cash on Delivery, or Pay at Store for pickup */}
                  {cashOffered && (
                  <label
                    className={`flex items-start gap-3 p-3.5 rounded-xl border-2 transition cursor-pointer ${
                      paymentMethod === 'cod' ? 'border-[#36135d] bg-purple-50/50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment_method"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, payment_method: 'cod' })}
                      className="mt-0.5 text-[#36135d] focus:ring-[#36135d]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-900">{isPickup ? 'Pay at Store' : 'Cash on Delivery (COD)'}</span>
                        {effectiveDiscount > 0 && (
                          <span className="text-[11px] font-bold text-purple-900 bg-purple-100 px-2 py-0.5 rounded">
                            Pay Rs. {effectiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        {isPickup ? 'Pay when you collect your order at the store.' : 'Pay remaining cash upon safe delivery to your doorstep.'}
                      </p>
                    </div>
                  </label>
                  )}

                  {noPaymentOptionForDelivery && (
                    <div className="p-4 rounded-xl border-2 border-amber-300 bg-amber-50 text-[11px] text-amber-900 leading-relaxed space-y-1">
                      <p className="text-xs font-bold">Card payment is not available right now</p>
                      <p>{noPaymentOptionMessage}</p>
                    </div>
                  )}

                  {/* Option 2: Card Payment (WebXpay) */}
                  {cardPaymentsEnabled && (
                  <label
                    className={`flex items-start gap-3 p-3.5 rounded-xl border-2 transition cursor-pointer ${
                      paymentMethod === 'card' ? 'border-[#36135d] bg-purple-50/50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment_method"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setFormData({ ...formData, payment_method: 'card' })}
                      className="mt-0.5 text-[#36135d] focus:ring-[#36135d]"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="text-xs font-bold text-gray-900">
                          Credit / Debit Card (WebXpay Gateway)
                        </span>
                        <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded border border-gray-200/60">
                          <img src={getAssetUrl('/payments/visa.svg')} alt="Visa" className="h-3 object-contain" />
                          <img src={getAssetUrl('/payments/mastercard.svg')} alt="Mastercard" className="h-3 object-contain" />
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        Secure online transaction via official WebXpay gateway.
                        {effectiveDiscount > 0 && (
                          <strong className="text-purple-900 font-semibold block mt-0.5">
                            Charges only remaining balance: Rs. {effectiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </strong>
                        )}
                      </p>
                    </div>
                  </label>
                  )}

                  {/* Option 3: Cash / Bank Transfer (Mention Product for Concierge Purchase) */}
                  {SHOW_BANK_TRANSFER && (
                    <div
                      className={`rounded-xl border-2 transition ${
                        paymentMethod === 'cash_transfer'
                          ? 'border-[#36135d] bg-purple-50/40'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <label className="flex items-start gap-3 p-3.5 cursor-pointer">
                        <input
                          type="radio"
                          name="payment_method"
                          value="cash_transfer"
                          checked={paymentMethod === 'cash_transfer'}
                          onChange={() => setFormData({ ...formData, payment_method: 'cash_transfer' })}
                          className="mt-0.5 text-[#36135d] focus:ring-[#36135d]"
                        />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-xs font-bold text-gray-900">
                              Cash / Bank Transfer (Mention Product)
                            </span>
                            <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded border border-gray-200/60">
                              <img src={getAssetUrl('/payments/bank-transfer.svg')} alt="Bank Transfer" className="h-3.5 object-contain" />
                            </div>
                          </div>
                          <p className="text-[11px] text-gray-500 mt-0.5">
                            Pay via cash or bank transfer mentioning the product name, and our team will purchase and arrange delivery for you.
                          </p>
                        </div>
                      </label>

                      {paymentMethod === 'cash_transfer' && (
                        <div className="px-3.5 pb-3.5 pt-1 space-y-2.5 text-[11px]">
                          <div className="bg-white border border-purple-200/80 rounded-lg p-3 space-y-2 text-gray-700">
                            <p className="font-bold text-[#36135d]">
                              How Cash / Bank Transfer Works
                            </p>
                            <p className="leading-relaxed">
                              Please transfer{' '}
                              <strong className="text-gray-900">
                                Rs. {effectiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                              </strong>{' '}
                              and include the product name in your payment remarks/reference so we can purchase it for you right away:
                            </p>
                            <div className="bg-purple-50/80 border border-purple-100 rounded-md px-2.5 py-1.5 font-semibold text-[#36135d]">
                              Product(s): {items.map((item) => item.product.name).join(', ')}
                            </div>

                            {(bankDetails.bank_name || bankDetails.account_number) && (
                              <div className="bg-gray-50 border border-gray-200 rounded-md p-2.5 space-y-0.5 text-gray-800">
                                {bankDetails.bank_name && (
                                  <div><strong>Bank:</strong> {bankDetails.bank_name}{bankDetails.branch ? ` (${bankDetails.branch})` : ''}</div>
                                )}
                                {bankDetails.account_name && (
                                  <div><strong>Account Name:</strong> {bankDetails.account_name}</div>
                                )}
                                {bankDetails.account_number && (
                                  <div><strong>Account Number:</strong> <span className="font-mono font-bold">{bankDetails.account_number}</span></div>
                                )}
                              </div>
                            )}

                            <p className="text-gray-600 leading-relaxed">
                              Share your transfer receipt/slip via WhatsApp on{' '}
                              <strong className="text-gray-900">{bankDetails.whatsapp || '+94 70 685 0414'}</strong>{' '}
                              or email <strong className="text-gray-900">{bankDetails.email || 'mall@thyaga.lk'}</strong>.
                            </p>
                          </div>

                          <div>
                            <label className="block font-semibold text-gray-700 mb-1">
                              Transfer Reference / Depositor Note (Optional)
                            </label>
                            <input
                              type="text"
                              maxLength={160}
                              placeholder="e.g. Ref #482910 - Product name"
                              value={transferReference}
                              onChange={(e) => setTransferReference(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs focus:outline-hidden focus:border-[#36135d]"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          {hasUnavailableItems && !error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>Some items in your order are marked in red. Remove or adjust them to place your order.</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || hasUnavailableItems || noPaymentOptionForDelivery}
            className="w-full bg-[#a7144c] hover:bg-[#8c0f3f] text-white py-4 rounded-xl font-black text-sm uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Spinner className="w-4 h-4" />
                <span>
                  {paymentMethod === 'card'
                    ? 'Connecting to WebXpay...'
                    : 'Processing Order...'}
                </span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>
                  {effectiveTotal === 0
                    ? 'Place Order (Fully Paid by Voucher)'
                    : noPaymentOptionForDelivery
                    ? 'Card Payment Unavailable'
                    : paymentMethod === 'card'
                    ? `Proceed to WebXpay (Rs. ${effectiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })})`
                    : paymentMethod === 'cash_transfer'
                    ? `Confirm Cash Transfer Order (Rs. ${effectiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })})`
                    : `Place Order (Rs. ${effectiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })})`}
                </span>
              </>
            )}
          </button>

          {/* Trust Guarantees */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-xs text-gray-600 space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Safe & Secure 256-bit encrypted checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#36135d]" />
              <span>Official islandwide delivery via tracked courier</span>
            </div>
          </div>
          </div>

        {/* Order Summary */}
        <aside className="lg:col-span-5 lg:col-start-8 lg:row-start-1 self-start space-y-5">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
              Order Summary ({items.length} items)
            </h3>

            {/* Item list */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-4">
              {items.map((item) => {
                const problem = cartLineProblem(item);
                return (
                <div key={item.product.id} className="flex gap-3 text-xs">
                  <div className="relative w-12 h-12 bg-gray-100 rounded-md overflow-hidden shrink-0 border border-gray-200">
                    <Image
                      src={getAssetUrl(item.product.primary_image || 'https://placehold.co/100x100/f3f4f6/36135d?text=Item')}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 line-clamp-1">{item.product.name}</h4>
                    <div className="mt-1 flex items-center gap-2">
                      {/* Quantity stepper, kept between the product's minimum and the stock left */}
                      <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          disabled={isSubmitting || item.quantity <= minimumQuantity(item.product)}
                          className="p-1 hover:bg-gray-100 text-gray-600 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-semibold text-gray-800 min-w-7 text-center" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          disabled={isSubmitting || item.quantity >= item.product.stock_quantity}
                          className="p-1 hover:bg-gray-100 text-gray-600 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                          aria-label={`Increase quantity of ${item.product.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        disabled={isSubmitting}
                        className="p-1 text-gray-400 hover:text-red-600 transition cursor-pointer disabled:opacity-30"
                        aria-label={`Remove ${item.product.name}`}
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {problem && (
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 font-bold text-red-600">
                        <span>{problem}</span>
                        {problem === 'Out of stock' ? (
                          <button type="button" onClick={() => removeFromCart(item.product.id)} className="underline cursor-pointer">
                            Remove
                          </button>
                        ) : (
                          <button type="button" onClick={openDrawer} className="underline cursor-pointer">
                            Change quantity
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="font-bold text-gray-800">
                    Rs. {(item.unitPrice * item.quantity).toLocaleString()}
                  </span>
                </div>
                );
              })}
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-2 text-xs pt-3 border-t border-gray-100 text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">
                  Rs. {subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {effectiveDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Thyāga Voucher Discount</span>
                  <span>- Rs. {effectiveDiscount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>{isPickup ? 'Store Pickup' : 'Delivery Fee'}</span>
                {orderShippingFee === 0 ? (
                  <span className="font-bold text-emerald-600 uppercase">{isPickup ? 'FREE' : 'FREE DELIVERY'}</span>
                ) : (
                  <span className="font-semibold text-gray-900">
                    Rs. {orderShippingFee.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                )}
              </div>

              <div className="flex justify-between text-base font-black text-gray-900 pt-3 border-t border-gray-200">
                <span>Total Amount</span>
                <span className="text-[#36135d]">
                  Rs. {effectiveTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

        </aside>
      </form>
    </div>
  );
}
