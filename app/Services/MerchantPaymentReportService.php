<?php

namespace App\Services;

use App\Mail\WeeklyMerchantPaymentReport;
use App\Models\ActivityLog;
use App\Models\Admin;
use App\Models\Order;
use App\Models\OrderNotificationRecipient;
use App\Models\SiteSetting;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

/**
 * Generates and emails the weekly Monday merchant payment settlement report.
 *
 * Cutoff schedule rule:
 * - Generated every Monday (e.g. Mon Dec 7).
 * - Includes non-cancelled orders placed from the preceding Saturday 00:00:00 (9 days before Monday)
 *   through Friday 23:59:59 (3 days before Monday).
 * - Orders placed on Sat, Sun, Mon ... Fri move into the following Monday's report.
 */
class MerchantPaymentReportService
{
    public const SETTING_ENABLED = 'merchant_payment_report_enabled';

    public const SETTING_LAST_SENT_MONDAY = 'merchant_payment_report_last_sent_monday';

    public const SETTING_LAST_SENT_AT = 'merchant_payment_report_last_sent_at';

    public const SETTING_LAST_SENT_RECIPIENTS = 'merchant_payment_report_last_sent_recipients';

    public function timezone(): string
    {
        return (string) config('app.timezone', 'Asia/Colombo');
    }

    public function isEnabled(): bool
    {
        $val = SiteSetting::getValue(self::SETTING_ENABLED);

        return $val === null ? true : $val === '1';
    }

    public function setEnabled(bool $enabled): void
    {
        SiteSetting::setValue(self::SETTING_ENABLED, $enabled ? '1' : '0');
    }

    /**
     * Compute the exact Sat -> Fri order window for a given Monday dispatch date.
     *
     * @return array{
     *     report_monday: CarbonImmutable,
     *     period_start: CarbonImmutable,
     *     period_end: CarbonImmutable
     * }
     */
    public function windowForReportMonday(CarbonInterface $referenceDate): array
    {
        $tz = $this->timezone();
        $date = CarbonImmutable::instance($referenceDate)->setTimezone($tz);

        // Snap to the Monday of that cycle: if already Monday use it; if Sat/Sun use next Monday; if Tue-Fri use previous Monday.
        if ($date->isMonday()) {
            $monday = $date->startOfDay();
        } elseif ($date->isSaturday() || $date->isSunday()) {
            $monday = $date->next(CarbonInterface::MONDAY)->startOfDay();
        } else {
            $monday = $date->previous(CarbonInterface::MONDAY)->startOfDay();
        }

        return [
            'report_monday' => $monday,
            'period_start' => $monday->subDays(9)->startOfDay(), // Saturday 00:00:00
            'period_end' => $monday->subDays(3)->endOfDay(),     // Friday 23:59:59
        ];
    }

    /**
     * Determine the upcoming Monday dispatch (whose Sat->Fri cutoff is either already closed over
     * the weekend or closes on the coming Friday) as well as the currently accumulating cycle.
     *
     * @return array{
     *     pending_dispatch_monday: CarbonImmutable,
     *     accumulating_monday: CarbonImmutable
     * }
     */
    public function scheduleDates(?CarbonInterface $now = null): array
    {
        $tz = $this->timezone();
        $current = ($now ? CarbonImmutable::instance($now) : CarbonImmutable::now($tz))->setTimezone($tz);

        if ($current->isMonday()) {
            $pendingMonday = $current->startOfDay();
            // New orders placed Monday belong to next Monday's cycle.
            $accumulatingMonday = $pendingMonday->addWeek();
        } elseif ($current->isSaturday() || $current->isSunday()) {
            // Weekend: the closing Sat->Fri cycle runs on this coming Monday; new Sat/Sun orders go to Monday + 7 days.
            $pendingMonday = $current->next(CarbonInterface::MONDAY)->startOfDay();
            $accumulatingMonday = $pendingMonday->addWeek();
        } else {
            // Tue–Fri: orders placed now still meet Friday's cutoff for the upcoming Monday report.
            $pendingMonday = $current->next(CarbonInterface::MONDAY)->startOfDay();
            $accumulatingMonday = $pendingMonday;
        }

        return [
            'pending_dispatch_monday' => $pendingMonday,
            'accumulating_monday' => $accumulatingMonday,
        ];
    }

