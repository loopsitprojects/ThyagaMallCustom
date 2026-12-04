<?php

namespace App\Console\Commands;

use App\Services\MerchantPaymentReportService;
use Carbon\CarbonImmutable;
use Illuminate\Console\Command;

/**
 * Generates and emails the weekly Monday merchant payment settlement report (Sat -> Fri order cutoff)
 * to every active address listed in Admin -> Email Settings.
 */
class SendWeeklyMerchantPaymentReport extends Command
{
    protected $signature = 'thyaga:send-merchant-payment-reports
                            {--date= : Optional reference date (YYYY-MM-DD) to send the report for}
                            {--force : Send even if already sent for this Monday or auto-send is paused}';

    protected $description = 'Send the weekly Monday merchant payment settlement report to active order notification recipients';

    public function handle(MerchantPaymentReportService $service): int
    {
        $reference = $this->option('date')
            ? CarbonImmutable::parse((string) $this->option('date'), $service->timezone())
            : null;

        $result = $service->sendForMonday($reference, (bool) $this->option('force'));

        if (! $result['sent']) {
            $this->info($result['skipped_reason'] ?? 'Merchant payment report not sent.');

            return self::SUCCESS;
        }

        $count = count($result['recipients']);
        $this->info("Sent Monday {$result['report_monday']} ({$result['period_label']}) merchant payment report to {$count} recipient(s).");

        if ($result['failed_recipients'] !== []) {
            $this->warn('Failed recipients: '.implode(', ', $result['failed_recipients']));
        }

        return self::SUCCESS;
    }
}
