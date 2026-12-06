<?php

namespace App\Services;

use App\Models\Order;

/**
 * Separates an order's line items by merchant with unit and line cost totals
 * for staff notifications and one-tick merchant dispatch emails.
 */
class OrderMerchantSeparator
{
    /**
     * @return array<int, array{
     *     merchant_id: ?int,
     *     merchant_name: string,
     *     merchant_code: string,
     *     merchant_email: ?string,
     *     merchant_phone: ?string,
     *     contact_person: ?string,
     *     items: array<int, array{
     *         product_name: string,
     *         sku: string,
     *         quantity: int,
     *         unit_price: float,
     *         total_price: float,
     *         unit_cost: ?float,
     *         line_cost_total: ?float,
     *     }>,
     *     item_count: int,
     *     cost_subtotal: float,
     *     has_all_costs: bool,
     *     retail_subtotal: float,
     *     sent_at: ?string,
     *     sent_to_email: ?string,
     * }>
     */
    public static function separate(Order $order): array
    {
        $order->loadMissing(['items.product.merchant', 'merchantDispatches']);

        $dispatchesByMerchant = $order->merchantDispatches->keyBy(
            fn ($dispatch) => $dispatch->merchant_id === null ? 'direct' : (string) $dispatch->merchant_id
        );

        $groups = [];
        foreach ($order->items as $item) {
            $merchant = $item->product?->merchant;
            $key = $merchant ? (string) $merchant->id : 'direct';

            if (! isset($groups[$key])) {
                $dispatch = $dispatchesByMerchant->get($key);

                $groups[$key] = [
                    'merchant_id' => $merchant?->id,
                    'merchant_name' => $merchant?->name ?? 'Thyaga In-House / Direct',
                    'merchant_code' => $merchant?->code ?? 'DIRECT',
                    'merchant_email' => $merchant?->email,
                    'merchant_phone' => $merchant?->phone,
                    'contact_person' => $merchant?->contact_person,
                    'items' => [],
                    'item_count' => 0,
                    'cost_subtotal' => 0.0,
                    'has_all_costs' => true,
                    'retail_subtotal' => 0.0,
                    'sent_at' => $dispatch?->sent_at?->toIso8601String(),
                    'sent_to_email' => $dispatch?->recipient_email,
                ];
            }

            $qty = (int) $item->quantity;
            $unitPrice = (float) $item->unit_price;
            $totalPrice = (float) $item->total_price ?: ($unitPrice * $qty);
            $unitCost = $item->product?->cost_price !== null ? (float) $item->product->cost_price : null;
            $lineCostTotal = $unitCost !== null ? round($unitCost * $qty, 2) : null;

            $groups[$key]['items'][] = [
                'product_name' => $item->product_name,
                'sku' => (string) ($item->product?->sku ?? ''),
                'quantity' => $qty,
                'unit_price' => $unitPrice,
                'total_price' => $totalPrice,
                'unit_cost' => $unitCost,
                'line_cost_total' => $lineCostTotal,
            ];

            $groups[$key]['item_count'] += $qty;
            $groups[$key]['retail_subtotal'] = round($groups[$key]['retail_subtotal'] + $totalPrice, 2);

            if ($lineCostTotal !== null) {
                $groups[$key]['cost_subtotal'] = round($groups[$key]['cost_subtotal'] + $lineCostTotal, 2);
            } else {
                $groups[$key]['has_all_costs'] = false;
            }
        }

        return array_values($groups);
    }
}
