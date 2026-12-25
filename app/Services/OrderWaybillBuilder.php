<?php

namespace App\Services;

use App\Models\Order;
use Barryvdh\DomPDF\Facade\Pdf;

/**
 * Builds an order's merchant waybills: one sheet per merchant listing that merchant's items.
 */
class OrderWaybillBuilder
{
    /**
     * Build structured waybills grouped by merchant for an order.
     *
     * @param  array<string, mixed>  $overrides
     * @return array{order: array<string, mixed>, waybills: array<int, array<string, mixed>>}
     */
    public function build(Order $order, array $overrides = []): array
    {
        $order->loadMissing(['items.product.merchant']);

        $groups = [];
        foreach ($order->items as $item) {
            $merchant = $item->product?->merchant;
            $merchantKey = $merchant ? (string) $merchant->id : 'direct';

            if (! isset($groups[$merchantKey])) {
                $groups[$merchantKey] = [
                    'merchant' => [
                        'id' => $merchant?->id ?? null,
                        'name' => $merchant?->name ?? 'Thyaga In-House / Direct',
                        'code' => $merchant?->code ?? 'DIRECT',
                        'phone' => $merchant?->phone ?? (string) config('thyaga.waybill.dispatch_contact', 'JOY- 0710982629'),
                        'contact_person' => $merchant?->contact_person ?? 'Thyaga Operations',
                        'email' => $merchant?->email ?? null,
                        'address' => $merchant?->address ?? (string) config('thyaga.waybill.store_address', 'No.2 Sulaiman Terrace, Colombo 5'),
                        'city' => $merchant?->city ?? 'Colombo 5',
                    ],
                    'items' => [],
                    'subtotal' => 0.0,
                ];
            }

            $unitPrice = (float) $item->unit_price;
            $qty = (int) $item->quantity;
            $totalPrice = (float) $item->total_price ?: ($unitPrice * $qty);

            $groups[$merchantKey]['items'][] = [
                'id' => $item->id,
                'product_id' => $item->product_id,
                'product_name' => $item->product_name,
                'sku' => $item->product?->sku ?? '',
                'quantity' => $qty,
                'unit_price' => $unitPrice,
                'total_price' => $totalPrice,
            ];

            $groups[$merchantKey]['subtotal'] += $totalPrice;
        }

        $waybills = [];
        $defaultDeliveryDate = trim((string) ($overrides['delivery_date'] ?? '')) ?: (string) config('thyaga.waybill.default_delivery_date', 'Within 24 hours');
        $defaultDeliveryAddress = trim((string) ($overrides['delivery_address'] ?? '')) ?: (string) config('thyaga.waybill.default_delivery_address', 'THYAGA OFFICE');
        $storeAddress = trim((string) ($overrides['store_address'] ?? '')) ?: (string) config('thyaga.waybill.store_address', 'No.2 Sulaiman Terrace, Colombo 5');
        $dispatchContact = trim((string) ($overrides['dispatch_contact'] ?? '')) ?: (string) config('thyaga.waybill.dispatch_contact', 'JOY- 0710982629');

        foreach ($groups as $group) {
            $subtotal = round((float) $group['subtotal'], 2);
            $deliveryCharges = 0.00;
            $grandTotal = round($subtotal + $deliveryCharges, 2);

            $waybills[] = [
                'merchant' => $group['merchant'],
                'order_no' => $order->order_number,
                'order_id' => $order->id,
                'date' => $order->created_at ? $order->created_at->format('d/m/Y') : now()->format('d/m/Y'),
                'delivery_date' => $defaultDeliveryDate,
                'delivery_address' => $defaultDeliveryAddress,
                'items' => $group['items'],
                'subtotal' => $subtotal,
                'delivery_charges' => $deliveryCharges,
                'grand_total' => $grandTotal,
                'store_address' => $storeAddress,
                'dispatch_contact' => $dispatchContact,
                'pickup_label' => 'Pickup-',
                'delivery_label' => 'Delivery-',
            ];
        }

        return [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'created_at' => $order->created_at,
                'customer_name' => $order->customer_name,
                'customer_phone' => $order->customer_phone,
                'shipping_address' => $order->shipping_address,
                'shipping_city' => $order->shipping_city,
                'payment_method' => $order->payment_method,
                'order_status' => $order->order_status,
            ],
            'waybills' => $waybills,
        ];
    }

    /**
     * Resolve an inline-safe logo URI so standalone blob print tabs always display the logo.
     */
    public function logoUrl(): string
    {
        $logoPath = public_path('logo.png');
        if (is_file($logoPath)) {
            $contents = file_get_contents($logoPath);
            if ($contents !== false) {
                return 'data:image/png;base64,'.base64_encode($contents);
            }
        }

        $frontendUrl = rtrim((string) config('app.frontend_url', ''), '/');

        return $frontendUrl !== '' ? $frontendUrl.'/logo.png' : asset('logo.png');
    }

    /**
     * Every merchant's waybill for an order as an A4 PDF, one page per merchant.
     */
    public function renderPdf(Order $order): string
    {
        $data = $this->build($order);

        return Pdf::loadView('admin.waybill-pdf', [
            'order' => $data['order'],
            'waybills' => $data['waybills'],
            'logoUrl' => $this->pdfLogoUrl(),
        ])->setPaper('a4')->setOption('isFontSubsettingEnabled', true)->output();
    }

    /**
     * A small copy of the logo for the PDF: the full-size one makes every attachment close to 1 MB.
     */
    private function pdfLogoUrl(): string
    {
        $logo = is_file(public_path('logo.png')) ? @imagecreatefrompng(public_path('logo.png')) : false;
        if ($logo === false) {
            return $this->logoUrl();
        }

        $small = imagescale($logo, 360);
        imagesavealpha($small, true);
        ob_start();
        imagepng($small, null, 9);

        return 'data:image/png;base64,'.base64_encode((string) ob_get_clean());
    }
}
