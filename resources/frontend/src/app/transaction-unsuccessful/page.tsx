'use client';

import React, { Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import PaymentStatusView from '@/components/payment/PaymentStatusView';

export default function TransactionUnsuccessfulPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#36135d]" />
        </div>
      }
    >
      <PaymentStatusView variant="unsuccessful" />
    </Suspense>
  );
}