    /**
     * Build structured merchant settlement data for the given Monday cutoff window.
     *
     * @return array{
     *     report_monday: string,
     *     report_monday_label: string,
     *     period_start: string,
     *     period_end: string,
     *     period_label: string,
     *     cutoff_rule: string,
     *     summary: array{
     *         merchants_count: int,
     *         total_orders: int,
     *         total_units: int,
     *         gross_sales: float,
     *         commission_amount: float,
     *         net_payable: float
     *     },
     *     merchants: list<array<string, mixed>>
     * }
     */
    public function buildReportForMonday(CarbonInterface $reportMonday): array
    {
        $window = $this->windowForReportMonday($reportMonday);
        $monday = $window['report_monday'];
        $periodStart = $window['period_start'];
        $periodEnd = $window['period_end'];

        $orders = Order::with(['items.product.merchant'])
            ->whereBetween('created_at', [$periodStart->subHours(14)->toDateTimeString(), $periodEnd->addHours(14)->toDateTimeString()])
            ->where('order_status', '!=', 'cancelled')
            ->orderBy('created_at')
            ->get();

        $groups = [];
        $allOrderIds = [];

        foreach ($orders as $order) {
            // Exact boundary check in app timezone so Sat 00:00:00 -> Fri 23:59:59 is strictly enforced.
            $createdLocal = $order->created_at?->copy()->setTimezone($this->timezone());
            if ($createdLocal && ($createdLocal->lt($periodStart) || $createdLocal->gt($periodEnd))) {
                continue;
            }

            foreach ($order->items as $item) {
                $merchant = $item->product?->merchant;
                $key = $merchant ? (string) $merchant->id : 'direct';

                if (! isset($groups[$key])) {
                    $groups[$key] = [
                        'merchant_id' => $merchant?->id,
                        'merchant_code' => $merchant?->code ?? 'DIRECT',
                        'merchant_name' => $merchant?->name ?? 'Thyaga In-House / Unassigned',
                        'contact_person' => $merchant?->contact_person ?? '',
                        'phone' => $merchant?->phone ?? '',
                        'email' => $merchant?->email ?? '',
                        'commission_rate' => round((float) ($merchant?->commission_rate ?? 0), 2),
                        'order_ids' => [],
                        'order_numbers' => [],
                        'units_sold' => 0,
                        'gross_sales' => 0.0,
                    ];
                }

                $lineTotal = (float) ($item->total_price ?: ((float) $item->unit_price * (int) $item->quantity));
                $groups[$key]['order_ids'][$order->id] = true;
                $groups[$key]['order_numbers'][$order->order_number] = true;
                $groups[$key]['units_sold'] += (int) $item->quantity;
                $groups[$key]['gross_sales'] += $lineTotal;
                $allOrderIds[$order->id] = true;
            }
        }

        $merchants = [];
        $totalUnits = 0;
        $totalGross = 0.0;
        $totalCommission = 0.0;
        $totalNet = 0.0;

        foreach ($groups as $g) {
            $gross = round($g['gross_sales'], 2);
            $rate = $g['commission_rate'];
            $commission = round($gross * ($rate / 100), 2);
            $netPayable = round($gross - $commission, 2);

            $totalUnits += $g['units_sold'];
            $totalGross += $gross;
            $totalCommission += $commission;
            $totalNet += $netPayable;

            $merchants[] = [
                'merchant_id' => $g['merchant_id'],
                'merchant_code' => $g['merchant_code'],
                'merchant_name' => $g['merchant_name'],
                'contact_person' => $g['contact_person'],
                'phone' => $g['phone'],
                'email' => $g['email'],
                'orders_count' => count($g['order_ids']),
                'order_numbers' => array_keys($g['order_numbers']),
                'units_sold' => $g['units_sold'],
                'gross_sales' => $gross,
                'commission_rate' => $rate,
                'commission_amount' => $commission,
                'net_payable' => $netPayable,
            ];
        }

        usort($merchants, fn (array $a, array $b) => $b['net_payable'] <=> $a['net_payable']);

        return [
            'report_monday' => $monday->toDateString(),
            'report_monday_label' => $monday->format('l, M j, Y'),
            'period_start' => $periodStart->toDateString(),
            'period_end' => $periodEnd->toDateString(),
            'period_label' => $periodStart->format('D, M j, Y').' - '.$periodEnd->format('D, M j, Y'),
            'cutoff_rule' => 'Orders placed Saturday 00:00 through Friday 23:59 are included in the upcoming Monday payout report.',
            'summary' => [
                'merchants_count' => count($merchants),
                'total_orders' => count($allOrderIds),
                'total_units' => $totalUnits,
                'gross_sales' => round($totalGross, 2),
                'commission_amount' => round($totalCommission, 2),
                'net_payable' => round($totalNet, 2),
            ],
            'merchants' => $merchants,
        ];
    }

