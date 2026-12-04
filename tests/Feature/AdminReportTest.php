<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Merchant;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AdminReportTest extends TestCase
{
    use RefreshDatabase;

    private function adminToken(string $role = 'manager', ?array $permissions = null): string
    {
        return Admin::create([
            'name' => 'Report Admin',
            'email' => $role.'-'.uniqid().'@thyaga.lk',
            'password' => Hash::make('admin-pass-123'),
            'role' => $role,
            'permissions' => $permissions,
            'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    private function seedStoreData(): array
    {
        $category = Category::create([
            'name' => 'Electronics',
            'slug' => 'electronics',
            'is_active' => true,
        ]);

        $brand = Brand::create([
            'name' => 'Samsung',
            'slug' => 'samsung',
            'is_active' => true,
        ]);

        $merchant = Merchant::create([
            'name' => 'Tech Partner',
            'slug' => 'tech-partner',
            'code' => 'MER-TP-01',
            'contact_person' => 'Kasun',
            'phone' => '0771234567',
            'commission_rate' => 10.00,
            'status' => 'active',
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'merchant_id' => $merchant->id,
            'name' => 'Smart Watch',
            'slug' => 'smart-watch',
            'sku' => 'TP-001',
            'regular_price' => 10000,
            'stock_quantity' => 3,
            'low_stock_threshold' => 5,
            'is_active' => true,
        ]);

        $customer = User::create([
            'name' => 'Amaya Silva',
            'email' => 'amaya@example.com',
            'password' => Hash::make('customer-123'),
            'role' => 'customer',
            'status' => 'active',
        ]);

        $order = Order::create([
            'order_number' => 'THY-RPT-1001',
            'user_id' => $customer->id,
            'customer_name' => '=HYPERLINK("bad")',
            'customer_email' => 'amaya@example.com',
            'customer_phone' => '0779998888',
            'shipping_address' => '10 Galle Road',
            'shipping_city' => 'Colombo',
            'subtotal' => 20000,
            'discount' => 2000,
            'shipping_fee' => 0,
            'total' => 18000,
            'voucher_code' => 'THY-GIFT-500',
            'voucher_redemption_id' => 'RED-999',
            'voucher_owner_name' => 'Amaya',
            'payment_method' => 'voucher_cod',
            'payment_status' => 'paid',
            'order_status' => 'delivered',
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'product_name' => $product->name,
            'unit_price' => 10000,
            'quantity' => 2,
            'total_price' => 20000,
        ]);

        return [$merchant, $product, $order, $customer];
    }

    public function test_reports_require_reports_permission(): void
    {
        $this->getJson('/api/admin/reports/summary')->assertUnauthorized();

        $editorToken = $this->adminToken('editor');
        $this->withToken($editorToken)->getJson('/api/admin/reports/summary')->assertForbidden();
        $this->withToken($editorToken)->get('/api/admin/reports/download/orders')->assertForbidden();
    }

    public function test_summary_endpoint_returns_sales_inventory_merchant_and_product_metrics(): void
    {
        $this->seedStoreData();
        $token = $this->adminToken('manager');

        $response = $this->withToken($token)->getJson('/api/admin/reports/summary');

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.sales.total_orders', 1)
            ->assertJsonPath('data.sales.gross_revenue', 18000)
            ->assertJsonPath('data.sales.voucher_discounts', 2000)
            ->assertJsonPath('data.inventory.total_products', 1)
            ->assertJsonPath('data.inventory.low_stock_count', 1)
            ->assertJsonPath('data.inventory.inventory_value', 30000)
            ->assertJsonPath('data.customers.total_customers', 1)
            ->assertJsonPath('data.merchant_settlements.0.merchant_code', 'MER-TP-01')
            ->assertJsonPath('data.merchant_settlements.0.gross_sales', 20000)
            ->assertJsonPath('data.merchant_settlements.0.commission_amount', 2000)
            ->assertJsonPath('data.merchant_settlements.0.net_payable', 18000)
            ->assertJsonPath('data.top_products.0.sku', 'TP-001')
            ->assertJsonPath('data.top_products.0.units_sold', 2)
            ->assertJsonPath('data.analytics.kpis.average_order_value', 18000)
            ->assertJsonPath('data.analytics.kpis.fulfillment_rate', 100)
            ->assertJsonPath('data.analytics.kpis.cancellation_rate', 0)
            ->assertJsonPath('data.analytics.kpis.total_units_sold', 2)
            ->assertJsonPath('data.analytics.kpis.total_commission_earned', 2000)
            ->assertJsonPath('data.analytics.kpis.total_merchant_net_payable', 18000)
            ->assertJsonPath('data.analytics.category_breakdown.0.category', 'Electronics')
            ->assertJsonPath('data.analytics.payment_method_breakdown.0.method', 'voucher_cod')
            ->assertJsonCount(1, 'data.analytics.daily_trend');
    }

    public function test_all_csv_report_downloads_stream_properly_and_escape_formulas(): void
    {
        $this->seedStoreData();
        $token = $this->adminToken('super_admin');

        foreach (['orders', 'merchant-sales', 'inventory', 'product-sales', 'vouchers', 'customers'] as $type) {
            $response = $this->withToken($token)->get("/api/admin/reports/download/{$type}");
            $response->assertOk();
            $this->assertStringContainsString('text/csv', (string) $response->headers->get('Content-Type'));
        }

        $ordersCsv = $this->withToken($token)->get('/api/admin/reports/download/orders')->streamedContent();
        $this->assertStringContainsString('THY-RPT-1001', $ordersCsv);
        $this->assertStringContainsString("'=HYPERLINK", $ordersCsv);

        $this->withToken($token)->getJson('/api/admin/reports/download/unknown')->assertNotFound();
    }
}
