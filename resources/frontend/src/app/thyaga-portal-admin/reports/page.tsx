'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  Download,
  Calendar,
  DollarSign,
  ShoppingBag,
  Ticket,
  Package,
  Store,
  Users,
  TrendingUp,
  Filter,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Boxes,
  MailCheck,
  Clock,
  Send,
  PieChart,
  Truck,
  CreditCard,
  Wallet,
} from 'lucide-react';
import { api } from '@/services/api';
import {
  AdminReportSummary,
  Category,
  Merchant,
  MerchantPaymentScheduleOverview,
} from '@/types';
import Spinner from '@/components/common/Spinner';
import BrandLoader from '@/components/common/BrandLoader';

type ReportType =
  | 'orders'
  | 'merchant-sales'
  | 'inventory'
  | 'product-sales'
  | 'vouchers'
  | 'customers'
  | 'card-orders'
  | 'pay-at-store';

interface ReportCardConfig {
  type: ReportType;
  title: string;
  description: string;
  columnsHint: string;
  icon: typeof ShoppingBag;
  accentBg: string;
  accentText: string;
}

const REPORT_CARDS: ReportCardConfig[] = [
  {
    type: 'orders',
    title: 'Sales & Orders Report',
    description: 'Full order ledger including customer contact, delivery method, items, payment status, and totals.',
    columnsHint: 'Order #, Date, Customer, Delivery, Payment, Subtotal, Discount, Total',
    icon: ShoppingBag,
    accentBg: 'bg-purple-50',
    accentText: 'text-[#36135d]',
  },
  {
    type: 'merchant-sales',
    title: 'Merchant Sales & Settlement',
    description: 'Merchant-by-merchant sales breakdown with commission rate deductions and net payable amounts.',
    columnsHint: 'Merchant Code, Orders, Units Sold, Gross Sales, Commission, Net Payable',
    icon: Store,
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
  },
  {
    type: 'product-sales',
    title: 'Product Sales Performance',
    description: 'Top-performing catalog items ranked by revenue generated and total units sold in selected period.',
    columnsHint: 'SKU, Product Name, Category, Brand, Merchant, Units Sold, Revenue',
    icon: TrendingUp,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
  },
  {
    type: 'inventory',
    title: 'Inventory & Stock Valuation',
    description: 'Live warehouse stock quantities, low-stock / out-of-stock flags, and retail inventory valuation.',
    columnsHint: 'SKU, Product, Category, Merchant, Stock Qty, Status, Valuation (LKR)',
    icon: Boxes,
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
  },
  {
    type: 'vouchers',
    title: 'Thyāga Voucher Redemptions',
    description: 'Audit log of gift voucher redemptions, redemption IDs, voucher owners, and discount amounts.',
    columnsHint: 'Order #, Voucher Code, Redemption ID, Owner, Discount, Order Total',
    icon: Ticket,
    accentBg: 'bg-pink-50',
    accentText: 'text-[#a7144c]',
  },
  {
    type: 'card-orders',
    title: 'Card Payment Orders',
    description: 'Orders paid (or attempted) by credit/debit card through WebXpay. Use the payment status filter to see only paid orders.',
    columnsHint: 'Order #, Date, Customer, Items, Payment Status, Discount, Total',
    icon: CreditCard,
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
  },
  {
    type: 'pay-at-store',
    title: 'Pay at Store Orders',
    description: 'Store pickup orders the customer pays for when collecting, including any part covered by a Thyāga voucher.',
    columnsHint: 'Order #, Date, Customer, Items, Payment Status, Discount, Total',
    icon: Wallet,
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-700',
  },
  {
    type: 'customers',
    title: 'Customer Insights & Spend',
    description: 'Registered customer directory with order counts, lifetime spend, and account status.',
    columnsHint: 'Customer ID, Name, Email, Phone, Status, Orders, Total Spent',
    icon: Users,
    accentBg: 'bg-cyan-50',
    accentText: 'text-cyan-700',
  },
];

