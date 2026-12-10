<?php

namespace App\Console\Commands;

use App\Models\ActivityLog;
use App\Models\Order;
use App\Services\OrderStockService;
use App\Services\ThyagaVoucherService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * Card (WebXpay) orders take their stock as soon as they are placed. When the shopper leaves the
 * payment page without paying, nothing comes back from WebXpay, so this gives the stock and any
 * Thyāga voucher hold back after a while. A payment that still arrives later takes the stock again.
 */
class ReleaseUnpaidOnlineOrders extends Command
{
    protected $signature = 'thyaga:release-unpaid-orders {--minutes=60 : How long an unpaid card order keeps its stock}';

    protected $description = 'Cancel card orders left unpaid and return their stock and voucher holds';

    public function handle(OrderStockService $stock, ThyagaVoucherService $thyaga): int
    {
        $minutes = max(15, (int) $this->option('minutes'));
        $released = 0;

        $orderIds = Order::whereIn('payment_method', ['card', 'webxpay'])
            ->where('payment_status', 'pending')
            ->where('order_status', 'pending')
            ->whereNull('stock_released_at')
            ->where('total', '>', 0)
            ->where('created_at', '<=', now()->subMinutes($minutes))
            ->orderBy('id')
            ->limit(100)
            ->pluck('id');

        foreach ($orderIds as $orderId) {
            try {
                $order = DB::transaction(function () use ($orderId, $stock, $minutes): ?Order {
                    $order = Order::whereKey($orderId)
                        ->where('payment_status', 'pending')
                        ->where('order_status', 'pending')
                        ->lockForUpdate()
                        ->first();

                    if ($order === null) {
                        return null;
                    }

                    $order->update([
                        'payment_status' => 'failed',
                        'order_status' => 'cancelled',
                        'notes' => trim(($order->notes ? $order->notes."\n" : '')."[Card payment not completed within {$minutes} minutes; order cancelled and stock returned]"),
                    ]);
                    $stock->release($order);

                    return $order;
                });
            } catch (Throwable $e) {
                Log::error('Could not release unpaid order', ['order_id' => $orderId, 'error' => $e->getMessage()]);

                continue;
            }

            if ($order === null) {
                continue;
            }

            $thyaga->releaseForOrder($order);
            ActivityLog::record(
                'PAYMENT_ABANDONED',
                "Card payment for {$order->order_number} was not completed within {$minutes} minutes. Order cancelled and stock returned.",
                'Order',
                $order->id,
            );
            $released++;
        }

        $this->info("Released {$released} unpaid card order(s).");

        return self::SUCCESS;
    }
}
