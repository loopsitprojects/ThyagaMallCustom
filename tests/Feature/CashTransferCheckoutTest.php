<?php

namespace Tests\Feature;

use App\Mail\OrderConfirmation;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class CashTransferCheckoutTest extends TestCase
{
    use RefreshDatabase;

    public function test_bank_transfer_details_endpoint_returns_configured_details(): void
    {
        config([
            'thyaga.bank_transfer.bank_name' => 'Commercial Bank',
            'thyaga.bank_transfer.account_name' => 'Thyaga Mall (Pvt) Ltd',
            'thyaga.bank_transfer.account_number' => '1000234567',
            'thyaga.bank_transfer.branch' => 'Colombo 05',
            'thyaga.bank_transfer.whatsapp' => '+94 70 685 0414',
            'thyaga.bank_transfer.email' => 'mall@thyaga.lk',
        ]);

        $this->getJson('/api/payment/bank-details')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.bank_name', 'Commercial Bank')
            ->assertJsonPath('data.account_number', '1000234567');
    }

    public function test_customer_can_place_order_with_cash_transfer_and_reference(): void
    {
        Mail::fake();

        $product = Product::create([
            'name' => 'Washing Machine Cover',
            'slug' => 'washing-machine-cover',
            'sku' => 'WMC-001',
            'regular_price' => 3500,
            'stock_quantity' => 5,
            'is_active' => true,
        ]);

        $response = $this->postJson('/api/orders', [
            'customer_name' => 'Kasun Perera',
            'customer_email' => 'kasun@example.com',
            'customer_phone' => '077 123 4567',
            'shipping_address' => '12 Havelock Road',
            'shipping_city' => 'Colombo 05',
            'shipping_postal_code' => '00500',
            'items' => [['product_id' => $product->id, 'quantity' => 1]],
            'payment_method' => 'cash_transfer',
            'transfer_reference' => 'TRX-99182 - Washing Machine Cover',
            'notes' => 'Leave at reception',
        ]);

        $response->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.payment_method', 'cash_transfer')
            ->assertJsonPath('data.payment_status', 'pending');

        $order = Order::firstOrFail();
        $this->assertSame('cash_transfer', $order->payment_method);
        $this->assertSame('pending', $order->payment_status);
        $this->assertStringContainsString('Cash Transfer Ref: TRX-99182 - Washing Machine Cover', (string) $order->notes);
        $this->assertStringContainsString('Leave at reception', (string) $order->notes);

        Mail::assertSent(OrderConfirmation::class, function (OrderConfirmation $mail) {
            return $mail->hasTo('kasun@example.com');
        });
    }
}
