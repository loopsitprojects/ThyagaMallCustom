'use client';

import React, { Suspense } from 'react';
import PaymentStatusView from '@/components/payment/PaymentStatusView';
import BrandLoader from '@/components/common/BrandLoader';

export default function PaymentReceivedPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <BrandLoader />
        </div>
      }
    >
      <PaymentStatusView variant="received" />
    </Suspense>
  );
}
