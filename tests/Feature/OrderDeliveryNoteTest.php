<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Category;
use App\Models\Merchant;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class OrderDeliveryNoteTest extends TestCase
{
    use RefreshDatabase;

    private function adminToken(string $role = 'super_admin'): string
    {
        return Admin::create([
            'name' => 'Admin '.ucfirst($role),
            'email' => $role.'@thyaga.lk',
            'password' => Hash::make('admin-pass-123'),
            'role' => $role,
            'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    /**
     * @return array{0: Order, 1: Product}
     */
    private function createDeliveryOrder(array $overrides = []): array
    {
        $category = Category::create([
            'name' => 'Electronics',
            'slug' => 'electronics',
            'is_active' => true,
        ]);

        $merchant = Merchant::create([
            'name' => 'Tech World',
            'slug' => 'tech-world',
            'code' => '0011TW',
            'phone' => '0779998888',
            'status' => 'active',
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'merchant_id' => $merchant->id,
            'name' => 'Wireless Mouse',
            'slug' => 'wireless-mouse',
            'sku' => '0011TW/101',
            'regular_price' => 3500,
            'stock_quantity' => 15,
            'is_active' => true,
        ]);

        $order = Order::create(array_merge([
            'order_number' => 'THY-20261204-DN01',
            'customer_name' => 'Nimali Silva',
            'customer_email' => 'nimali@example.com',
            'customer_phone' => '0771234567',
            'shipping_address' => '42 Galle Road',
            'shipping_city' => 'Colombo 03',
            'shipping_postal_code' => '00300',
            'delivery_method' => 'delivery',
            'subtotal' => 7000,
            'discount' => 500,
            'voucher_code' => 'SAVE500',
            'shipping_fee' => 350,
            'total' => 6850,
            'payment_method' => 'cod',
            'payment_status' => 'pending',
            'order_status' => 'processing',
            'notes' => 'Call before arriving',
        ], $overrides));

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'product_name' => $product->name,
            'unit_price' => 3500,
            'quantity' => 2,
            'total_price' => 7000,
        ]);

        return [$order, $product];
    }

    public function test_guests_and_unpermitted_admins_cannot_access_delivery_notes(): void
    {
        [$order] = $this->createDeliveryOrder();

        $this->getJson("/api/admin/orders/{$order->id}/delivery-note")->assertUnauthorized();
        $this->getJson("/api/admin/orders/{$order->id}/delivery-note-print")->assertUnauthorized();

        $editorToken = $this->adminToken('editor');
        $this->withToken($editorToken)
            ->getJson("/api/admin/orders/{$order->id}/delivery-note")
            ->assertForbidden();
        $this->withToken($editorToken)
            ->getJson("/api/admin/orders/{$order->id}/delivery-note-print")
            ->assertForbidden();
    }

    public function test_delivery_order_returns_structured_delivery_note_with_cod_amount(): void
    {
        $token = $this->adminToken('manager');
        [$order] = $this->createDeliveryOrder();

        $response = $this->withToken($token)->getJson("/api/admin/orders/{$order->id}/delivery-note");

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.delivery_note_number', 'DN-THY-20261204-DN01')
            ->assertJsonPath('data.order_number', 'THY-20261204-DN01')
            ->assertJsonPath('data.total_quantity', 2)
            ->assertJsonPath('data.recipient.name', 'Nimali Silva')
            ->assertJsonPath('data.recipient.phone', '0771234567')
            ->assertJsonPath('data.recipient.address', '42 Galle Road')
            ->assertJsonPath('data.recipient.city', 'Colombo 03')
            ->assertJsonPath('data.recipient.postal_code', '00300')
            ->assertJsonPath('data.recipient.notes', 'Call before arriving')
            ->assertJsonPath('data.totals.subtotal', 7000)
            ->assertJsonPath('data.totals.discount', 500)
            ->assertJsonPath('data.totals.shipping_fee', 350)
            ->assertJsonPath('data.totals.total', 6850)
            ->assertJsonPath('data.totals.is_paid', false)
            ->assertJsonPath('data.totals.amount_to_collect', 6850)
            ->assertJsonPath('data.items.0.product_name', 'Wireless Mouse')
            ->assertJsonPath('data.items.0.sku', '0011TW/101')
            ->assertJsonPath('data.items.0.quantity', 2);
    }

    public function test_paid_delivery_order_sets_amount_to_collect_to_zero(): void
    {
        $token = $this->adminToken();
        [$order] = $this->createDeliveryOrder([
            'order_number' => 'THY-20261204-DN02',
            'payment_method' => 'webxpay',
            'payment_status' => 'paid',
        ]);

        $response = $this->withToken($token)->getJson("/api/admin/orders/{$order->id}/delivery-note");

        $response->assertOk()
            ->assertJsonPath('data.totals.is_paid', true)
            ->assertJsonPath('data.totals.amount_to_collect', 0);
    }

    public function test_pickup_order_cannot_generate_delivery_note(): void
    {
        $token = $this->adminToken();
        [$order] = $this->createDeliveryOrder([
            'order_number' => 'THY-20261204-PU01',
            'delivery_method' => 'pickup',
            'shipping_address' => 'No. 2, Sulaiman Terrace, Colombo 05',
            'shipping_fee' => 0,
        ]);

        $this->withToken($token)
            ->getJson("/api/admin/orders/{$order->id}/delivery-note")
            ->assertStatus(422)
            ->assertJsonPath('success', false);

        $this->withToken($token)
            ->getJson("/api/admin/orders/{$order->id}/delivery-note-print")
            ->assertStatus(422);
    }

    public function test_printable_html_delivery_note_renders_details_and_overrides(): void
    {
        $token = $this->adminToken();
        [$order] = $this->createDeliveryOrder();

        $query = http_build_query([
            'dispatch_date' => '05/12/2026',
            'courier_name' => 'PromptXP',
            'tracking_number' => 'PX-998877',
            'delivery_notes' => 'Leave at reception desk',
            'sender_name' => 'Thyaga Mall Flagship',
            'sender_address' => '2A, Suleiman Terrace, Colombo 05',
            'sender_phone' => '0710982629',
            'label_size' => '4x6',
        ]);

        $response = $this->withToken($token)->get("/api/admin/orders/{$order->id}/delivery-note-print?{$query}");

        $response->assertOk()
            ->assertSee('DELIVERY NOTE')
            ->assertSee('THY-20261204-DN01')
            ->assertSee('DN-THY-20261204-DN01')
            ->assertSee('Nimali Silva')
            ->assertSee('42 Galle Road')
            ->assertSee('Colombo 03')
            ->assertSee('0771234567')
            ->assertSee('05/12/2026')
            ->assertSee('PromptXP')
            ->assertSee('PX-998877')
            ->assertSee('Leave at reception desk')
            ->assertSee('Wireless Mouse')
            ->assertSee('0011TW/101')
            ->assertSee('COLLECT CASH')
            ->assertSee('6,850.00')
            ->assertSee('From (Store Return Address)')
            ->assertSee('Thyaga Mall Flagship')
            ->assertSee('2A, Suleiman Terrace, Colombo 05')
            ->assertSee('0710982629')
            ->assertSee('100mm 150mm');
    }
}
