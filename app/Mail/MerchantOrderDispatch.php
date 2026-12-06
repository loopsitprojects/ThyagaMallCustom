<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/**
 * Separated merchant purchase/collection order showing only that merchant's items and cost prices.
 */
class MerchantOrderDispatch extends Mailable
{
    /**
     * @param  array<string, mixed>  $merchantGroup
     */
    public function __construct(
        public Order $order,
        public array $merchantGroup,
    ) {}

    public function envelope(): Envelope
    {
        $merchantName = (string) ($this->merchantGroup['merchant_name'] ?? 'Merchant');

        return new Envelope(
            subject: '['.config('app.name')."] Merchant Order #{$this->order->order_number} — {$merchantName}",
        );
    }

    public function content(): Content
    {
        $frontendUrl = rtrim((string) config('app.frontend_url'), '/');

        return new Content(
            view: 'emails.merchant-order-dispatch',
            with: [
                'order' => $this->order,
                'merchantGroup' => $this->merchantGroup,
                'logoPath' => public_path('logo.png'),
                'logoUrl' => "{$frontendUrl}/logo.png",
                'storeAddress' => (string) config('thyaga.waybill.store_address', 'No.2 Sulaiman Terrace, Colombo 5'),
                'dispatchContact' => (string) config('thyaga.waybill.dispatch_contact', 'JOY- 0710982629'),
                'deliveryWindow' => (string) config('thyaga.waybill.default_delivery_date', 'Within 24 hours'),
                'deliveryDestination' => (string) config('thyaga.waybill.default_delivery_address', 'THYAGA OFFICE'),
            ],
        );
    }
}
