'use client';

import React, { useEffect, useState } from 'react';
import {
  ShoppingBag,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Truck,
  Package,
  X,
  Eye,
  FileText,
  Printer,
  Send,
  Mail,
  Trash2,
  AlertTriangle,
  RotateCcw,
  Ticket,
} from 'lucide-react';
import Pagination from '@/components/admin/Pagination';
import { api } from '@/services/api';
import { Order, OrderMerchantDispatch } from '@/types';
import { getPaymentStatusMeta, PAYMENT_STATUS_OPTIONS } from '@/utils/paymentStatus';
import { paymentMethodLabel } from '@/utils/paymentMethods';
import OrderNumberModal from '@/components/admin/OrderNumberModal';
import MerchantWaybillModal from '@/components/admin/MerchantWaybillModal';
import DeliveryNoteModal from '@/components/admin/DeliveryNoteModal';
import Spinner from '@/components/common/Spinner';
import BrandLoader from '@/components/common/BrandLoader';

const ORDER_STATUS_OPTIONS: Array<{
  value: Order['order_status'];
  label: string;
  accentClass: string;
  headerClass: string;
}> = [
  {
    value: 'pending',
    label: 'Pending',
    accentClass: 'accent-amber-600 focus:ring-amber-500',
    headerClass: 'text-amber-700',
  },
  {
    value: 'processing',
    label: 'Processing',
    accentClass: 'accent-purple-700 focus:ring-purple-600',
    headerClass: 'text-purple-700',
  },
  {
    value: 'shipped',
    label: 'Shipped',
    accentClass: 'accent-blue-600 focus:ring-blue-500',
    headerClass: 'text-blue-700',
  },
  {
    value: 'delivered',
    label: 'Delivered',
    accentClass: 'accent-emerald-600 focus:ring-emerald-500',
    headerClass: 'text-emerald-700',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    accentClass: 'accent-red-600 focus:ring-red-500',
    headerClass: 'text-red-700',
  },
];

function hasReversibleVoucher(order: Order | null | undefined): boolean {
  return Boolean(order?.voucher_redemption_id) && order?.voucher_hold?.status !== 'released';
}

interface MerchantGroupItem {
  productName: string;
  quantity: number;
  sku: string | null;
  unitCost: number | null;
  lineCostTotal: number | null;
}

interface MerchantOrderGroup {
  key: string;
  id: number | null;
  name: string;
  code: string | null;
  email: string;
  items: MerchantGroupItem[];
  itemSummary: string[];
  totalUnits: number;
  costTotal: number;
  hasAllCosts: boolean;
  dispatch: OrderMerchantDispatch | null;
}

/** Same grouping as the waybills: one entry per merchant, items without one together, with cost totals. */
function groupItemsByMerchant(order: Order | null): MerchantOrderGroup[] {
  const groups = new Map<string, MerchantOrderGroup>();
  const dispatches = order?.merchant_dispatches ?? [];

  order?.items?.forEach((item) => {
    const merchant = item.product?.merchant;
    const id = merchant?.id ?? null;
    const key = id !== null ? String(id) : 'direct';

    const rawCost = item.product?.cost_price;
    const unitCost = rawCost !== undefined && rawCost !== null && rawCost !== '' ? Number(rawCost) : null;
    const validUnitCost = unitCost !== null && !Number.isNaN(unitCost) ? unitCost : null;
    const lineCostTotal = validUnitCost !== null ? validUnitCost * item.quantity : null;

    let group = groups.get(key);
    if (!group) {
      const dispatch = dispatches.find((d) => (d.merchant_id ?? null) === id) ?? null;
      group = {
        key,
        id,
        name: merchant?.name ?? 'Thyaga In-House / Direct',
        code: merchant?.code ?? null,
        email: merchant?.email ?? '',
        items: [],
        itemSummary: [],
        totalUnits: 0,
        costTotal: 0,
        hasAllCosts: true,
        dispatch,
      };
      groups.set(key, group);
    }

    group.items.push({
      productName: item.product_name,
      quantity: item.quantity,
      sku: item.product?.sku ?? null,
      unitCost: validUnitCost,
      lineCostTotal,
    });
    group.itemSummary.push(`${item.product_name} ×${item.quantity}`);
    group.totalUnits += item.quantity;

    if (lineCostTotal === null) {
      group.hasAllCosts = false;
    } else {
      group.costTotal += lineCostTotal;
    }
  });

  return Array.from(groups.values());
}

