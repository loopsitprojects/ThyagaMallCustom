<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/**
 * Weekly Monday merchant payment settlement summary emailed to active notification recipients.
 */
class WeeklyMerchantPaymentReport extends Mailable
{
    /**
     * @param  array<string, mixed>  $report
     */
    public function __construct(
        public array $report,
        public string $csvContent
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '['.config('app.name').'] Weekly Merchant Payment Report — '.$this->report['report_monday'],
        );
    }

    public function content(): Content
    {
        $frontendUrl = rtrim((string) config('app.frontend_url'), '/');

        return new Content(
            view: 'emails.weekly-merchant-payment-report',
            with: [
                'report' => $this->report,
                'logoPath' => public_path('logo.png'),
                'logoUrl' => "{$frontendUrl}/logo.png",
                'reportsUrl' => "{$frontendUrl}/thyaga-portal-admin/reports/",
            ],
        );
    }

    /**
     * @return list<Attachment>
     */
    public function attachments(): array
    {
        $filename = 'thyaga_merchant_payment_report_'.$this->report['report_monday'].'.csv';

        return [
            Attachment::fromData(fn () => $this->csvContent, $filename)
                ->withMime('text/csv'),
        ];
    }
}
