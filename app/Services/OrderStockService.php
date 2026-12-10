<?php

namespace App\Services;

use App\Models\FlashSaleItem;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

/**
 * Gives an order's stock (and any flash-sale allowance it used) back when the order is
 * cancelled, its payment fails or is abandoned, or it is deleted. Each order is released
 * at most once, tracked by `orders.stock_released_at`.
 */
class OrderStockService
{
    /**
     * Return the order's units to stock. Returns how many units went back (0 if already released).
     */
    public function release(Order $order): int
    {
        return DB::transaction(function () use ($order): int {
            $locked = Order::whereKey($order->getKey())->lockForUpdate()->first();

            if ($locked === null || $locked->stock_released_at !== null) {
                return 0;
            }

            $restoredUnits = $this->adjust($locked, +1);

            $locked->forceFill(['stock_released_at' => now()])->save();
            $order->setRawAttributes($locked->getAttributes(), true);

            return $restoredUnits;
        });
    }

    /**
     * Take stock again for an order whose stock was released (for example a payment that is
     * confirmed after the order was given up on). Stock may go below zero; staff will see it.
     */
    public function reclaim(Order $order): int
    {
        return DB::transaction(function () use ($order): int {
            $locked = Order::whereKey($order->getKey())->lockForUpdate()->first();

            if ($locked === null || $locked->stock_released_at === null) {
                return 0;
            }

            $takenUnits = $this->adjust($locked, -1);

            $locked->forceFill(['stock_released_at' => null])->save();
            $order->setRawAttributes($locked->getAttributes(), true);

            return $takenUnits;
        });
    }

    /**
     * Apply each line's quantity to product stock and flash-sale sold counts, in a fixed order to avoid deadlocks.
     *
     * @param  1|-1  $direction  +1 returns units, -1 takes them again.
     */
    private function adjust(Order $order, int $direction): int
    {
        /** @var array<int, int> $productUnits */
        $productUnits = [];
        /** @var array<int, int> $flashUnits */
        $flashUnits = [];

        foreach ($order->items()->get() as $item) {
            $quantity = (int) $item->quantity;
            if ($quantity <= 0) {
                continue;
            }
            if ($item->product_id) {
                $productUnits[(int) $item->product_id] = ($productUnits[(int) $item->product_id] ?? 0) + $quantity;
            }
            if ($item->flash_sale_item_id) {
                $flashUnits[(int) $item->flash_sale_item_id] = ($flashUnits[(int) $item->flash_sale_item_id] ?? 0) + $quantity;
            }
        }

        ksort($productUnits);
        ksort($flashUnits);

        $units = 0;
        foreach ($productUnits as $productId => $quantity) {
            $product = Product::lockForUpdate()->find($productId);
            if ($product === null) {
                continue;
            }
            $direction > 0
                ? $product->increment('stock_quantity', $quantity)
                : $product->decrement('stock_quantity', $quantity);
            $units += $quantity;
        }

        foreach ($flashUnits as $flashItemId => $quantity) {
            $flashItem = FlashSaleItem::lockForUpdate()->find($flashItemId);
            if ($flashItem === null) {
                continue;
            }
            $flashItem->quantity_sold = $direction > 0
                ? max(0, $flashItem->quantity_sold - $quantity)
                : $flashItem->quantity_sold + $quantity;
            $flashItem->save();
        }

        return $units;
    }
}
