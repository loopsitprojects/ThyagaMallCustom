import type { Order } from '@/types';

export type OrderPaymentStatus = Order['payment_status'] | string | null | undefined;

export interface PaymentStatusMeta {
  value: 'pending' | 'paid' | 'failed' | 'refunded';
  label: string;
  badgeClass: string;
  textClass: string;
}

export const PAYMENT_STATUS_OPTIONS: Array<{
  value: Order['payment_status'];
  label: string;
}> = [
  { value: 'pending', label: 'Payment Pending' },
  { value: 'paid', label: 'Payment Successful' },
  { value: 'failed', label: 'Unsuccessful Payment' },
  { value: 'refunded', label: 'Refunded' },
];

export function getPaymentStatusMeta(status: OrderPaymentStatus): PaymentStatusMeta {
  switch ((status || '').toLowerCase()) {
    case 'paid':
      return {
        value: 'paid',
        label: 'Payment Successful',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        textClass: 'text-emerald-700',
      };
    case 'failed':
      return {
        value: 'failed',
        label: 'Unsuccessful Payment',
        badgeClass: 'bg-red-100 text-red-800 border-red-200',
        textClass: 'text-red-700',
      };
    case 'refunded':
      return {
        value: 'refunded',
        label: 'Refunded',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
        textClass: 'text-slate-700',
      };
    default:
      return {
        value: 'pending',
        label: 'Payment Pending',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
        textClass: 'text-amber-700',
      };
  }
}