    /**
     * Render a UTF-8 BOM CSV string for the weekly merchant payment report.
     *
     * @param  array<string, mixed>  $report
     */
    public function toCsvString(array $report): string
    {
        $handle = fopen('php://temp', 'r+');
        fprintf($handle, chr(0xEF).chr(0xBB).chr(0xBF));

        fputcsv($handle, [
            'Report Monday',
            'Cutoff Window (Sat-Fri)',
            'Merchant Code',
            'Merchant Name',
            'Contact Person',
            'Phone',
            'Email',
            'Orders Count',
            'Units Sold',
            'Gross Sales (LKR)',
            'Commission Rate (%)',
            'Commission Amount (LKR)',
            'Net Payable (LKR)',
            'Order Numbers',
        ]);

        foreach ($report['merchants'] as $row) {
            fputcsv($handle, [
                $report['report_monday'],
                $report['period_label'],
                $this->safeCsvCell($row['merchant_code']),
                $this->safeCsvCell($row['merchant_name']),
                $this->safeCsvCell($row['contact_person']),
                $this->safeCsvCell($row['phone']),
                $this->safeCsvCell($row['email']),
                $row['orders_count'],
                $row['units_sold'],
                number_format((float) $row['gross_sales'], 2, '.', ''),
                number_format((float) $row['commission_rate'], 2, '.', ''),
                number_format((float) $row['commission_amount'], 2, '.', ''),
                number_format((float) $row['net_payable'], 2, '.', ''),
                $this->safeCsvCell(implode('; ', $row['order_numbers'])),
            ]);
        }

        if ($report['merchants'] !== []) {
            $summary = $report['summary'];
            fputcsv($handle, [
                $report['report_monday'],
                $report['period_label'],
                'TOTAL',
                'All Merchants ('.$summary['merchants_count'].')',
                '',
                '',
                '',
                $summary['total_orders'],
                $summary['total_units'],
                number_format((float) $summary['gross_sales'], 2, '.', ''),
                '',
                number_format((float) $summary['commission_amount'], 2, '.', ''),
                number_format((float) $summary['net_payable'], 2, '.', ''),
                '',
            ]);
        }

        rewind($handle);
        $csv = stream_get_contents($handle) ?: '';
        fclose($handle);

        return $csv;
    }

