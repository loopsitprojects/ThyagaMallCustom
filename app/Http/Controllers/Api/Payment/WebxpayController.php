<?php

namespace App\Http\Controllers\Api\Payment;

use App\Http\Controllers\Controller;
use App\Jobs\SendOrderPlacedEmails;
use App\Models\ActivityLog;
use App\Models\Order;
use App\Services\OrderStockService;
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

            // Paid after the order was given up on (failed or abandoned): take its stock again.
            $wasReleased = $order->stock_released_at !== null;
            if ($wasReleased) {
                app(OrderStockService::class)->reclaim($order);
                ActivityLog::record(
                    'PAYMENT_AFTER_RELEASE',
                    "WebXpay confirmed {$order->order_number} after its stock had been returned. Stock was taken again; check it before dispatch.",
                    'Order',
                    $order->id,
                    null,
                    $request,
                );
            }

            $order->update([
                'payment_status' => 'paid',
                'order_status' => in_array($order->order_status, ['pending', 'cancelled'], true) ? 'processing' : $order->order_status,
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

        // Record signed payment failures on pending orders and release any held Thyāga voucher.
        // Unsigned requests cannot be trusted (public callback URL), so leave them untouched.
        if (($result['is_signed'] ?? false) && $order->payment_status === 'pending') {
            $order->update([
                'payment_status' => 'failed',
                'order_status' => $order->order_status === 'pending' ? 'cancelled' : $order->order_status,
                'notes' => trim(($order->notes ? $order->notes."\n" : '')."[WebXpay Payment Failed: {$result['message']}]"),
            ]);

            // The customer checks out again for a new order, so this one's stock goes back on sale.
            app(OrderStockService::class)->release($order);

            ActivityLog::record(
                'PAYMENT_FAILED',
                "WebXpay reported unsuccessful payment for {$order->order_number}: {$result['message']}.",
                'Order',
                $order->id,
                null,
                $request,
            );

            app(ThyagaVoucherService::class)->releaseForOrder($order);
        }

        Log::warning('WebXpay payment not confirmed', ['order_number' => $order->order_number, 'message' => $result['message']]);

        $failedUrl = $this->webxpayService->getFrontendRedirectUrl($order->order_number, false, $result['message']);

        return redirect()->away($failedUrl);
    }
}