/** A date as YYYY-MM-DD in the admin's own time zone, for date inputs. */
function toDateInputValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState<string>('');
  /** Order date range as YYYY-MM-DD; empty means no limit on that side. */
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Selected Order for Modal View / Dedicated Send Waybill Modal
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [dispatchOrder, setDispatchOrder] = useState<Order | null>(null);
  const [waybillOrder, setWaybillOrder] = useState<{ id: number; order_number: string; merchantId?: number | null } | null>(null);
  const [deliveryNoteOrder, setDeliveryNoteOrder] = useState<{ id: number; order_number: string } | null>(null);
  const [showOrderNumbers, setShowOrderNumbers] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [paymentUpdating, setPaymentUpdating] = useState(false);
  const [updatingOrderIds, setUpdatingOrderIds] = useState<Record<number, boolean>>({});
  const [selectedOrderIds, setSelectedOrderIds] = useState<number[]>([]);
  const [bulkStatus, setBulkStatus] = useState<Order['order_status']>('processing');
  const [bulkUpdating, setBulkUpdating] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [deleteTargetOrder, setDeleteTargetOrder] = useState<Order | null>(null);
  const [deletingOrder, setDeletingOrder] = useState(false);
  const [deleteReverseVoucher, setDeleteReverseVoucher] = useState(true);
  const [reversingVoucher, setReversingVoucher] = useState(false);
  const [confirmReverseInline, setConfirmReverseInline] = useState(false);
  const [voucherReverseReason, setVoucherReverseReason] = useState('');
  const [voucherError, setVoucherError] = useState<string | null>(null);
  const [cancelVoucherPrompt, setCancelVoucherPrompt] = useState<Order | null>(null);
  const [cancellingWithVoucher, setCancellingWithVoucher] = useState(false);
  const [selectedMerchantKeys, setSelectedMerchantKeys] = useState<string[]>([]);
  const [merchantEmails, setMerchantEmails] = useState<Record<string, string>>({});
  const [sendingMerchants, setSendingMerchants] = useState(false);
  const [dispatchFeedback, setDispatchFeedback] = useState<string | null>(null);
  const [dispatchError, setDispatchError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const merchantGroups = groupItemsByMerchant(activeOrder);

  const initMerchantSelection = (ord: Order) => {
    setDispatchFeedback(null);
    setDispatchError(null);
    const groups = groupItemsByMerchant(ord);
    setSelectedMerchantKeys(groups.filter((g) => !g.dispatch).map((g) => g.key));
    const initialEmails: Record<string, string> = {};
    groups.forEach((g) => {
      initialEmails[g.key] = g.dispatch?.recipient_email || g.email || '';
    });
    setMerchantEmails(initialEmails);
  };

  const openOrderModal = (ord: Order) => {
    setDispatchOrder(null);
    setActiveOrder(ord);
    setConfirmReverseInline(false);
    setVoucherReverseReason('');
    setVoucherError(null);
    initMerchantSelection(ord);
  };

  const openDeleteModal = (ord: Order) => {
    setDeleteTargetOrder(ord);
    setDeleteReverseVoucher(hasReversibleVoucher(ord));
  };

  const applyUpdatedOrder = (updated: Order) => {
    setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
    setActiveOrder((prev) => (prev && prev.id === updated.id ? updated : prev));
    setDispatchOrder((prev) => (prev && prev.id === updated.id ? updated : prev));
  };

  const openDispatchModal = (ord: Order) => {
    setActiveOrder(null);
    setDispatchOrder(ord);
    initMerchantSelection(ord);
  };

  const toggleMerchantSelection = (key: string) => {
    setDispatchError(null);
    setSelectedMerchantKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleSendToMerchants = async (targetOrder: Order | null) => {
    if (!targetOrder || selectedMerchantKeys.length === 0) return;
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    const groups = groupItemsByMerchant(targetOrder);
    const missingEmailGroup = groups.find(
      (g) => selectedMerchantKeys.includes(g.key) && !(merchantEmails[g.key] || g.email || '').trim()
    );
    if (missingEmailGroup) {
      setDispatchError(`Please enter a valid email address for ${missingEmailGroup.name}.`);
      return;
    }

    const emailsPayload: Record<string, string> = {};
    selectedMerchantKeys.forEach((key) => {
      const val = (merchantEmails[key] || '').trim();
      if (val) emailsPayload[key] = val;
    });

    setSendingMerchants(true);
    setDispatchError(null);
    setDispatchFeedback(null);
    try {
      const res = await api.sendAdminOrderToMerchants(token, targetOrder.id, {
        merchant_keys: selectedMerchantKeys,
        emails: emailsPayload,
      });

      if (res.success) {
        const updatedDispatches = res.data.merchant_dispatches;
        setActiveOrder((prev) =>
          prev && prev.id === targetOrder.id ? { ...prev, merchant_dispatches: updatedDispatches } : prev
        );
        setDispatchOrder((prev) =>
          prev && prev.id === targetOrder.id ? { ...prev, merchant_dispatches: updatedDispatches } : prev
        );
        setOrders((prev) =>
          prev.map((o) => (o.id === targetOrder.id ? { ...o, merchant_dispatches: updatedDispatches } : o))
        );
        setSelectedMerchantKeys([]);
        setDispatchFeedback(res.message);
        showFeedbackMessage(res.message);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send order to selected merchants.';
      setDispatchError(message);
    } finally {
      setSendingMerchants(false);
    }
  };

  const fetchOrders = async (page = 1, searchTerm = search) => {
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setIsLoading(true);
    try {
      const res = await api.getAdminOrders(token, {
        page,
        status: selectedStatus || undefined,
        payment_status: selectedPaymentStatus || undefined,
        search: searchTerm || undefined,
        date_from: dateFrom || undefined,
        date_to: dateTo || undefined,
      });

      if (res.success) {
        setOrders(res.data);
        setPagination(res.pagination);
        setSelectedOrderIds([]);
      }
    } catch {
      // error handling
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('thyaga_admin_token') : null;
    if (!token) return;

    const stored = localStorage.getItem('thyaga_admin_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as { role?: string };
        setIsSuperAdmin(parsed?.role === 'super_admin');
      } catch {
        // ignore invalid stored payload
      }
    }

    let cancelled = false;
    api.getAdminMe(token)
      .then((res) => {
        if (!cancelled && res.success && res.admin) {
          setIsSuperAdmin(res.admin.role === 'super_admin');
        }
      })
      .catch(() => {
        // layout handles session redirect
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // "Manage the order" in the new-order email links here with ?search=<order number>
    const linkedOrder = new URLSearchParams(window.location.search).get('search');
    if (linkedOrder && !search) {
      setSearch(linkedOrder);
      fetchOrders(1, linkedOrder);
      window.history.replaceState(null, '', window.location.pathname);
      return;
    }
    fetchOrders(1);
  }, [selectedStatus, selectedPaymentStatus, dateFrom, dateTo]);

  /** Sets the date range to a quick choice, counted back from today. */
  const applyDatePreset = (preset: 'today' | 'week' | 'month') => {
    const today = new Date();
    const start = new Date(today);
    if (preset === 'week') start.setDate(today.getDate() - 6);
    if (preset === 'month') start.setDate(1);
    setDateFrom(toDateInputValue(start));
    setDateTo(toDateInputValue(today));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrders(1);
  };

  const showFeedbackMessage = (msg: string) => {
    setErrorMsg(null);
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!activeOrder) return;
    if (newStatus === 'cancelled' && hasReversibleVoucher(activeOrder)) {
      setCancelVoucherPrompt(activeOrder);
      return;
    }

    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setStatusUpdating(true);
    try {
      const res = await api.updateAdminOrderStatus(token, activeOrder.id, newStatus);
      if (res.success) {
        setActiveOrder((prev) =>
          prev ? { ...prev, order_status: res.data.order_status } : res.data
        );
        setOrders((prev) =>
          prev.map((o) => (o.id === activeOrder.id ? { ...o, order_status: res.data.order_status } : o))
        );
        showFeedbackMessage(`Order #${activeOrder.order_number} status changed to ${newStatus.toUpperCase()}`);
        if (selectedStatus && selectedStatus !== newStatus) {
          fetchOrders(pagination.current_page);
        }
      }
    } catch {
      setErrorMsg('Could not update order status. Please try again.');
    } finally {
      setStatusUpdating(false);
    }
  };

  const handlePaymentStatusChange = async (newPaymentStatus: Order['payment_status']) => {
    if (!activeOrder || activeOrder.payment_status === newPaymentStatus) return;

    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setPaymentUpdating(true);
    try {
      const res = await api.updateAdminOrderStatus(token, activeOrder.id, undefined, {
        payment_status: newPaymentStatus,
      });
      if (res.success) {
        applyUpdatedOrder(res.data);
        const label = getPaymentStatusMeta(res.data.payment_status).label;
        showFeedbackMessage(`Order #${activeOrder.order_number} marked as ${label}`);
        if (selectedPaymentStatus && selectedPaymentStatus !== res.data.payment_status) {
          fetchOrders(pagination.current_page);
        }
      }
    } catch {
      setErrorMsg('Could not update payment status. Please try again.');
    } finally {
      setPaymentUpdating(false);
    }
  };

  const handleInlineStatusChange = async (order: Order, newStatus: Order['order_status']) => {
    if (order.order_status === newStatus || updatingOrderIds[order.id]) {
      return;
    }

    if (newStatus === 'cancelled' && hasReversibleVoucher(order)) {
      setCancelVoucherPrompt(order);
      return;
    }

    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    const previousStatus = order.order_status;

    setUpdatingOrderIds((prev) => ({ ...prev, [order.id]: true }));
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, order_status: newStatus } : o))
    );
    if (activeOrder?.id === order.id) {
      setActiveOrder((prev) => (prev ? { ...prev, order_status: newStatus } : null));
    }

    try {
      const res = await api.updateAdminOrderStatus(token, order.id, newStatus);
      if (res.success) {
        const confirmedStatus = res.data.order_status;
        setOrders((prev) =>
          prev.map((o) => (o.id === order.id ? { ...o, order_status: confirmedStatus } : o))
        );
        if (activeOrder?.id === order.id) {
          setActiveOrder((prev) => (prev ? { ...prev, order_status: confirmedStatus } : null));
        }
        showFeedbackMessage(`Order #${order.order_number} updated to ${confirmedStatus.toUpperCase()}`);
        if (selectedStatus && selectedStatus !== confirmedStatus) {
          fetchOrders(pagination.current_page);
        }
      } else {
        throw new Error('Failed to update status');
      }
    } catch {
      setOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, order_status: previousStatus } : o))
      );
      if (activeOrder?.id === order.id) {
        setActiveOrder((prev) => (prev ? { ...prev, order_status: previousStatus } : null));
      }
      setErrorMsg(`Could not update Order #${order.order_number} status.`);
    } finally {
      setUpdatingOrderIds((prev) => {
        const next = { ...prev };
        delete next[order.id];
        return next;
      });
    }
  };

  const allPageSelected = orders.length > 0 && orders.every((o) => selectedOrderIds.includes(o.id));

  const toggleSelectAllOnPage = () => {
    setSelectedOrderIds(allPageSelected ? [] : orders.map((o) => o.id));
  };

  const toggleOrderSelection = (orderId: number) => {
    setSelectedOrderIds((prev) =>
      prev.includes(orderId) ? prev.filter((id) => id !== orderId) : [...prev, orderId]
    );
  };

  const handleBulkStatusApply = async () => {
    if (selectedOrderIds.length === 0 || bulkUpdating) return;
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setBulkUpdating(true);
    setErrorMsg(null);
    try {
      const res = await api.bulkUpdateAdminOrderStatus(token, selectedOrderIds, bulkStatus);
      if (res.success) {
        const updatedSet = new Set(res.data.order_ids);
        const confirmedStatus = res.data.order_status;
        setOrders((prev) =>
          prev.map((o) => (updatedSet.has(o.id) ? { ...o, order_status: confirmedStatus } : o))
        );
        if (activeOrder && updatedSet.has(activeOrder.id)) {
          setActiveOrder((prev) => (prev ? { ...prev, order_status: confirmedStatus } : null));
        }
        setSelectedOrderIds([]);
        showFeedbackMessage(res.message);
        if (selectedStatus && selectedStatus !== confirmedStatus) {
          fetchOrders(pagination.current_page);
        }
      } else {
        setErrorMsg('Could not apply bulk status update. Please try again.');
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not apply bulk status update. Please try again.');
    } finally {
      setBulkUpdating(false);
    }
  };

  const handleReverseVoucher = async (targetOrder: Order) => {
    if (reversingVoucher) return;
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setReversingVoucher(true);
    setVoucherError(null);
    setErrorMsg(null);
    try {
      const res = await api.reverseAdminOrderVoucher(
        token,
        targetOrder.id,
        voucherReverseReason.trim() || undefined
      );
      if (res.success) {
        applyUpdatedOrder(res.data);
        setConfirmReverseInline(false);
        setVoucherReverseReason('');
        showFeedbackMessage(res.message);
      } else {
        setVoucherError(res.message || 'Could not reverse voucher redemption.');
      }
    } catch (err: unknown) {
      setVoucherError(err instanceof Error ? err.message : 'Failed to reverse Thyāga voucher.');
    } finally {
      setReversingVoucher(false);
    }
  };

  const handleCancelOrderWithChoice = async (reverseVoucher: boolean) => {
    if (!cancelVoucherPrompt || cancellingWithVoucher) return;
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setCancellingWithVoucher(true);
    setErrorMsg(null);
    try {
      const res = await api.updateAdminOrderStatus(token, cancelVoucherPrompt.id, 'cancelled', {
        reverse_voucher: reverseVoucher,
      });
      if (res.success) {
        applyUpdatedOrder(res.data);
        setCancelVoucherPrompt(null);
        showFeedbackMessage(res.message);
        if (selectedStatus && selectedStatus !== 'cancelled') {
          fetchOrders(pagination.current_page);
        }
      } else {
        setErrorMsg(res.message || 'Could not cancel order.');
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not cancel order.');
      setCancelVoucherPrompt(null);
    } finally {
      setCancellingWithVoucher(false);
    }
  };

  const handleConfirmDeleteOrder = async () => {
    if (!deleteTargetOrder || deletingOrder || !isSuperAdmin) return;
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setDeletingOrder(true);
    setErrorMsg(null);
    const targetId = deleteTargetOrder.id;
    const remainingOnPage = orders.length - 1;
    const shouldReverseVoucher = hasReversibleVoucher(deleteTargetOrder) && deleteReverseVoucher;

    try {
      const res = await api.deleteAdminOrder(token, targetId, {
        reverse_voucher: shouldReverseVoucher,
      });
      if (res.success) {
        setOrders((prev) => prev.filter((o) => o.id !== targetId));
        setSelectedOrderIds((prev) => prev.filter((id) => id !== targetId));
        setPagination((prev) => ({ ...prev, total: Math.max(0, prev.total - 1) }));
        if (activeOrder?.id === targetId) setActiveOrder(null);
        if (dispatchOrder?.id === targetId) setDispatchOrder(null);
        setDeleteTargetOrder(null);
        showFeedbackMessage(res.message);

        if (remainingOnPage === 0 && pagination.current_page > 1) {
          fetchOrders(pagination.current_page - 1);
        }
      } else {
        setErrorMsg('Could not delete the order. Please try again.');
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete the order.');
    } finally {
      setDeletingOrder(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className={`space-y-6 ${deliveryNoteOrder || waybillOrder ? 'print:hidden' : ''}`}>
      {/* Title */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Order Fulfillment</h1>
          <p className="text-xs text-gray-500">Track and dispatch customer orders across Sri Lanka</p>
        </div>
        <button
          type="button"
          onClick={() => setShowOrderNumbers(true)}
          className="px-4 py-2 rounded-lg border border-purple-200 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] text-xs font-bold transition cursor-pointer"
        >
          Order numbers
        </button>
      </div>

      {feedback && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl font-semibold flex items-center justify-between gap-2">
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-red-500 hover:text-red-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-xl border border-gray-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <form onSubmit={handleSearch} className="flex-1 max-w-md flex gap-2">
          <input
            type="text"
            placeholder="Search by order number, customer or voucher number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
          />
          <button
            type="submit"
            className="bg-gray-100 hover:bg-[#36135d] hover:text-white px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden"
            >
              <option value="">All Orders</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-500">Date:</span>
            <input
              type="date"
              aria-label="Orders from"
              value={dateFrom}
              max={dateTo || undefined}
              onChange={(e) => setDateFrom(e.target.value)}
              className="bg-gray-50 border border-gray-200 text-xs rounded-lg px-2 py-1.5 focus:outline-hidden focus:border-[#36135d]"
            />
            <span className="text-xs text-gray-400">to</span>
            <input
              type="date"
              aria-label="Orders to"
              value={dateTo}
              min={dateFrom || undefined}
              onChange={(e) => setDateTo(e.target.value)}
              className="bg-gray-50 border border-gray-200 text-xs rounded-lg px-2 py-1.5 focus:outline-hidden focus:border-[#36135d]"
            />
            {(
              [
                ['today', 'Today'],
                ['week', 'Last 7 days'],
                ['month', 'This month'],
              ] as const
            ).map(([preset, label]) => (
              <button
                key={preset}
                type="button"
                onClick={() => applyDatePreset(preset)}
                className="text-[11px] font-semibold text-gray-600 bg-gray-50 border border-gray-200 hover:border-[#36135d] hover:text-[#36135d] rounded-lg px-2 py-1.5 cursor-pointer"
              >
                {label}
              </button>
            ))}
            {(dateFrom || dateTo) && (
              <button
                type="button"
                onClick={() => {
                  setDateFrom('');
                  setDateTo('');
                }}
                className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
              >
                Clear dates
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Payment:</span>
            <select
              value={selectedPaymentStatus}
              onChange={(e) => setSelectedPaymentStatus(e.target.value)}
              className="bg-gray-50 border border-gray-200 text-xs rounded-lg px-3 py-2 focus:outline-hidden"
            >
              <option value="">All Payments</option>
              {PAYMENT_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Selection Action Bar */}
      {selectedOrderIds.length > 0 && (
        <div className="bg-purple-50 border border-purple-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#36135d]">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {selectedOrderIds.length} order{selectedOrderIds.length === 1 ? '' : 's'} selected
              </span>
            </span>
            <button
              type="button"
              onClick={() => setSelectedOrderIds([])}
              disabled={bulkUpdating}
              className="text-gray-500 hover:text-gray-800 underline font-medium cursor-pointer disabled:opacity-50"
            >
              Clear selection
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="bulk-order-status" className="text-xs font-semibold text-gray-700">
              Set status to:
            </label>
            <select
              id="bulk-order-status"
              value={bulkStatus}
              onChange={(e) => setBulkStatus(e.target.value as Order['order_status'])}
              disabled={bulkUpdating}
              className="bg-white border border-purple-200 text-xs font-semibold text-gray-800 rounded-lg px-3 py-1.5 focus:outline-hidden focus:border-[#36135d]"
            >
              {ORDER_STATUS_OPTIONS.map((st) => (
                <option key={st.value} value={st.value}>
                  {st.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleBulkStatusApply}
              disabled={bulkUpdating}
              className="bg-[#36135d] hover:bg-[#4c1c82] disabled:opacity-60 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-xs"
            >
              {bulkUpdating && <Spinner className="w-3.5 h-3.5" />}
              <span>{bulkUpdating ? 'Applying...' : 'Apply Status'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-16 flex flex-col items-center justify-center text-gray-400">
              <BrandLoader className="mb-2" />
              <span className="text-xs font-semibold">Loading orders...</span>
            </div>
          ) : orders.length === 0 ? (
            <div className="p-16 text-center text-xs text-gray-400">
              No orders found.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100">
                <tr>
                  <th className="p-3 w-10 text-center">
                    <input
                      type="checkbox"
                      checked={allPageSelected}
                      onChange={toggleSelectAllOnPage}
                      aria-label="Select all orders on this page"
                      title="Select all on this page"
                      className="w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer"
                    />
                  </th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Order Number</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Destination</th>
                  <th className="p-3">Total Amount</th>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Status</th>
                  {ORDER_STATUS_OPTIONS.map((st) => (
                    <th key={st.value} className={`px-2 py-3 text-center whitespace-nowrap ${st.headerClass}`}>
                      {st.label}
                    </th>
                  ))}
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((ord) => {
                  const isRowUpdating = Boolean(updatingOrderIds[ord.id]);
                  const isSelected = selectedOrderIds.includes(ord.id);
                  return (
                    <tr
                      key={ord.id}
                      className={`transition ${
                        isSelected ? 'bg-purple-50/50 hover:bg-purple-50/70' : 'hover:bg-gray-50/50'
                      }`}
                    >
                      <td className="p-3 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          disabled={bulkUpdating}
                          onChange={() => toggleOrderSelection(ord.id)}
                          aria-label={`Select order ${ord.order_number}`}
                          className="w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer disabled:opacity-50"
                        />
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        <div className="font-semibold text-gray-900">
                          {new Date(ord.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </div>
                        <div className="text-[10px] text-gray-400">
                          {new Date(ord.created_at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                        </div>
                      </td>
                      <td className="p-3 font-bold text-[#36135d] whitespace-nowrap">{ord.order_number}</td>
                      <td className="p-3">
                        <div className="font-semibold text-gray-900">{ord.customer_name}</div>
                        <div className="text-[10px] text-gray-400">{ord.customer_phone}</div>
                      </td>
                      <td className="p-3 text-gray-600">
                        {ord.delivery_method === 'pickup' ? (
                          <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800 whitespace-nowrap">
                            Store Pickup
                          </span>
                        ) : (
                          ord.shipping_city
                        )}
                      </td>
                      <td className="p-3 font-black text-gray-900 whitespace-nowrap">
                        {Number(ord.discount) > 0 ? (
                          <>
                            <div title="Items plus delivery, before the voucher">
                              Rs. {(Number(ord.subtotal) + Number(ord.shipping_fee || 0)).toLocaleString()}
                            </div>
                            <div className="text-[10px] font-semibold text-emerald-700">
                              Voucher − Rs. {Number(ord.discount).toLocaleString()}
                            </div>
                            <div className="text-[10px] font-bold text-gray-600">
                              To pay: Rs. {Number(ord.total).toLocaleString()}
                            </div>
                          </>
                        ) : (
                          <>Rs. {Number(ord.total).toLocaleString()}</>
                        )}
                      </td>
                      <td className="p-3 font-semibold text-gray-600">
                        <div className="uppercase">{paymentMethodLabel(ord)}</div>
                        {(() => {
                          const paymentMeta = getPaymentStatusMeta(ord.payment_status);
                          return (
                            <span
                              className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap ${paymentMeta.badgeClass}`}
                            >
                              {paymentMeta.label}
                            </span>
                          );
                        })()}
                        {ord.voucher_redemption_id && (
                          <span
                            className={`inline-block mt-1 ml-1 px-1.5 py-0.5 rounded text-[9px] font-bold normal-case ${
                              ord.voucher_hold?.status === 'released'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-purple-50 text-[#36135d] border border-purple-200'
                            }`}
                          >
                            {ord.voucher_hold?.status === 'released' ? 'Voucher Reversed' : 'Thyāga Voucher'}
                          </span>
                        )}
                        {ord.voucher_code && (
                          <span className="block mt-1 text-[10px] text-gray-500 normal-case" title="Voucher number">
                            Voucher: <span className="font-mono font-bold text-gray-800">{ord.voucher_code}</span>
                          </span>
                        )}
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase whitespace-nowrap ${
                            ord.order_status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                            ord.order_status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                            ord.order_status === 'processing' ? 'bg-purple-100 text-purple-800' :
                            ord.order_status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {ord.order_status}
                          </span>
                          {isRowUpdating && <Spinner className="w-3 h-3 text-[#36135d] shrink-0" />}
                        </div>
                      </td>
                      {ORDER_STATUS_OPTIONS.map((st) => {
                        const isChecked = ord.order_status === st.value;
                        return (
                          <td key={st.value} className="px-2 py-3 text-center">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              disabled={isRowUpdating}
                              onChange={() => handleInlineStatusChange(ord, st.value)}
                              aria-label={`Set order ${ord.order_number} status to ${st.label}`}
                              title={`Mark as ${st.label}`}
                              className={`w-4 h-4 rounded border-gray-300 cursor-pointer disabled:opacity-50 disabled:cursor-wait ${st.accentClass}`}
                            />
                          </td>
                        );
                      })}
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setWaybillOrder({ id: ord.id, order_number: ord.order_number })}
                            className="bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-purple-200 whitespace-nowrap"
                            title="Generate Merchant Waybill"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Waybill</span>
                          </button>
                          {(() => {
                            const rowGroups = groupItemsByMerchant(ord);
                            if (rowGroups.length === 0) return null;
                            const sentCount = rowGroups.filter((g) => Boolean(g.dispatch)).length;
                            const allSent = sentCount === rowGroups.length;
                            return (
                              <button
                                type="button"
                                onClick={() => openDispatchModal(ord)}
                                className={`px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border whitespace-nowrap ${
                                  allSent
                                    ? 'bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 border-emerald-200'
                                    : 'bg-indigo-50 hover:bg-indigo-700 hover:text-white text-indigo-700 border-indigo-200'
                                }`}
                                title={`Send separated waybill / order to merchant (${sentCount} of ${rowGroups.length} sent)`}
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>Send Waybill</span>
                                <span
                                  className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none ${
                                    allSent
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : sentCount > 0
                                      ? 'bg-amber-100 text-amber-800'
                                      : 'bg-white/90 text-indigo-800'
                                  }`}
                                >
                                  {sentCount}/{rowGroups.length}
                                </span>
                              </button>
                            );
                          })()}
                          {ord.delivery_method !== 'pickup' && (
                            <button
                              type="button"
                              onClick={() => setDeliveryNoteOrder({ id: ord.id, order_number: ord.order_number })}
                              className="bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-emerald-200 whitespace-nowrap"
                              title="Generate Customer Delivery Note"
                            >
                              <Truck className="w-3.5 h-3.5" />
                              <span>Delivery Note</span>
                            </button>
                          )}
                          <button
                            onClick={() => openOrderModal(ord)}
                            className="bg-gray-100 hover:bg-gray-800 hover:text-white text-gray-700 px-2.5 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Manage</span>
                          </button>
                          {isSuperAdmin && (
                            <button
                              type="button"
                              onClick={() => openDeleteModal(ord)}
                              className="bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 px-2 py-1.5 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 border border-rose-200"
                              title="Delete order and restore product stock (Super Admin only)"
                              aria-label={`Delete order ${ord.order_number}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Pagination Bar */}
      {pagination.last_page > 1 && (
        <Pagination
          currentPage={pagination.current_page}
          lastPage={pagination.last_page}
          onPageChange={(page) => fetchOrders(page)}
          summary={`Page ${pagination.current_page} of ${pagination.last_page} (${pagination.total} total orders)`}
          className="bg-white p-3 rounded-xl border border-gray-100 text-xs text-gray-600"
        />
      )}

      {/* Order Detail & Status Transition Modal */}
      {activeOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-base font-black text-gray-900">
                  Order Details: {activeOrder.order_number}
                </h3>
                <span className="text-[11px] text-gray-400">
                  Placed on {new Date(activeOrder.created_at).toLocaleString()}
                </span>
              </div>
              <button
                onClick={() => setActiveOrder(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Customer & Shipping Details */}
              <div className="bg-gray-50 p-3.5 rounded-xl space-y-1 text-gray-700">
                <div><strong>Customer:</strong> {activeOrder.customer_name}</div>
                <div><strong>Email:</strong> {activeOrder.customer_email}</div>
                <div><strong>Phone:</strong> {activeOrder.customer_phone}</div>
                <div>
                  <strong>{activeOrder.delivery_method === 'pickup' ? 'Store Pickup at:' : 'Shipping Address:'}</strong>{' '}
                  {activeOrder.shipping_address}, {activeOrder.shipping_city}
                </div>
                <div className="flex items-center gap-2 pt-0.5">
                  <strong>Payment:</strong>
                  <span className="uppercase font-semibold">{paymentMethodLabel(activeOrder)}</span>
                  {(() => {
                    const paymentMeta = getPaymentStatusMeta(activeOrder.payment_status);
                    return (
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${paymentMeta.badgeClass}`}
                      >
                        {paymentMeta.label}
                      </span>
                    );
                  })()}
                </div>
                {activeOrder.notes && <div><strong>Notes:</strong> {activeOrder.notes}</div>}
              </div>

              {/* Order Items */}
              <div>
                <h4 className="font-bold text-gray-900 uppercase text-[10px] tracking-wider mb-2">
                  Purchased Items ({activeOrder.items?.length || 0})
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {activeOrder.items?.map((it) => (
                    <div key={it.id || it.product_id} className="flex justify-between items-center p-2 border border-gray-100 rounded-lg">
                      <div>
                        <div className="font-bold text-gray-800">{it.product_name}</div>
                        <span className="text-gray-400">Qty: {it.quantity} &times; Rs. {Number(it.unit_price).toLocaleString()}</span>
                      </div>
                      <span className="font-bold text-gray-900">
                        Rs. {Number(it.total_price).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="pt-2 border-t border-gray-100 space-y-1 text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>Rs. {Number(activeOrder.subtotal).toLocaleString()}</span>
                </div>
                {Number(activeOrder.discount) > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Voucher Discount:</span>
                    <span>- Rs. {Number(activeOrder.discount).toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{activeOrder.delivery_method === 'pickup' ? 'Store Pickup:' : 'Delivery Fee:'}</span>
                  <span>Rs. {Number(activeOrder.shipping_fee).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-100">
                  <span>Total Payable:</span>
                  <span className="text-[#36135d]">
                    Rs. {Number(activeOrder.total).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Status Transition Control */}
              <div className="pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-800 mb-1.5">
                    Update Order Fulfillment Status:
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      disabled={statusUpdating}
                      value={activeOrder.order_status}
                      onChange={(e) => handleStatusChange(e.target.value)}
                      className="flex-1 bg-purple-50 border border-purple-200 text-xs font-bold text-[#36135d] rounded-lg px-3 py-2 focus:outline-hidden"
                    >
                      <option value="pending">Pending (Awaiting Confirmation)</option>
                      <option value="processing">Processing (Packing / Ready)</option>
                      <option value="shipped">Shipped (Handed to Courier)</option>
                      <option value="delivered">Delivered (Successfully Received)</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    {statusUpdating && <Spinner className="w-4 h-4 text-[#36135d]" />}
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-gray-800 mb-1.5">
                    Update Payment Status:
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      disabled={paymentUpdating}
                      value={activeOrder.payment_status || 'pending'}
                      onChange={(e) => handlePaymentStatusChange(e.target.value as Order['payment_status'])}
                      className="flex-1 bg-gray-50 border border-gray-200 text-xs font-bold text-gray-800 rounded-lg px-3 py-2 focus:outline-hidden"
                    >
                      {PAYMENT_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {paymentUpdating && <Spinner className="w-4 h-4 text-[#36135d]" />}
                  </div>
                </div>
              </div>

              {/* Thyāga Voucher Redemption & One-Click Reversal */}
              {activeOrder.voucher_redemption_id && (
                <div className="pt-3 border-t border-gray-100">
                  <div
                    className={`rounded-xl border p-3.5 space-y-2.5 ${
                      activeOrder.voucher_hold?.status === 'released'
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-purple-50/60 border-purple-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 font-bold text-gray-900">
                          <Ticket className="w-3.5 h-3.5 text-[#36135d]" />
                          <span>Thyāga Voucher Redemption</span>
                          {activeOrder.voucher_hold?.status === 'released' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3 h-3" />
                              Reversed
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full">
                              Active / Used
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-gray-600 mt-1 space-y-0.5">
                          <div>
                            Code: <span className="font-mono font-bold text-gray-900">{activeOrder.voucher_code || activeOrder.voucher_hold?.voucher_code || 'THYAGA-VOUCHER'}</span>
                            {activeOrder.voucher_owner_name && (
                              <span className="text-gray-500"> &bull; {activeOrder.voucher_owner_name}</span>
                            )}
                          </div>
                          <div>
                            Redemption ID: <span className="font-mono text-gray-800">{activeOrder.voucher_redemption_id}</span>
                          </div>
                          <div>
                            Redeemed Amount: <strong className="text-[#36135d]">Rs. {Number(activeOrder.voucher_hold?.amount ?? activeOrder.discount).toLocaleString()}</strong>
                            {activeOrder.voucher_hold?.released_at && (
                              <span className="text-emerald-700 ml-2">
                                (Released {new Date(activeOrder.voucher_hold.released_at).toLocaleString()})
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {hasReversibleVoucher(activeOrder) && !confirmReverseInline && (
                        <button
                          type="button"
                          onClick={() => {
                            setVoucherError(null);
                            setConfirmReverseInline(true);
                          }}
                          className="shrink-0 bg-white hover:bg-rose-600 hover:text-white text-rose-700 border border-rose-200 px-3 py-1.5 rounded-lg font-bold text-[11px] transition cursor-pointer flex items-center gap-1.5 shadow-2xs"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reverse Voucher</span>
                        </button>
                      )}
                    </div>

                    {confirmReverseInline && hasReversibleVoucher(activeOrder) && (
                      <div className="pt-2 border-t border-purple-200/70 space-y-2">
                        <input
                          type="text"
                          value={voucherReverseReason}
                          onChange={(e) => setVoucherReverseReason(e.target.value)}
                          placeholder="Reason for reversal (optional, e.g. customer requested refund)"
                          disabled={reversingVoucher}
                          className="w-full px-3 py-1.5 text-[11px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#36135d]"
                        />
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            disabled={reversingVoucher}
                            onClick={() => {
                              setConfirmReverseInline(false);
                              setVoucherReverseReason('');
                              setVoucherError(null);
                            }}
                            className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 font-bold text-[11px] hover:bg-gray-50 cursor-pointer disabled:opacity-50"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={reversingVoucher}
                            onClick={() => handleReverseVoucher(activeOrder)}
                            className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-3.5 py-1.5 rounded-lg font-bold text-[11px] transition cursor-pointer flex items-center gap-1.5"
                          >
                            {reversingVoucher ? <Spinner className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
                            <span>{reversingVoucher ? 'Reversing...' : 'Confirm Reverse Voucher'}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {voucherError && (
                      <div className="text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                        {voucherError}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Customer Delivery Note (delivery orders only) */}
              {activeOrder.delivery_method !== 'pickup' && (
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-gray-900 uppercase text-[10px] tracking-wider">
                      Customer Delivery Note
                    </h4>
                    <p className="text-[11px] text-gray-400">
                      Printable dispatch slip with recipient address &amp; COD summary
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDeliveryNoteOrder({ id: activeOrder.id, order_number: activeOrder.order_number })}
                    className="shrink-0 bg-emerald-50 hover:bg-emerald-700 hover:text-white text-emerald-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-emerald-200"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Delivery Note</span>
                  </button>
                </div>
              )}

              {/* Separated by merchant: tick to send cost-price purchase order, or print waybill */}
              <div className="pt-3 border-t border-gray-100">
                <MerchantDispatchSection
                  order={activeOrder}
                  groups={merchantGroups}
                  selectedMerchantKeys={selectedMerchantKeys}
                  merchantEmails={merchantEmails}
                  sendingMerchants={sendingMerchants}
                  dispatchError={dispatchError}
                  dispatchFeedback={dispatchFeedback}
                  onToggleMerchant={toggleMerchantSelection}
                  onChangeEmail={(key, val) => {
                    setDispatchError(null);
                    setMerchantEmails((prev) => ({ ...prev, [key]: val }));
                  }}
                  onOpenWaybill={(merchantId) =>
                    setWaybillOrder({
                      id: activeOrder.id,
                      order_number: activeOrder.order_number,
                      merchantId,
                    })
                  }
                  onSend={() => handleSendToMerchants(activeOrder)}
                />
              </div>

              {isSuperAdmin && (
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-gray-400">
                    Super Admin: Permanently remove order &amp; restore stock
                  </span>
                  <button
                    type="button"
                    onClick={() => openDeleteModal(activeOrder)}
                    className="shrink-0 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 border border-rose-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Order</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Send Waybill to Merchant Modal (opened directly from Orders table Actions) */}
      {dispatchOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-base font-black text-gray-900">
                  Send Waybill to Merchant: {dispatchOrder.order_number}
                </h3>
                <span className="text-[11px] text-gray-400">
                  {dispatchOrder.customer_name} &bull; {new Date(dispatchOrder.created_at).toLocaleString()}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDispatchOrder(null)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <MerchantDispatchSection
              order={dispatchOrder}
              groups={groupItemsByMerchant(dispatchOrder)}
              selectedMerchantKeys={selectedMerchantKeys}
              merchantEmails={merchantEmails}
              sendingMerchants={sendingMerchants}
              dispatchError={dispatchError}
              dispatchFeedback={dispatchFeedback}
              onToggleMerchant={toggleMerchantSelection}
              onChangeEmail={(key, val) => {
                setDispatchError(null);
                setMerchantEmails((prev) => ({ ...prev, [key]: val }));
              }}
              onOpenWaybill={(merchantId) =>
                setWaybillOrder({
                  id: dispatchOrder.id,
                  order_number: dispatchOrder.order_number,
                  merchantId,
                })
              }
              onSend={() => handleSendToMerchants(dispatchOrder)}
            />
          </div>
        </div>
      )}

      {showOrderNumbers && (
        <OrderNumberModal
          onClose={() => setShowOrderNumbers(false)}
          onSaved={(message) => {
            setShowOrderNumbers(false);
            showFeedbackMessage(message);
          }}
        />
      )}
      </div>

      {/* Merchant Waybill Modal */}
      {waybillOrder && (
        <MerchantWaybillModal
          orderId={waybillOrder.id}
          orderNumber={waybillOrder.order_number}
          initialMerchantId={waybillOrder.merchantId}
          onOpenSend={() => {
            const matchedOrder =
              orders.find((o) => o.id === waybillOrder.id) ||
              (activeOrder?.id === waybillOrder.id ? activeOrder : null) ||
              (dispatchOrder?.id === waybillOrder.id ? dispatchOrder : null);
            setWaybillOrder(null);
            if (matchedOrder) {
              openDispatchModal(matchedOrder);
            }
          }}
          onClose={() => setWaybillOrder(null)}
        />
      )}

      {/* Customer Delivery Note Modal */}
      {deliveryNoteOrder && (
        <DeliveryNoteModal
          orderId={deliveryNoteOrder.id}
          orderNumber={deliveryNoteOrder.order_number}
          onClose={() => setDeliveryNoteOrder(null)}
        />
      )}

      {/* Delete Order Confirmation Modal (Super Admin Only) */}
      {deleteTargetOrder && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-black text-gray-900">
                  Delete Order #{deleteTargetOrder.order_number}?
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Customer: {deleteTargetOrder.customer_name} &bull; Rs. {Number(deleteTargetOrder.total).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                disabled={deletingOrder}
                onClick={() => setDeleteTargetOrder(null)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 leading-relaxed">
              <strong>Stock will be restored:</strong>{' '}
              All ordered item quantities (
              {deleteTargetOrder.items?.reduce((sum, item) => sum + Number(item.quantity || 0), 0) || 0}{' '}
              unit(s)) will be added back to their product stock automatically. This cannot be undone.
            </div>

            {hasReversibleVoucher(deleteTargetOrder) && (
              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-purple-200 bg-purple-50/70 text-xs text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={deleteReverseVoucher}
                  disabled={deletingOrder}
                  onChange={(e) => setDeleteReverseVoucher(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#36135d] accent-[#36135d] cursor-pointer shrink-0"
                />
                <span>
                  <strong className="text-[#36135d]">Reverse Thyāga voucher redemption</strong>{' '}
                  (Rs. {Number(deleteTargetOrder.voucher_hold?.amount ?? deleteTargetOrder.discount).toLocaleString()} &bull;{' '}
                  <span className="font-mono">{deleteTargetOrder.voucher_redemption_id}</span>) so the customer gets the voucher balance back.
                </span>
              </label>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={deletingOrder}
                onClick={() => setDeleteTargetOrder(null)}
                className="px-4 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingOrder}
                onClick={handleConfirmDeleteOrder}
                className="bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm"
              >
                {deletingOrder ? <Spinner className="w-3.5 h-3.5" /> : <Trash2 className="w-3.5 h-3.5" />}
                <span>{deletingOrder ? 'Deleting...' : 'Delete & Restore Stock'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Order Voucher Prompt Modal (when cancelling an order with an active Thyāga voucher) */}
      {cancelVoucherPrompt && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-black text-gray-900">
                  Reverse Voucher on Cancel?
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Order #{cancelVoucherPrompt.order_number} used a Thyāga voucher (Rs.{' '}
                  {Number(cancelVoucherPrompt.voucher_hold?.amount ?? cancelVoucherPrompt.discount).toLocaleString()}).
                </p>
              </div>
              <button
                type="button"
                disabled={cancellingWithVoucher}
                onClick={() => setCancelVoucherPrompt(null)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer disabled:opacity-40"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 text-xs text-gray-800 space-y-1">
              <div>
                <strong>Voucher Code:</strong>{' '}
                <span className="font-mono">{cancelVoucherPrompt.voucher_code || 'THYAGA-VOUCHER'}</span>
              </div>
              <div>
                <strong>Redemption ID:</strong>{' '}
                <span className="font-mono">{cancelVoucherPrompt.voucher_redemption_id}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={cancellingWithVoucher}
                onClick={() => setCancelVoucherPrompt(null)}
                className="px-3.5 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer disabled:opacity-50"
              >
                Back
              </button>
              <button
                type="button"
                disabled={cancellingWithVoucher}
                onClick={() => handleCancelOrderWithChoice(false)}
                className="px-3.5 py-2 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold transition cursor-pointer disabled:opacity-50"
              >
                Cancel Order Only
              </button>
              <button
                type="button"
                disabled={cancellingWithVoucher}
                onClick={() => handleCancelOrderWithChoice(true)}
                className="bg-[#36135d] hover:bg-[#4c1c82] disabled:opacity-60 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow-sm"
              >
                {cancellingWithVoucher ? <Spinner className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
                <span>Cancel &amp; Reverse Voucher</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface MerchantDispatchSectionProps {
  order: Order;
  groups: MerchantOrderGroup[];
  selectedMerchantKeys: string[];
  merchantEmails: Record<string, string>;
  sendingMerchants: boolean;
  dispatchError: string | null;
  dispatchFeedback: string | null;
  onToggleMerchant: (key: string) => void;
  onChangeEmail: (key: string, email: string) => void;
  onOpenWaybill: (merchantId: number | null) => void;
  onSend: () => void;
}

function MerchantDispatchSection({
  groups,
  selectedMerchantKeys,
  merchantEmails,
  sendingMerchants,
  dispatchError,
  dispatchFeedback,
  onToggleMerchant,
  onChangeEmail,
  onOpenWaybill,
  onSend,
}: MerchantDispatchSectionProps) {
  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h4 className="font-bold text-gray-900 uppercase text-[10px] tracking-wider">
            Merchant-Wise Separation & Dispatch ({groups.length})
          </h4>
          <p className="text-[11px] text-gray-500">
            Tick merchants below to email separated items &amp; cost prices.
          </p>
        </div>
        {selectedMerchantKeys.length > 0 && (
          <span className="shrink-0 text-[10px] font-bold bg-purple-100 text-[#36135d] px-2 py-0.5 rounded-full">
            {selectedMerchantKeys.length} ticked
          </span>
        )}
      </div>

      {groups.map((group) => {
        const isTicked = selectedMerchantKeys.includes(group.key);
        const currentEmail = merchantEmails[group.key] ?? '';
        return (
          <div
            key={group.key}
            className={`p-3 rounded-xl border transition space-y-2.5 ${
              isTicked ? 'border-[#36135d]/40 bg-purple-50/40' : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <label className="flex items-start gap-2.5 cursor-pointer min-w-0 flex-1">
                <input
                  type="checkbox"
                  checked={isTicked}
                  onChange={() => onToggleMerchant(group.key)}
                  aria-label={`Select ${group.name} to send order`}
                  className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#36135d] focus:ring-[#36135d] cursor-pointer shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center flex-wrap gap-1.5">
                    <span className="font-bold text-gray-900 text-xs">{group.name}</span>
                    {group.code && (
                      <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                        {group.code}
                      </span>
                    )}
                    {group.dispatch ? (
                      <span
                        className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-full"
                        title={`Sent to ${group.dispatch.recipient_email}`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        Sent · {new Date(group.dispatch.sent_at).toLocaleDateString()}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded-full">
                        Not Sent
                      </span>
                    )}
                  </div>
                </div>
              </label>

              <button
                type="button"
                onClick={() => onOpenWaybill(group.id)}
                className="shrink-0 bg-purple-50 hover:bg-[#36135d] hover:text-white text-[#36135d] px-2.5 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1 border border-purple-200 text-[11px]"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Waybill</span>
              </button>
            </div>

            <div className="bg-white rounded-lg border border-gray-100 divide-y divide-gray-100">
              {group.items.map((item, idx) => (
                <div key={idx} className="px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]">
                  <div className="min-w-0">
                    <span className="font-semibold text-gray-800">{item.productName}</span>
                    {item.sku && <span className="ml-1.5 text-[10px] text-gray-400">({item.sku})</span>}
                    <span className="ml-1.5 font-bold text-[#36135d]">×{item.quantity}</span>
                  </div>
                  <div className="shrink-0 text-right font-mono text-[11px]">
                    {item.lineCostTotal !== null && item.unitCost !== null ? (
                      <span className="text-gray-700 font-semibold">
                        Rs. {item.unitCost.toLocaleString('en-LK', { minimumFractionDigits: 2 })} ={' '}
                        <span className="text-[#36135d] font-bold">
                          Rs. {item.lineCostTotal.toLocaleString('en-LK', { minimumFractionDigits: 2 })}
                        </span>
                      </span>
                    ) : (
                      <span className="text-amber-600 font-sans font-semibold">Cost N/A</span>
                    )}
                  </div>
                </div>
              ))}
              <div className="px-2.5 py-1.5 bg-gray-50 flex items-center justify-between text-[11px] font-bold">
                <span className="text-gray-600">
                  {group.totalUnits} {group.totalUnits === 1 ? 'unit' : 'units'}
                  {!group.hasAllCosts && (
                    <span className="ml-1.5 font-normal text-amber-600">(some costs missing)</span>
                  )}
                </span>
                <span className="text-[#36135d]">
                  Cost Subtotal: Rs. {group.costTotal.toLocaleString('en-LK', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Mail className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={currentEmail}
                  onChange={(e) => onChangeEmail(group.key, e.target.value)}
                  placeholder="Enter merchant email..."
                  className="w-full pl-8 pr-2.5 py-1.5 text-[11px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#36135d]"
                />
              </div>
              {group.dispatch && (
                <span
                  className="text-[10px] text-gray-500 shrink-0 max-w-[140px] truncate"
                  title={`Last sent to ${group.dispatch.recipient_email}`}
                >
                  To: {group.dispatch.recipient_email}
                </span>
              )}
            </div>
          </div>
        );
      })}

      {dispatchError && (
        <div className="text-[11px] font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {dispatchError}
        </div>
      )}
      {dispatchFeedback && (
        <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
          {dispatchFeedback}
        </div>
      )}

      <div className="flex justify-end pt-1">
        <button
          type="button"
          disabled={selectedMerchantKeys.length === 0 || sendingMerchants}
          onClick={onSend}
          className="bg-[#36135d] hover:bg-[#4c1c82] disabled:bg-gray-200 disabled:text-gray-400 text-white px-4 py-2 rounded-lg font-bold text-xs transition cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5 shadow-sm"
        >
          {sendingMerchants ? <Spinner className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
          <span>
            {sendingMerchants
              ? 'Sending...'
              : selectedMerchantKeys.length > 0
              ? `Send to Ticked Merchant${selectedMerchantKeys.length > 1 ? `s (${selectedMerchantKeys.length})` : ''}`
              : 'Tick Merchants to Send'}
          </span>
        </button>
      </div>
    </div>
  );
}