    /**
     * Send the Monday merchant payment report to every active order notification recipient.
     *
     * @return array{
     *     sent: bool,
     *     skipped_reason: ?string,
     *     report_monday: string,
     *     period_label: string,
     *     recipients: list<string>,
     *     failed_recipients: list<string>,
     *     report: array<string, mixed>
     * }
     */
    public function sendForMonday(
        ?CarbonInterface $referenceDate = null,
        bool $force = false,
        ?Admin $actor = null
    ): array {
        $tz = $this->timezone();
        $target = $referenceDate ? CarbonImmutable::instance($referenceDate)->setTimezone($tz) : CarbonImmutable::now($tz);
        $window = $this->windowForReportMonday($target);
        $reportMonday = $window['report_monday']->toDateString();

        $report = $this->buildReportForMonday($window['report_monday']);

        if (! $force && ! $this->isEnabled()) {
            return [
                'sent' => false,
                'skipped_reason' => 'Scheduled Monday merchant payment emails are paused.',
                'report_monday' => $reportMonday,
                'period_label' => $report['period_label'],
                'recipients' => [],
                'failed_recipients' => [],
                'report' => $report,
            ];
        }

        $lastSentMonday = SiteSetting::getValue(self::SETTING_LAST_SENT_MONDAY);
        if (! $force && $lastSentMonday === $reportMonday) {
            return [
                'sent' => false,
                'skipped_reason' => "Weekly report for Monday {$reportMonday} was already emailed.",
                'report_monday' => $reportMonday,
                'period_label' => $report['period_label'],
                'recipients' => [],
                'failed_recipients' => [],
                'report' => $report,
            ];
        }

        $recipients = OrderNotificationRecipient::active()
            ->orderBy('email')
            ->pluck('email')
            ->values()
            ->all();

        if ($recipients === []) {
            return [
                'sent' => false,
                'skipped_reason' => 'No active notification email recipients configured in Email Settings.',
                'report_monday' => $reportMonday,
                'period_label' => $report['period_label'],
                'recipients' => [],
                'failed_recipients' => [],
                'report' => $report,
            ];
        }

        $csvContent = $this->toCsvString($report);
        $sentTo = [];
        $failed = [];

        foreach ($recipients as $email) {
            try {
                Mail::to($email)->send(new WeeklyMerchantPaymentReport($report, $csvContent));
                $sentTo[] = $email;
            } catch (Throwable $exception) {
                $failed[] = $email;
                Log::error('Weekly merchant payment report email failed', [
                    'report_monday' => $reportMonday,
                    'recipient' => $email,
                    'error' => $exception->getMessage(),
                ]);
            }
        }

        if ($sentTo !== []) {
            SiteSetting::setValue(self::SETTING_LAST_SENT_MONDAY, $reportMonday);
            SiteSetting::setValue(self::SETTING_LAST_SENT_AT, now()->toIso8601String());
            SiteSetting::setValue(self::SETTING_LAST_SENT_RECIPIENTS, (string) count($sentTo));

            ActivityLog::record(
                'SEND_MERCHANT_PAYMENT_REPORT',
                "Sent Monday ({$reportMonday}) merchant payment report for {$report['period_label']} to ".count($sentTo).' notification recipient(s)',
                'Report',
                null,
                $actor,
            );
        }

        return [
            'sent' => $sentTo !== [],
            'skipped_reason' => $sentTo === [] ? 'Email delivery failed for all recipients.' : null,
            'report_monday' => $reportMonday,
            'period_label' => $report['period_label'],
            'recipients' => $sentTo,
            'failed_recipients' => $failed,
            'report' => $report,
        ];
    }

    /**
     * Metadata for the admin reports schedule card.
     *
     * @return array<string, mixed>
     */
    public function getScheduleOverview(?CarbonInterface $now = null): array
    {
        $dates = $this->scheduleDates($now);
        $pendingReport = $this->buildReportForMonday($dates['pending_dispatch_monday']);
        $accumulatingWindow = $this->windowForReportMonday($dates['accumulating_monday']);
        $recipients = OrderNotificationRecipient::active()
            ->orderBy('email')
            ->get(['id', 'email', 'name'])
            ->toArray();

        return [
            'enabled' => $this->isEnabled(),
            'schedule_label' => 'Every Monday at 08:00 AM',
            'timezone' => $this->timezone(),
            'cutoff_rule' => 'Orders placed from Saturday 00:00 through Friday 23:59 are included in the Monday report. Weekend (Sat/Sun) through Friday orders move to the next Monday report.',
            'next_dispatch_monday' => $dates['pending_dispatch_monday']->toDateString(),
            'next_dispatch_monday_label' => $dates['pending_dispatch_monday']->format('l, M j, Y'),
            'accumulating_monday' => $dates['accumulating_monday']->toDateString(),
            'accumulating_monday_label' => $dates['accumulating_monday']->format('l, M j, Y'),
            'accumulating_period_label' => $accumulatingWindow['period_start']->format('D, M j, Y').' - '.$accumulatingWindow['period_end']->format('D, M j, Y'),
            'last_sent_monday' => SiteSetting::getValue(self::SETTING_LAST_SENT_MONDAY),
            'last_sent_at' => SiteSetting::getValue(self::SETTING_LAST_SENT_AT),
            'last_sent_recipients' => (int) (SiteSetting::getValue(self::SETTING_LAST_SENT_RECIPIENTS) ?? 0),
            'recipients' => $recipients,
            'preview_report' => $pendingReport,
        ];
    }

    private function safeCsvCell(?string $value): string
    {
        $text = (string) ($value ?? '');
        if ($text === '') {
            return '';
        }

        if (! is_numeric($text) && preg_match('/^[=+\-@\t\r]/', $text) === 1) {
            return "'".$text;
        }

        return $text;
    }
}
