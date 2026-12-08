<?php

namespace App\Http\Controllers\Api\Payment;

use App\Http\Controllers\Controller;
use App\Jobs\SendOrderPlacedEmails;
use App\Models\ActivityLog;
use App\Models\Order;
use App\Services\ThyagaVoucherService;
use App\Services\WebxpayService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class WebxpayController extends Controller
{
    protected WebxpayService $webxpayService;

    public function __construct(WebxpayService $webxpayService)
    {
        $this->webxpayService = $webxpayService;
    }

    /**
     * Handle payment return / callback from WebXpay gateway
     */
    public function callback(Request $request)
    {
        $result = $this->webxpayService->verifyCallback($request);
        $orderNumber = $result['order_number'];

        Log::info('WebXpay callback processing', [
            'order_number' => $orderNumber,
            'status' => $result['status'],
            'transaction_id' => $result['transaction_id'],
        ]);

        $order = null;
        if ($orderNumber) {
            $order = Order::where('order_number', $orderNumber)->first();
        }

        if (! $order) {
            Log::error('WebXpay Callback: Order not found for reference '.($orderNumber ?: 'empty'));
            $fallbackUrl = $this->webxpayService->getFrontendRedirectUrl('', false, 'Order reference not recognized');

            return redirect()->away($fallbackUrl);
        }

        // Already settled (e.g. gateway retried the callback) — don't process twice.
        if ($order->payment_status === 'paid') {
            return redirect()->away($this->webxpayService->getFrontendRedirectUrl(
                $order->order_number,
                true,
                null,
                $result['transaction_id'] ?? null
            ));
        }

        if ($result['is_valid'] && $result['status'] === 'success') {
            $expectedAmount = $this->webxpayService->chargeableAmount($order);
            $paidAmount = $result['amount'] ?? null;

            // Charged, but for the wrong amount: don't release goods, and keep the voucher hold for staff to resolve.
            if ($paidAmount !== null && abs((float) $paidAmount - (float) $expectedAmount) > 0.009) {
                Log::error('WebXpay paid amount does not match the order', ['order_number' => $order->order_number]);
                ActivityLog::record('PAYMENT_AMOUNT_MISMATCH', "WebXpay reported Rs. {$paidAmount} for {$order->order_number}, expected Rs. {$expectedAmount}. Order left unpaid.", 'Order', $order->id, null, $request);

                return redirect()->away($this->webxpayService->getFrontendRedirectUrl($order->order_number, false, 'We could not confirm your payment amount. Please contact us with your order number.'));
            }

            $order->update([
                'payment_status' => 'paid',
                'order_status' => $order->order_status === 'pending' ? 'processing' : $order->order_status,
                'notes' => trim(($order->notes ? $order->notes."\n" : '')."[WebXpay Transaction ID: {$result['transaction_id']}]"),
            ]);

            // WebXpay's standard response doesn't say how much was paid, so staff get the figure to check.
            ActivityLog::record(
                'PAYMENT_CONFIRMED',
                "WebXpay confirmed {$order->order_number} (reference {$result['transaction_id']})."
                    .($paidAmount === null ? " Check Rs. {$expectedAmount} was received in the WebXpay portal before dispatch." : '')
                    .($this->webxpayService->isSandbox() ? ' SANDBOX payment: no real money was taken.' : ''),
                'Order',
                $order->id,
                null,
                $request,
            );

            // Finalize / burn held Thyāga voucher if applied
            app(ThyagaVoucherService::class)->completeForOrder($order);

            SendOrderPlacedEmails::dispatchAfterResponse($order);

            $successUrl = $this->webxpayService->getFrontendRedirectUrl(
                $order->order_number,
                true,
                null,
                $result['transaction_id'] ?? null
            );

            return redirect()->away($successUrl);
        }

        // Failed, cancelled or unverifiable payment — leave the order untouched
        // (unsigned requests are attacker-controllable, so don't write their text to the order).
        // Only a failure WebXpay signed releases the voucher hold, so forged requests can't cancel it.
        if (($result['is_signed'] ?? false) && $order->payment_status === 'pending') {
            app(ThyagaVoucherService::class)->releaseForOrder($order);
        }

        Log::warning('WebXpay payment not confirmed', ['order_number' => $order->order_number, 'message' => $result['message']]);

        $failedUrl = $this->webxpayService->getFrontendRedirectUrl($order->order_number, false, $result['message']);

        return redirect()->away($failedUrl);
    }
}