function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function AdminReportsPage() {
  const [summary, setSummary] = useState<AdminReportSummary | null>(null);
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Filter state
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [merchantId, setMerchantId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [orderStatus, setOrderStatus] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');
  const [stockState, setStockState] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [downloadingType, setDownloadingType] = useState<ReportType | null>(null);
  const [previewTab, setPreviewTab] = useState<'merchants' | 'products'>('merchants');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Weekly Monday Merchant Payment Schedule state
  const [schedule, setSchedule] = useState<MerchantPaymentScheduleOverview | null>(null);
  const [scheduleLoading, setScheduleLoading] = useState(true);
  const [togglingSchedule, setTogglingSchedule] = useState(false);
  const [sendingScheduleNow, setSendingScheduleNow] = useState(false);
  const [downloadingScheduleCsv, setDownloadingScheduleCsv] = useState(false);

  const buildFilterParams = useCallback(
    () => ({
      start_date: startDate || undefined,
      end_date: endDate || undefined,
      merchant_id: merchantId ? Number(merchantId) : undefined,
      category_id: categoryId ? Number(categoryId) : undefined,
      order_status: orderStatus || undefined,
      payment_status: paymentStatus || undefined,
      stock_state: stockState || undefined,
    }),
    [startDate, endDate, merchantId, categoryId, orderStatus, paymentStatus, stockState]
  );

  const fetchSummary = useCallback(async () => {
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setIsLoading(true);
    try {
      const res = await api.getAdminReportSummary(token, buildFilterParams());
      if (res.success && res.data) {
        setSummary(res.data);
      }
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Could not load report metrics.',
      });
    } finally {
      setIsLoading(false);
    }
  }, [buildFilterParams]);

  useEffect(() => {
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    api.getAdminMerchants(token, { all: true })
      .then((res) => {
        if (res.success) setMerchants(res.data);
      })
      .catch(() => {});

    api.getAdminCategories(token)
      .then((res) => {
        if (res.success) setCategories(res.data);
      })
      .catch(() => {});

    api.getMerchantPaymentSchedule(token)
      .then((res) => {
        if (res.success && res.data) setSchedule(res.data);
      })
      .catch(() => {})
      .finally(() => setScheduleLoading(false));
  }, []);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  const applyDatePreset = (preset: 'all' | 'today' | '7d' | '30d' | 'month') => {
    const today = new Date();
    if (preset === 'all') {
      setStartDate('');
      setEndDate('');
      return;
    }
    if (preset === 'today') {
      const val = toDateInputValue(today);
      setStartDate(val);
      setEndDate(val);
      return;
    }
    if (preset === '7d') {
      const start = new Date(today);
      start.setDate(today.getDate() - 6);
      setStartDate(toDateInputValue(start));
      setEndDate(toDateInputValue(today));
      return;
    }
    if (preset === '30d') {
      const start = new Date(today);
      start.setDate(today.getDate() - 29);
      setStartDate(toDateInputValue(start));
      setEndDate(toDateInputValue(today));
      return;
    }
    if (preset === 'month') {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      setStartDate(toDateInputValue(start));
      setEndDate(toDateInputValue(today));
    }
  };

  const resetFilters = () => {
    setStartDate('');
    setEndDate('');
    setMerchantId('');
    setCategoryId('');
    setOrderStatus('');
    setPaymentStatus('');
    setStockState('');
  };

  const handleToggleSchedule = async () => {
    if (!schedule || togglingSchedule) return;
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setTogglingSchedule(true);
    setFeedback(null);
    try {
      const res = await api.updateMerchantPaymentSchedule(token, !schedule.enabled);
      if (res.success && res.data) {
        setSchedule(res.data);
        setFeedback({ type: 'success', message: res.message });
        setTimeout(() => setFeedback(null), 5000);
      }
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to update schedule setting.',
      });
    } finally {
      setTogglingSchedule(false);
    }
  };

  const handleSendScheduleNow = async () => {
    if (!schedule || sendingScheduleNow) return;
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setSendingScheduleNow(true);
    setFeedback(null);
    try {
      const res = await api.sendMerchantPaymentReportNow(token, schedule.next_dispatch_monday);
      if (res.success) {
        setSchedule(res.data.schedule);
        setFeedback({ type: 'success', message: res.message });
        setTimeout(() => setFeedback(null), 6000);
      }
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Could not send weekly merchant payment report.',
      });
    } finally {
      setSendingScheduleNow(false);
    }
  };

  const handleDownloadScheduleCsv = async () => {
    if (!schedule || downloadingScheduleCsv) return;
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setDownloadingScheduleCsv(true);
    setFeedback(null);
    try {
      const { blob, filename } = await api.downloadMerchantPaymentScheduleCsv(
        token,
        schedule.next_dispatch_monday
      );
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      setFeedback({ type: 'success', message: `Downloaded ${filename}` });
      setTimeout(() => setFeedback(null), 4000);
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to download scheduled CSV.',
      });
    } finally {
      setDownloadingScheduleCsv(false);
    }
  };

  const handleDownload = async (type: ReportType) => {
    const token = localStorage.getItem('thyaga_admin_token') || '';
    if (!token) return;

    setDownloadingType(type);
    setFeedback(null);

    try {
      const { blob, filename } = await api.downloadAdminReportCsv(token, type, buildFilterParams());
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setFeedback({ type: 'success', message: `Downloaded ${filename}` });
      setTimeout(() => setFeedback(null), 4000);
    } catch (err: unknown) {
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to download report CSV.',
      });
    } finally {
      setDownloadingType(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-gray-900">Reports &amp; Data Exports</h1>
            <p className="text-xs text-gray-500">
              Filter live store data and download formatted CSV reports for sales, settlements, inventory &amp; vouchers
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchSummary}
          disabled={isLoading}
          className="bg-gray-100 hover:bg-[#36135d] hover:text-white text-gray-700 px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/80 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
            <Filter className="w-4 h-4 text-[#36135d]" />
            <span>Report Filters</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            {[
              { label: 'All Time', preset: 'all' as const },
              { label: 'Today', preset: 'today' as const },
              { label: 'Last 7 Days', preset: '7d' as const },
              { label: 'Last 30 Days', preset: '30d' as const },
              { label: 'This Month', preset: 'month' as const },
            ].map((btn) => (
              <button
                key={btn.preset}
                type="button"
                onClick={() => applyDatePreset(btn.preset)}
                className="px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-[#36135d] text-[#36135d] hover:text-white font-semibold transition cursor-pointer"
              >
                {btn.label}
              </button>
            ))}
            {(startDate || endDate || merchantId || categoryId || orderStatus || paymentStatus || stockState) && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold transition cursor-pointer ml-1"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1 flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>From Date</span>
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-2.5 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1 flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>To Date</span>
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-2.5 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#36135d]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">Merchant</label>
            <select
              value={merchantId}
              onChange={(e) => setMerchantId(e.target.value)}
              className="w-full px-2.5 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-hidden"
            >
              <option value="">All Merchants</option>
              {merchants.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-2.5 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-hidden"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">Order Status</label>
            <select
              value={orderStatus}
              onChange={(e) => setOrderStatus(e.target.value)}
              className="w-full px-2.5 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-hidden"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">Payment / Stock</label>
            <select
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value)}
              className="w-full px-2.5 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-hidden"
            >
              <option value="">All Payments</option>
              <option value="paid">Payment Successful</option>
              <option value="failed">Unsuccessful Payment</option>
              <option value="pending">Payment Pending</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
        </div>
      </div>

      {/* Live Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex items-center justify-between text-gray-500 mb-1.5">
            <span className="text-[11px] font-bold uppercase">Gross Sales Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-lg font-black text-gray-900">
            Rs. {(summary?.sales.gross_revenue ?? 0).toLocaleString()}
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">
            Paid / Delivered: Rs. {(summary?.sales.paid_revenue ?? 0).toLocaleString()}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex items-center justify-between text-gray-500 mb-1.5">
            <span className="text-[11px] font-bold uppercase">Orders Volume</span>
            <ShoppingBag className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-lg font-black text-gray-900">
            {(summary?.sales.total_orders ?? 0).toLocaleString()} Orders
          </div>
          <div className="text-[10px] text-gray-500 font-medium mt-0.5">
            {summary?.sales.completed_orders ?? 0} delivered · {summary?.sales.cancelled_orders ?? 0} cancelled
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex items-center justify-between text-gray-500 mb-1.5">
            <span className="text-[11px] font-bold uppercase">Voucher Discounts</span>
            <Ticket className="w-4 h-4 text-[#a7144c]" />
          </div>
          <div className="text-lg font-black text-[#a7144c]">
            Rs. {(summary?.sales.voucher_discounts ?? 0).toLocaleString()}
          </div>
          <div className="text-[10px] text-gray-500 font-medium mt-0.5">
            Across {summary?.sales.voucher_orders_count ?? 0} voucher order(s)
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex items-center justify-between text-gray-500 mb-1.5">
            <span className="text-[11px] font-bold uppercase">Inventory Value</span>
            <Package className="w-4 h-4 text-[#36135d]" />
          </div>
          <div className="text-lg font-black text-[#36135d]">
            Rs. {(summary?.inventory.inventory_value ?? 0).toLocaleString()}
          </div>
          <div className="text-[10px] text-amber-700 font-medium mt-0.5">
            {summary?.inventory.low_stock_count ?? 0} low stock · {summary?.inventory.out_of_stock_count ?? 0} out of stock
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      {(() => {
        const analytics = summary?.analytics;
        const dailyTrend = analytics?.daily_trend ?? [];
        const maxDailyRevenue = Math.max(1, ...dailyTrend.map((d) => d.revenue));
        const statusColors: Record<string, string> = {
          delivered: 'bg-emerald-500',
          shipped: 'bg-blue-500',
          processing: 'bg-purple-500',
          pending: 'bg-amber-400',
          cancelled: 'bg-red-400',
        };

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PieChart className="w-4 h-4 text-[#36135d]" />
                <h2 className="text-sm font-black text-gray-900 uppercase tracking-wider">
                  Sales &amp; Operations Analytics
                </h2>
              </div>
              <span className="text-[11px] text-gray-500">
                Computed dynamically from your active filters
              </span>
            </div>

            {/* Analytics Performance KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-[10px] font-bold uppercase text-gray-500">Average Order Value</div>
                <div className="text-lg font-black text-gray-900 mt-1">
                  Rs. {(analytics?.kpis.average_order_value ?? 0).toLocaleString()}
                </div>
                <div className="text-[10px] text-gray-500 mt-0.5">
                  {(analytics?.kpis.total_units_sold ?? 0).toLocaleString()} total units sold
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-[10px] font-bold uppercase text-gray-500">Fulfillment Rate</div>
                <div className="text-lg font-black text-emerald-700 mt-1">
                  {analytics?.kpis.fulfillment_rate ?? 0}%
                </div>
                <div className="text-[10px] text-gray-500 mt-0.5">
                  Delivered of non-cancelled orders
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-[10px] font-bold uppercase text-gray-500">Cancellation Rate</div>
                <div className="text-lg font-black text-red-600 mt-1">
                  {analytics?.kpis.cancellation_rate ?? 0}%
                </div>
                <div className="text-[10px] text-gray-500 mt-0.5">
                  {summary?.sales.cancelled_orders ?? 0} cancelled order(s)
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="text-[10px] font-bold uppercase text-gray-500">Merchant Payout vs Commission</div>
                <div className="text-lg font-black text-[#36135d] mt-1">
                  Rs. {(analytics?.kpis.total_merchant_net_payable ?? 0).toLocaleString()}
                </div>
                <div className="text-[10px] text-amber-700 font-semibold mt-0.5">
                  Commission: Rs. {(analytics?.kpis.total_commission_earned ?? 0).toLocaleString()}
                </div>
              </div>
            </div>

            {/* Daily Trend Chart & Status Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Daily Revenue Trend */}
              <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">
                      Daily Revenue Trend
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      Up to last 30 active days within selected filters (hover bars for details)
                    </p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-[#36135d]" />
                </div>

                {dailyTrend.length === 0 ? (
                  <div className="h-44 flex items-center justify-center text-xs text-gray-400 border border-dashed border-gray-200 rounded-xl">
                    No order revenue recorded for the current filter selection.
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="h-44 flex items-end gap-1.5 sm:gap-2 pt-4 pb-1 px-1 border-b border-gray-100 overflow-x-auto">
                      {dailyTrend.map((day) => {
                        const heightPct = Math.max(8, Math.round((day.revenue / maxDailyRevenue) * 100));
                        return (
                          <div
                            key={day.date}
                            className="flex-1 min-w-[22px] flex flex-col items-center gap-1 group h-full justify-end"
                            title={`${day.label}: Rs. ${day.revenue.toLocaleString()} (${day.orders} orders)`}
                          >
                            <div className="text-[9px] font-bold text-[#36135d] opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                              {day.orders} ord
                            </div>
                            <div
                              className="w-full max-w-[30px] rounded-t-md bg-gradient-to-t from-[#36135d] to-[#a7144c] group-hover:opacity-90 transition-all"
                              style={{ height: `${heightPct}%` }}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400 font-semibold px-1">
                      <span>{dailyTrend[0]?.label}</span>
                      <span>
                        Peak: Rs. {maxDailyRevenue.toLocaleString()}
                      </span>
                      <span>{dailyTrend[dailyTrend.length - 1]?.label}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Status Breakdown */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs space-y-3">
                <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">
                  Order Status Split
                </h3>
                <div className="space-y-2.5 text-xs">
                  {(analytics?.order_status_breakdown ?? []).map((row) => (
                    <div key={row.status} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-700">{row.label}</span>
                        <span className="text-[11px] font-semibold text-gray-600">
                          {row.count} ({row.share_pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${statusColors[row.status] ?? 'bg-gray-500'}`}
                          style={{ width: `${Math.min(100, row.share_pct)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment Method, Delivery Mode & Category Breakdowns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs space-y-3">
                <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">
                  Payment Methods
                </h3>
                {!(analytics?.payment_method_breakdown?.length) ? (
                  <p className="text-xs text-gray-400 py-4">No payment data available.</p>
                ) : (
                  <div className="space-y-2.5 text-xs">
                    {analytics.payment_method_breakdown.map((pm) => (
                      <div key={pm.method} className="space-y-1">
                        <div className="flex justify-between">
                          <span className="font-bold text-gray-700">{pm.label}</span>
                          <span className="font-semibold text-gray-900">
                            Rs. {pm.revenue.toLocaleString()} ({pm.share_pct}%)
                          </span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#36135d] rounded-full"
                            style={{ width: `${Math.min(100, pm.share_pct)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">
                    Delivery vs Pickup
                  </h3>
                  <Truck className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="space-y-3 text-xs">
                  {(analytics?.delivery_method_breakdown ?? []).map((dm) => (
                    <div key={dm.method} className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-gray-900">{dm.label}</div>
                        <div className="text-[11px] text-gray-500">{dm.count} order(s) &middot; {dm.share_pct}%</div>
                      </div>
                      <div className="text-right font-black text-[#36135d]">
                        Rs. {dm.revenue.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs space-y-3">
                <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider">
                  Top Categories
                </h3>
                {!(analytics?.category_breakdown?.length) ? (
                  <p className="text-xs text-gray-400 py-4">No category sales in range.</p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {analytics.category_breakdown.slice(0, 5).map((cat) => (
                      <div key={cat.category} className="space-y-1">
                        <div className="flex justify-between">
                          <span className="font-bold text-gray-700 truncate max-w-[140px]">{cat.category}</span>
                          <span className="font-semibold text-gray-900">
                            Rs. {cat.revenue.toLocaleString()} ({cat.share_pct}%)
                          </span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-600 rounded-full"
                            style={{ width: `${Math.min(100, cat.share_pct)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Weekly Monday Merchant Payment Report Schedule */}
      <div className="bg-white rounded-2xl border border-purple-200/80 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#36135d] flex items-center justify-center shrink-0">
              <MailCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm sm:text-base font-black text-gray-900">
                  Scheduled Monday Merchant Payment Reports
                </h2>
                <span
                  className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                    schedule?.enabled
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {schedule?.enabled ? 'Auto-Send Active' : 'Paused'}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Automatically generated <strong>every Monday at 08:00 AM ({schedule?.timezone || 'Asia/Colombo'})</strong> covering
                orders placed from <strong>Saturday 00:00 through Friday 23:59</strong>. Weekend (Sat/Sun) through next Friday orders roll into the next Monday report.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={scheduleLoading || togglingSchedule || !schedule}
              onClick={handleToggleSchedule}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer disabled:opacity-50 ${
                schedule?.enabled
                  ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              {togglingSchedule ? 'Updating...' : schedule?.enabled ? 'Pause Monday Emails' : 'Resume Monday Emails'}
            </button>
            <button
              type="button"
              disabled={scheduleLoading || downloadingScheduleCsv || !schedule}
              onClick={handleDownloadScheduleCsv}
              className="px-3.5 py-2 rounded-xl text-xs font-bold border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-800 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {downloadingScheduleCsv ? <Spinner className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
              <span>Download Monday CSV</span>
            </button>
            <button
              type="button"
              disabled={scheduleLoading || sendingScheduleNow || !schedule}
              onClick={handleSendScheduleNow}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#36135d] hover:bg-[#a7144c] text-white transition flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
            >
              {sendingScheduleNow ? <Spinner className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
              <span>Email Report Now</span>
            </button>
          </div>
        </div>

        {scheduleLoading ? (
          <div className="py-8 flex items-center justify-center text-gray-400 text-xs gap-2">
            <Spinner className="w-4 h-4 text-[#36135d]" />
            <span>Loading weekly merchant payout schedule...</span>
          </div>
        ) : schedule ? (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100">
                <div className="text-[10px] font-bold uppercase text-[#36135d] flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Scheduled Monday Dispatch</span>
                </div>
                <div className="text-sm font-black text-gray-900 mt-1">
                  {schedule.next_dispatch_monday_label}
                </div>
                <div className="text-[11px] text-gray-600 mt-0.5">
                  Includes Sat&ndash;Fri cutoff: <strong>{schedule.preview_report.period_label}</strong>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80">
                <div className="text-[10px] font-bold uppercase text-gray-600 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Current Cycle Cutoff (Sat &rarr; Fri)</span>
                </div>
                <div className="text-sm font-black text-gray-900 mt-1">
                  {schedule.accumulating_period_label}
                </div>
                <div className="text-[11px] text-gray-600 mt-0.5">
                  Report sent on: <strong>{schedule.accumulating_monday_label}</strong>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                <div className="text-[10px] font-bold uppercase text-emerald-800">
                  Notification Email Recipients ({schedule.recipients.length})
                </div>
                {schedule.recipients.length === 0 ? (
                  <div className="text-[11px] text-amber-800 font-semibold mt-1">
                    No active notification emails configured.
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {schedule.recipients.map((r) => (
                      <span
                        key={r.id}
                        className="px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-[10px] font-semibold text-gray-800"
                      >
                        {r.email}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-2 flex items-center justify-between text-[10px] text-gray-500">
                  <span>
                    {schedule.last_sent_monday
                      ? `Last sent for ${schedule.last_sent_monday}`
                      : 'Not dispatched yet'}
                  </span>
                  <Link
                    href="/thyaga-portal-admin/email-settings"
                    className="font-bold text-[#36135d] hover:underline"
                  >
                    Manage Emails &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Summary Strip + Merchant List for Pending Monday Report */}
            <div className="border border-gray-200 rounded-xl overflow-hidden">
              <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-gray-800">
                  Monday ({schedule.next_dispatch_monday}) Settlement Preview ({schedule.preview_report.period_label})
                </span>
                <div className="flex flex-wrap gap-4 font-bold text-[11px]">
                  <span>{schedule.preview_report.summary.merchants_count} Merchants</span>
                  <span>{schedule.preview_report.summary.total_orders} Orders</span>
                  <span>Gross: Rs. {schedule.preview_report.summary.gross_sales.toLocaleString()}</span>
                  <span className="text-emerald-700">
                    Net Payable: Rs. {schedule.preview_report.summary.net_payable.toLocaleString()}
                  </span>
                </div>
              </div>

              {schedule.preview_report.merchants.length === 0 ? (
                <div className="p-6 text-center text-gray-400">
                  No merchant orders recorded yet in the {schedule.preview_report.period_label} Sat&ndash;Fri window.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-white text-gray-500 uppercase text-[10px] border-b border-gray-100">
                      <tr>
                        <th className="p-2.5">Merchant</th>
                        <th className="p-2.5 text-right">Orders</th>
                        <th className="p-2.5 text-right">Units</th>
                        <th className="p-2.5 text-right">Gross Sales</th>
                        <th className="p-2.5 text-right">Commission</th>
                        <th className="p-2.5 text-right">Net Payable</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {schedule.preview_report.merchants.map((m, idx) => (
                        <tr key={`${m.merchant_code}-${idx}`}>
                          <td className="p-2.5">
                            <span className="font-bold text-gray-900">{m.merchant_name}</span>
                            <span className="ml-2 text-[10px] text-gray-400">{m.merchant_code}</span>
                          </td>
                          <td className="p-2.5 text-right">{m.orders_count}</td>
                          <td className="p-2.5 text-right">{m.units_sold}</td>
                          <td className="p-2.5 text-right font-semibold">Rs. {m.gross_sales.toLocaleString()}</td>
                          <td className="p-2.5 text-right text-amber-700">
                            Rs. {m.commission_amount.toLocaleString()} ({m.commission_rate}%)
                          </td>
                          <td className="p-2.5 text-right font-black text-emerald-700">
                            Rs. {m.net_payable.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>

      {/* Downloadable Reports Cards */}
      <div>
        <h2 className="text-sm font-black text-gray-900 uppercase tracking-wider mb-3">
          Downloadable CSV Reports
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REPORT_CARDS.map((card) => {
            const Icon = card.icon;
            const isBusy = downloadingType === card.type;

            return (
              <div
                key={card.type}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs flex flex-col justify-between gap-4 hover:border-purple-200 transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className={`w-10 h-10 rounded-xl ${card.accentBg} ${card.accentText} flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      CSV
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-black text-gray-900">{card.title}</h3>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{card.description}</p>
                  </div>

                  <div className="text-[10px] text-gray-400 bg-gray-50 rounded-lg p-2 border border-gray-100">
                    <span className="font-bold text-gray-600">Columns: </span>
                    {card.columnsHint}
                  </div>
                </div>

                {card.type === 'inventory' && (
                  <div className="text-xs">
                    <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">
                      Inventory Stock Filter
                    </label>
                    <select
                      value={stockState}
                      onChange={(e) => setStockState(e.target.value)}
                      className="w-full px-2.5 py-1.5 border border-gray-200 rounded-lg bg-gray-50 text-xs focus:outline-hidden"
                    >
                      <option value="">All Stock Levels</option>
                      <option value="in_stock">In Stock Only</option>
                      <option value="low_stock">Low Stock Only</option>
                      <option value="out_of_stock">Out of Stock Only</option>
                    </select>
                  </div>
                )}

                <button
                  type="button"
                  disabled={downloadingType !== null}
                  onClick={() => handleDownload(card.type)}
                  className="w-full bg-[#36135d] hover:bg-[#a7144c] text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {isBusy ? (
                    <>
                      <Spinner className="w-3.5 h-3.5" />
                      <span>Preparing CSV...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Download {card.title.split(' ')[0]} Report</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Breakdown Previews */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-black text-gray-900">Live Report Preview</h3>
            <p className="text-[11px] text-gray-500">Top 15 rows matching your current filters</p>
          </div>

          <div className="inline-flex p-1 bg-gray-100 rounded-xl gap-1">
            <button
              type="button"
              onClick={() => setPreviewTab('merchants')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                previewTab === 'merchants' ? 'bg-white text-[#36135d] shadow-2xs' : 'text-gray-600'
              }`}
            >
              Merchant Settlements
            </button>
            <button
              type="button"
              onClick={() => setPreviewTab('products')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                previewTab === 'products' ? 'bg-white text-[#36135d] shadow-2xs' : 'text-gray-600'
              }`}
            >
              Top Selling Products
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-12 flex flex-col items-center justify-center text-gray-400">
              <BrandLoader className="mb-2" />
              <span className="text-xs font-semibold">Generating preview...</span>
            </div>
          ) : previewTab === 'merchants' ? (
            !summary?.merchant_settlements?.length ? (
              <div className="p-12 text-center text-xs text-gray-400">
                No merchant sales found for the selected filters.
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100">
                  <tr>
                    <th className="p-3">Merchant</th>
                    <th className="p-3 text-right">Orders</th>
                    <th className="p-3 text-right">Units Sold</th>
                    <th className="p-3 text-right">Gross Sales</th>
                    <th className="p-3 text-right">Commission</th>
                    <th className="p-3 text-right">Net Payable</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {summary.merchant_settlements.map((row, idx) => (
                    <tr key={`${row.merchant_code}-${idx}`} className="hover:bg-gray-50/50">
                      <td className="p-3">
                        <div className="font-bold text-gray-900">{row.merchant_name}</div>
                        <div className="text-[10px] text-gray-400">{row.merchant_code}</div>
                      </td>
                      <td className="p-3 text-right font-semibold">{row.orders_count}</td>
                      <td className="p-3 text-right font-semibold">{row.units_sold}</td>
                      <td className="p-3 text-right font-bold">Rs. {row.gross_sales.toLocaleString()}</td>
                      <td className="p-3 text-right text-amber-700 font-semibold">
                        Rs. {row.commission_amount.toLocaleString()} ({row.commission_rate}%)
                      </td>
                      <td className="p-3 text-right font-black text-emerald-700">
                        Rs. {row.net_payable.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : !summary?.top_products?.length ? (
            <div className="p-12 text-center text-xs text-gray-400">
              No product sales found for the selected filters.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] border-b border-gray-100">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Merchant</th>
                  <th className="p-3 text-right">Units Sold</th>
                  <th className="p-3 text-right">Current Stock</th>
                  <th className="p-3 text-right">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {summary.top_products.map((row, idx) => (
                  <tr key={`${row.sku}-${idx}`} className="hover:bg-gray-50/50">
                    <td className="p-3">
                      <div className="font-bold text-gray-900">{row.product_name}</div>
                      {row.sku && <div className="text-[10px] text-gray-400">SKU: {row.sku}</div>}
                    </td>
                    <td className="p-3 text-gray-600">{row.category || '-'}</td>
                    <td className="p-3 text-gray-600">{row.merchant || '-'}</td>
                    <td className="p-3 text-right font-bold">{row.units_sold}</td>
                    <td className="p-3 text-right">{row.current_stock}</td>
                    <td className="p-3 text-right font-black text-[#36135d]">
                      Rs. {row.revenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
