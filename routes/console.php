<?php

use App\Models\SearchQuery;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Give unused Thyāga gift voucher holds back to the voucher (needs the server cron running `php artisan schedule:run`).
Schedule::command('thyaga:release-expired-holds')->everyMinute()->withoutOverlapping();
// Card orders left unpaid for an hour give their stock and voucher hold back (needs the same cron).
Schedule::command('thyaga:release-unpaid-orders')->everyFiveMinutes()->withoutOverlapping();

// Weekly Merchant Payment Report: every Monday 08:00 AM covering previous Sat 00:00 -> Fri 23:59 orders.
Schedule::command('thyaga:send-merchant-payment-reports')
    ->weeklyOn(1, '08:00')
    ->timezone((string) config('app.timezone', 'Asia/Colombo'))
    ->withoutOverlapping();

// Searches older than a year are deleted (Admin → Search Insights keeps a year of history).
Schedule::command('model:prune', ['--model' => [SearchQuery::class]])->daily()->withoutOverlapping();
