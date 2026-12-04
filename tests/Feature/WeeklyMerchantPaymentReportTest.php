<?php

namespace Tests\Feature;

use App\Mail\WeeklyMerchantPaymentReport;
use App\Models\Admin;
use App\Models\Category;
use App\Models\Merchant;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderNotificationRecipient;
use App\Models\Product;
use App\Services\MerchantPaymentReportService;
use Carbon\CarbonImmutable;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class WeeklyMerchantPaymentReportTest extends TestCase
{
    use RefreshDatabase;

    private function adminToken(string $role = 'manager'): string
    {
        return Admin::create([
            'name' => 'Schedule Admin',
            'email' => $role.'-'.uniqid().'@thyaga.lk',
            'password' => Hash::make('admin-pass-123'),
            'role' => $role,
            'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    private function createMerchantProduct(string $code, float $commissionRate = 10.0): array
    {
        $category = Category::firstOrCreate(
            ['slug' => 'electronics'],
            ['name' => 'Electronics', 'is_active' => true]
        );

        $merchant = Merchant::create([
            'name' => 'Merchant '.$code,
            'slug' => 'merchant-'.strtolower($code),
            'code' => $code,
            'contact_person' => 'Contact '.$code,
            'phone' => '0771112222',
            'email' => strtolower($code).'@merchant.lk',
            'commission_rate' => $commissionRate,
            'status' => 'active',
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'merchant_id' => $merchant->id,
            'name' => 'Product '.$code,
            'slug' => 'product-'.strtolower($code),
            'sku' => $code.'-SKU',
            'regular_price' => 1000,
            'stock_quantity' => 50,
            'is_active' => true,
        ]);

        return [$merchant, $product];
    }

    private function createOrderAt(
        Product $product,
        string $orderNumber,
        string $createdAtLocal,
        int $qty = 1,
        string $orderStatus = 'processing'
    ): Order {
        $tz = config('app.timezone', 'Asia/Colombo');
        $timestamp = CarbonImmutable::parse($createdAtLocal, $tz);

        $order = Order::create([
            'order_number' => $orderNumber,
            'customer_name' => 'Customer '.$orderNumber,
            'customer_email' => strtolower($orderNumber).'@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '10 Galle Road',
            'shipping_city' => 'Colombo',
            'subtotal' => 1000 * $qty,
            'shipping_fee' => 0,
            'total' => 1000 * $qty,
            'payment_method' => 'cod',
            'payment_status' => 'pending',
            'order_status' => $orderStatus,
        ]);

        Order::whereKey($order->id)->update([
            'created_at' => $timestamp->format('Y-m-d H:i:s'),
            'updated_at' => $timestamp->format('Y-m-d H:i:s'),
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'product_name' => $product->name,
            'unit_price' => 1000,
            'quantity' => $qty,
            'total_price' => 1000 * $qty,
        ]);

        return $order;
    }

    public function test_monday_report_strictly_includes_saturday_to_friday_orders_only(): void
    {
        [, $product] = $this->createMerchantProduct('M001', 10.0);

        // Before Sat Nov 28 window -> belongs to Nov 30 Monday report, NOT Dec 7
        $this->createOrderAt($product, 'ORD-PREV-FRI', '2026-11-27 23:55:00', 1);

        // Inside Dec 7 Monday window (Sat Nov 28 00:00 -> Fri Dec 4 23:59)
        $this->createOrderAt($product, 'ORD-SAT-START', '2026-11-28 00:05:00', 2); // 2,000
        $this->createOrderAt($product, 'ORD-WED-MID', '2026-12-02 14:00:00', 1);   // 1,000
        $this->createOrderAt($product, 'ORD-FRI-CUTOFF', '2026-12-04 23:50:00', 3); // 3,000
        // Cancelled order in window must be excluded
        $this->createOrderAt($product, 'ORD-CANCELLED', '2026-12-03 10:00:00', 5, 'cancelled');

        // After Fri Dec 4 cutoff -> rolls into NEXT Monday (Dec 14) report
        $this->createOrderAt($product, 'ORD-NEXT-SAT', '2026-12-05 00:05:00', 4); // 4,000
        $this->createOrderAt($product, 'ORD-NEXT-FRI', '2026-12-11 18:00:00', 2); // 2,000

        $service = app(MerchantPaymentReportService::class);
        $tz = $service->timezone();

        $dec7Report = $service->buildReportForMonday(CarbonImmutable::parse('2026-12-07', $tz));

        $this->assertSame('2026-12-07', $dec7Report['report_monday']);
        $this->assertSame('2026-11-28', $dec7Report['period_start']);
        $this->assertSame('2026-12-04', $dec7Report['period_end']);
        $this->assertSame(3, $dec7Report['summary']['total_orders']);
        $this->assertSame(6, $dec7Report['summary']['total_units']);
        $this->assertEquals(6000.0, $dec7Report['summary']['gross_sales']);
        $this->assertEquals(600.0, $dec7Report['summary']['commission_amount']);
        $this->assertEquals(5400.0, $dec7Report['summary']['net_payable']);
        $this->assertEquals(
            ['ORD-SAT-START', 'ORD-WED-MID', 'ORD-FRI-CUTOFF'],
            $dec7Report['merchants'][0]['order_numbers']
        );

        // Next Monday (Dec 14) captures Sat Dec 5 -> Fri Dec 11
        $dec14Report = $service->buildReportForMonday(CarbonImmutable::parse('2026-12-14', $tz));

        $this->assertSame('2026-12-14', $dec14Report['report_monday']);
        $this->assertSame('2026-12-05', $dec14Report['period_start']);
        $this->assertSame('2026-12-11', $dec14Report['period_end']);
        $this->assertSame(2, $dec14Report['summary']['total_orders']);
        $this->assertSame(6, $dec14Report['summary']['total_units']);
        $this->assertEquals(6000.0, $dec14Report['summary']['gross_sales']);
        $this->assertEquals(['ORD-NEXT-SAT', 'ORD-NEXT-FRI'], $dec14Report['merchants'][0]['order_numbers']);
    }

    public function test_weekly_command_emails_active_notification_recipients_once_per_monday(): void
    {
        Mail::fake();

        [, $product] = $this->createMerchantProduct('M002', 15.0);
        $this->createOrderAt($product, 'ORD-W1', '2026-12-01 12:00:00', 2); // 2,000 -> net 1,700

        OrderNotificationRecipient::create([
            'email' => 'finance@thyaga.lk',
            'name' => 'Finance',
            'is_active' => true,
        ]);
        OrderNotificationRecipient::create([
            'email' => 'ops@thyaga.lk',
            'name' => 'Ops',
            'is_active' => true,
        ]);
        OrderNotificationRecipient::create([
            'email' => 'paused@thyaga.lk',
            'name' => 'Paused',
            'is_active' => false,
        ]);

        $this->artisan('thyaga:send-merchant-payment-reports', ['--date' => '2026-12-07'])
            ->assertSuccessful();

        Mail::assertSent(WeeklyMerchantPaymentReport::class, 2);
        Mail::assertSent(WeeklyMerchantPaymentReport::class, function (WeeklyMerchantPaymentReport $mail) {
            return $mail->hasTo('finance@thyaga.lk')
                && $mail->report['report_monday'] === '2026-12-07'
                && count($mail->attachments()) === 1
                && str_contains($mail->csvContent, 'M002')
                && str_contains($mail->csvContent, '1700.00');
        });
        Mail::assertSent(WeeklyMerchantPaymentReport::class, fn (WeeklyMerchantPaymentReport $m) => $m->hasTo('ops@thyaga.lk'));
        Mail::assertNotSent(WeeklyMerchantPaymentReport::class, fn (WeeklyMerchantPaymentReport $m) => $m->hasTo('paused@thyaga.lk'));

        // Re-running without --force on the same Monday skips duplicate sends
        $this->artisan('thyaga:send-merchant-payment-reports', ['--date' => '2026-12-07'])
            ->assertSuccessful();
        Mail::assertSent(WeeklyMerchantPaymentReport::class, 2);

        // --force resends cleanly
        $this->artisan('thyaga:send-merchant-payment-reports', ['--date' => '2026-12-07', '--force' => true])
            ->assertSuccessful();
        Mail::assertSent(WeeklyMerchantPaymentReport::class, 4);
    }

    public function test_admin_schedule_endpoints_require_reports_permission(): void
    {
        $this->getJson('/api/admin/reports/merchant-payment-schedule')->assertUnauthorized();

        $editorToken = $this->adminToken('editor');
        $this->withToken($editorToken)->getJson('/api/admin/reports/merchant-payment-schedule')->assertForbidden();
        $this->withToken($editorToken)->putJson('/api/admin/reports/merchant-payment-schedule', ['enabled' => false])->assertForbidden();
        $this->withToken($editorToken)->postJson('/api/admin/reports/merchant-payment-schedule/send')->assertForbidden();
        $this->withToken($editorToken)->get('/api/admin/reports/merchant-payment-schedule/download')->assertForbidden();
    }

    public function test_admin_schedule_endpoints_manage_schedule_and_dispatch_emails(): void
    {
        Mail::fake();

        [, $product] = $this->createMerchantProduct('M003', 10.0);
        $this->createOrderAt($product, 'ORD-API-1', now()->subDay()->format('Y-m-d H:i:s'), 1);

        OrderNotificationRecipient::create([
            'email' => 'alerts@thyaga.lk',
            'name' => 'Alerts',
            'is_active' => true,
        ]);

        $token = $this->adminToken('manager');

        // Overview
        $overview = $this->withToken($token)->getJson('/api/admin/reports/merchant-payment-schedule');
        $overview->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.enabled', true)
            ->assertJsonPath('data.recipients.0.email', 'alerts@thyaga.lk');

        // Pause & resume
        $this->withToken($token)
            ->putJson('/api/admin/reports/merchant-payment-schedule', ['enabled' => false])
            ->assertOk()
            ->assertJsonPath('data.enabled', false);

        $this->withToken($token)
            ->putJson('/api/admin/reports/merchant-payment-schedule', ['enabled' => true])
            ->assertOk()
            ->assertJsonPath('data.enabled', true);

        // Manual send now
        $monday = $overview->json('data.next_dispatch_monday');
        $this->withToken($token)
            ->postJson('/api/admin/reports/merchant-payment-schedule/send', ['report_monday' => $monday])
            ->assertOk()
            ->assertJsonPath('data.recipients.0', 'alerts@thyaga.lk');

        Mail::assertSent(WeeklyMerchantPaymentReport::class, 1);

        // Download CSV
        $csvRes = $this->withToken($token)->get("/api/admin/reports/merchant-payment-schedule/download?report_monday={$monday}");
        $csvRes->assertOk();
        $this->assertStringContainsString('text/csv', (string) $csvRes->headers->get('Content-Type'));
        $this->assertStringContainsString($monday, $csvRes->streamedContent());
    }

    public function test_weekly_merchant_report_command_is_scheduled_for_mondays(): void
    {
        $events = collect(app(Schedule::class)->events());
        $event = $events->first(fn ($e) => str_contains((string) $e->command, 'thyaga:send-merchant-payment-reports'));

        $this->assertNotNull($event);
        // weeklyOn(1, '08:00') compiles to cron expression "0 8 * * 1"
        $this->assertSame('0 8 * * 1', $event->expression);
    }
}
