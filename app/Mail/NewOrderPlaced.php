<?php

namespace App\Mail;

use App\Models\Order;
use App\Services\OrderMerchantSeparator;
use App\Services\OrderWaybillBuilder;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/**
 * "New order" alert sent to the store's notification recipients.
 */
class NewOrderPlaced extends Mailable
{
    public const PAYMENT_METHOD_LABELS = [
        'cod' => 'Cash on Delivery',
        'card' => 'Pay Online - Cards & Mobile Wallets',
        'webxpay' => 'Pay Online - Cards & Mobile Wallets',
        'cash_transfer' => 'Cash / Bank Transfer (Mention Product)',
        'voucher' => 'Thyāga Voucher',
        'voucher_cod' => 'Thyāga Voucher + Cash on Delivery',
    ];

    /**
     * The shopper-facing name of how the order is paid. Cash on a store pickup order is paid at the store.
     */
    public static function paymentMethodLabel(Order $order): string
    {
        if ($order->payment_method === 'cod' && $order->delivery_method === 'pickup') {
            return 'Pay at Store';
        }

        return self::PAYMENT_METHOD_LABELS[$order->payment_method] ?? ucfirst((string) $order->payment_method);
    }

    public function __construct(public Order $order)
    {
        $this->order->loadMissing('items.product.merchant');
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '['.config('app.name')."]: You've got a new order: #{$this->order->order_number}",
            replyTo: [new Address($this->order->customer_email, $this->order->customer_name)],
        );
    }

    public function content(): Content
    {
        $frontendUrl = rtrim((string) config('app.frontend_url'), '/');

        return new Content(
            view: 'emails.order',
            with: [
                'isStoreCopy' => true,
                'merchantGroups' => OrderMerchantSeparator::separate($this->order),
                'heading' => "New order: #{$this->order->order_number}",
                'intro' => "You've received a new order from {$this->order->customer_name}:",
                'paymentMethodLabel' => self::paymentMethodLabel($this->order),
                'logoPath' => public_path('logo.png'),
                'logoUrl' => "{$frontendUrl}/logo.png",
                'orderUrl' => "{$frontendUrl}/thyaga-portal-admin/orders/?search=".urlencode($this->order->order_number),
            ],
        );
    }

    /**
     * The order's merchant waybills as a PDF, one page per merchant.
     *
     * @return array<int, Attachment>
     */
    public function attachments(): array
    {
        return [
            Attachment::fromData(
                fn (): string => app(OrderWaybillBuilder::class)->renderPdf($this->order),
                "Waybills-{$this->order->order_number}.pdf",
            )->withMime('application/pdf'),
        ];
    }
}
