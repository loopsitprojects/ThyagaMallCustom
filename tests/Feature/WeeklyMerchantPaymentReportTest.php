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
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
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

    /**
     * @return array{0: Merchant, 1: Product}
     */
    private function createMerchantAndProduct(): array
    {
        $category = Category::create([
            'name' => 'Electronics',
            'slug' => 'electronics',
            'is_active' => true,
        ]);

        $merchant = Merchant::create([
            'name' => 'Apex Electronics',
            'slug' => 'apex-electronics',
            'code' => 'APEX-01',
            'contact_person' => 'Nalin',
            'phone' => '0771112233',
            'email' => 'apex@example.com',
            'commission_rate' => 10.00,
            'status' => 'active',
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'merchant_id' => $merchant->id,
            'name' => 'Bluetooth Speaker',
            'slug' => 'bluetooth-speaker',
            'sku' => 'APX-100',
            'regular_price' => 5000,
            'stock_quantity' => 20,
            'is_active' => true,
        ]);

        return [$merchant, $product];
    }

    private function createOrderAt(
        Product $product,
        string $orderNumber,
        string $localTimestamp,
        string $status = 'processing',
        float $amount = 5000
    ): Order {
        $tz = (string) config('app.timezone', 'Asia/Colombo');
        $createdAt = CarbonImmutable::parse($localTimestamp, $tz);

        $order = Order::create([
            'order_number' => $orderNumber,
            'customer_name' => 'Customer '.$orderNumber,
            'customer_email' => strtolower($orderNumber).'@example.com',
            'customer_phone' => '0770000000',
            'shipping_address' => '100 High Level Road',
            'shipping_city' => 'Colombo',
            'subtotal' => $amount,
            'shipping_fee' => 0,
            'total' => $amount,
            'payment_method' => 'cod',
            'payment_status' => 'pending',
            'order_status' => $status,
        ]);

        // Set exact timestamp directly so Saturday/Friday cutoff boundaries are deterministic.
        Order::withoutTimestamps(function () use ($order, $createdAt) {
            $order->forceFill([
                'created_at' => $createdAt,
                'updated_at' => $createdAt,
            ])->save();
        });

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'product_name' => $product->name,
            'unit_price' => $amount,
            'quantity' => 1,
            'total_price' => $amount,
        ]);

        return $order;
    }

    public function test_monday_report_strictly_includes_saturday_to_friday_orders_and_moves_weekend_to_next_monday(): void
    {
        [, $product] = $this->createMerchantAndProduct();
        $service = app(MerchantPaymentReportService::class);
        $tz = $service->timezone();

        // Friday BEFORE window (belongs to earlier Monday 2026-11-30) -> Excluded from Dec 7
        $this->createOrderAt($product, 'ORD-PREV-FRI', '2026-11-27 23:55:00');

        // Window for Monday 2026-12-07: Sat Nov 28 00:00:00 -> Fri Dec 04 23:59:59
        $this->createOrderAt($product, 'ORD-SAT-START', '2026-11-28 00:05:00', 'processing', 5000);
        $this->createOrderAt($product, 'ORD-MON-MID', '2026-11-30 14:30:00', 'delivered', 3000);
        $this->createOrderAt($product, 'ORD-FRI-END', '2026-12-04 23:50:00', 'pending', 2000);
        $this->createOrderAt($product, 'ORD-CANCELLED', '2026-12-02 10:00:00', 'cancelled', 9000);

        // Window for NEXT Monday 2026-12-14: Sat Dec 05 00:00:00 -> Fri Dec 11 23:59:59
        $this->createOrderAt($product, 'ORD-NEXT-SAT', '2026-12-05 00:05:00', 'processing', 4000);
        $this->createOrderAt($product, 'ORD-NEXT-SUN', '2026-12-06 16:00:00', 'processing', 1000);
        $this->createOrderAt($product, 'ORD-NEXT-FRI', '2026-12-11 21:00:00', 'delivered', 5000);

        // Check Monday Dec 7, 2026 report
        $dec7Report = $service->buildReportForMonday(CarbonImmutable::parse('2026-12-07', $tz));

        $this->assertSame('2026-12-07', $dec7Report['report_monday']);
        $this->assertSame('2026-11-28', $dec7Report['period_start']);
        $this->assertSame('2026-12-04', $dec7Report['period_end']);
        $this->assertSame(3, $dec7Report['summary']['total_orders']);
        $this->assertEquals(10000.0, $dec7Report['summary']['gross_sales']);
        $this->assertEquals(1000.0, $dec7Report['summary']['commission_amount']);
        $this->assertEquals(9000.0, $dec7Report['summary']['net_payable']);
        $this->assertSame(
            ['ORD-SAT-START', 'ORD-MON-MID', 'ORD-FRI-END'],
            $dec7Report['merchants'][0]['order_numbers']
        );

        // Check Next Monday Dec 14, 2026 report
        $dec14Report = $service->buildReportForMonday(CarbonImmutable::parse('2026-12-14', $tz));

        $this->assertSame('2026-12-14', $dec14Report['report_monday']);
        $this->assertSame('2026-12-05', $dec14Report['period_start']);
        $this->assertSame('2026-12-11', $dec14Report['period_end']);
        $this->assertSame(3, $dec14Report['summary']['total_orders']);
        $this->assertEquals(10000.0, $dec14Report['summary']['gross_sales']);
        $this->assertSame(
            ['ORD-NEXT-SAT', 'ORD-NEXT-SUN', 'ORD-NEXT-FRI'],
            $dec14Report['merchants'][0]['order_numbers']
        );
    }

    public function test_scheduled_command_emails_active_notification_recipients_once_per_monday_with_csv(): void
    {
        Mail::fake();

        [, $product] = $this->createMerchantAndProduct();
        $this->createOrderAt($product, 'ORD-CUTOFF-1', '2026-12-03 12:00:00', 'delivered', 5000);

        OrderNotificationRecipient::create([
            'email' => 'finance@thyaga.lk',
            'name' => 'Finance',
            'is_active' => true,
        ]);
        OrderNotificationRecipient::create([
            'email' => 'ops@thyaga.lk',
            'name' => 'Operations',
            'is_active' => true,
        ]);
        OrderNotificationRecipient::create([
            'email' => 'paused@thyaga.lk',
            'name' => 'Paused',
            'is_active' => false,
        ]);

        // Run command for Monday Dec 7, 2026
        $this->artisan('thyaga:send-merchant-payment-reports', ['--date' => '2026-12-07'])
            ->assertExitCode(0);

        Mail::assertSent(WeeklyMerchantPaymentReport::class, 2);
        Mail::assertSent(WeeklyMerchantPaymentReport::class, fn (WeeklyMerchantPaymentReport $mail) => $mail->hasTo('finance@thyaga.lk'));
        Mail::assertSent(WeeklyMerchantPaymentReport::class, fn (WeeklyMerchantPaymentReport $mail) => $mail->hasTo('ops@thyaga.lk'));
        Mail::assertNotSent(WeeklyMerchantPaymentReport::class, fn (WeeklyMerchantPaymentReport $mail) => $mail->hasTo('paused@thyaga.lk'));

        Mail::assertSent(WeeklyMerchantPaymentReport::class, function (WeeklyMerchantPaymentReport $mail) {
            $attachments = $mail->attachments();

            return count($attachments) === 1
                && str_contains($mail->csvContent, 'APEX-01')
                && str_contains($mail->csvContent, '4500.00');
        });

        // Re-running without --force on the same Monday skips duplicate emails
        $this->artisan('thyaga:send-merchant-payment-reports', ['--date' => '2026-12-07'])
            ->assertExitCode(0);

        Mail::assertSent(WeeklyMerchantPaymentReport::class, 2);
    }

    public function test_admin_schedule_endpoints_enforce_permissions_toggle_send_and_download(): void
    {
        Mail::fake();

        [, $product] = $this->createMerchantAndProduct();
        $this->createOrderAt($product, 'ORD-API-1', '2026-12-04 15:00:00', 'processing', 8000);

        OrderNotificationRecipient::create([
            'email' => 'accounts@thyaga.lk',
            'name' => 'Accounts',
            'is_active' => true,
        ]);

        // Unauthenticated & editor without 'reports' permission are rejected
        $this->getJson('/api/admin/reports/merchant-payment-schedule')->assertUnauthorized();
        $this->withToken($this->adminToken('editor'))
            ->getJson('/api/admin/reports/merchant-payment-schedule')
            ->assertForbidden();

        $this->app['auth']->forgetGuards();

        $token = $this->adminToken('manager');

        // Fetch schedule overview
        $this->withToken($token)
            ->getJson('/api/admin/reports/merchant-payment-schedule')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.enabled', true)
            ->assertJsonPath('data.recipients.0.email', 'accounts@thyaga.lk');

        // Pause and resume automated Monday schedule
        $this->withToken($token)
            ->putJson('/api/admin/reports/merchant-payment-schedule', ['enabled' => false])
            ->assertOk()
            ->assertJsonPath('data.enabled', false);

        // Automated CLI run without --force respects paused setting
        $this->artisan('thyaga:send-merchant-payment-reports', ['--date' => '2026-12-07'])
            ->assertExitCode(0);
        Mail::assertNothingSent();

        // Manual send via admin UI works even if automated schedule is paused
        $this->withToken($token)
            ->postJson('/api/admin/reports/merchant-payment-schedule/send', [
                'report_monday' => '2026-12-07',
            ])
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.recipients.0', 'accounts@thyaga.lk');

        Mail::assertSent(WeeklyMerchantPaymentReport::class, 1);

        // Download Monday cutoff CSV
        $csvResponse = $this->withToken($token)
            ->get('/api/admin/reports/merchant-payment-schedule/download?report_monday=2026-12-07');

        $csvResponse->assertOk();
        $csvContent = $csvResponse->streamedContent();
        $this->assertStringContainsString('Apex Electronics', $csvContent);
        $this->assertStringContainsString('ORD-API-1', $csvContent);
        $this->assertStringContainsString('7200.00', $csvContent);
    }

    public function test_weekly_merchant_payment_command_is_registered_in_scheduler(): void
    {
        Artisan::call('schedule:list');
        $output = Artisan::output();

        $this->assertStringContainsString('thyaga:send-merchant-payment-reports', $output);
    }
}
