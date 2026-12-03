<?php

namespace App\Http\Resources;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

/**
 * An order as shown on the success and tracking pages, which anyone holding the order number can open.
 * Contact details are masked unless the signed-in customer owns the order; internal fields
 * (notes, voucher redemption reference, account id) are never included.
 *
 * @mixin Order
 */
class PublicOrderResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $viewer = auth('sanctum')->user();
        $isOwner = $viewer instanceof User && $this->user_id !== null && $viewer->id === $this->user_id;
        $isPickup = $this->delivery_method === 'pickup';

        return [
            'order_number' => $this->order_number,
            'customer_name' => $isOwner ? $this->customer_name : Str::before(trim($this->customer_name), ' '),
            'customer_email' => $isOwner ? $this->customer_email : $this->maskEmail($this->customer_email),
            'customer_phone' => $isOwner ? $this->customer_phone : '******'.substr($this->customer_phone, -3),
            // A pickup order's address is the store's own, so it isn't private.
            'shipping_address' => $isOwner || $isPickup ? $this->shipping_address : 'Address on file',
            'shipping_city' => $this->shipping_city,
            'shipping_postal_code' => $isOwner ? $this->shipping_postal_code : null,
            'delivery_method' => $this->delivery_method,
            'subtotal' => $this->subtotal,
            'discount' => $this->discount,
            'shipping_fee' => $this->shipping_fee,
            'total' => $this->total,
            'voucher_code' => $this->voucher_code ? '****'.substr($this->voucher_code, -3) : null,
            'payment_method' => $this->payment_method,
            'payment_status' => $this->payment_status,
            'order_status' => $this->order_status,
            'created_at' => $this->created_at,
            'items' => $this->items->map(fn (OrderItem $item): array => $item->only([
                'id', 'product_id', 'product_name', 'product_image', 'unit_price', 'quantity', 'total_price',
            ])),
        ];
    }

    private function maskEmail(string $email): string
    {
        return substr($email, 0, 1).'***@'.Str::after($email, '@');
    }
}
