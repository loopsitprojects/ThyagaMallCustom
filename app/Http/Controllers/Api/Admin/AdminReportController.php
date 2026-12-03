<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Category;
use App\Models\Merchant;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminReportController extends Controller
{
    public const VALID_TYPES = [
        'orders',
        'merchant-sales',
        'inventory',
        'product-sales',
        'vouchers',
        'customers',
    ];

    /**
     * Return report KPIs and live preview tables for the Admin Reports Center.
     */
    public function summary(Request $request): JsonResponse
    {
        $ordersQuery = $this->filteredOrdersQuery($request);
        $orders = (clone $ordersQuery)->with(['items.product.merchant'])->latest()->get();

        $nonCancelledOrders = $orders->filter(fn (Order $o) => $o->order_status !== 'cancelled');
        $paidOrders = $orders->filter(fn (Order $o) => $o->payment_status === 'paid' || $o->order_status === 'delivered');
        $voucherOrders = $orders->filter(fn (Order $o) => (float) $o->discount > 0 || ! empty($o->voucher_code));

        $merchantSettlements = $this->buildMerchantSettlements($request);
        $productSales = $this->buildProductSales($request);

        $inventoryQuery = $this->filteredProductsQuery($request);
        $products = $inventoryQuery->get();

        $totalInventoryValue = $products->sum(function (Product $product) {
            $unitPrice = (float) ($product->sale_price ?: $product->regular_price);

            return max(0, (int) $product->stock_quantity) * $unitPrice;
        });

        $lowStockCount = $products->filter(function (Product $p) {
            $threshold = (int) ($p->low_stock_threshold ?: 5);

            return $p->stock_quantity > 0 && $p->stock_quantity <= $threshold;
        })->count();

        $outOfStockCount = $products->filter(fn (Product $p) => (int) $p->stock_quantity <= 0)->count();

        $totalCustomers = User::where('role', 'customer')->count();
        $activeCustomers = User::where('role', 'customer')->where('status', 'active')->count();

        return response()->json([
            'success' => true,
            'data' => [
                'sales' => [
                    'total_orders' => $orders->count(),
                    'completed_orders' => $nonCancelledOrders->where('order_status', 'delivered')->count(),
                    'cancelled_orders' => $orders->where('order_status', 'cancelled')->count(),
                    'gross_revenue' => round((float) $nonCancelledOrders->sum('total'), 2),
                    'paid_revenue' => round((float) $paidOrders->sum('total'), 2),
                    'voucher_discounts' => round((float) $nonCancelledOrders->sum('discount'), 2),
                    'shipping_fees' => round((float) $nonCancelledOrders->sum('shipping_fee'), 2),
                    'voucher_orders_count' => $voucherOrders->count(),
                ],
                'inventory' => [
                    'total_products' => $products->count(),
                    'active_products' => $products->where('is_active', true)->count(),
                    'total_units' => (int) $products->sum('stock_quantity'),
                    'low_stock_count' => $lowStockCount,
                    'out_of_stock_count' => $outOfStockCount,
                    'inventory_value' => round((float) $totalInventoryValue, 2),
                ],
                'customers' => [
                    'total_customers' => $totalCustomers,
                    'active_customers' => $activeCustomers,
                ],
                'merchant_settlements' => array_slice($merchantSettlements, 0, 15),
                'top_products' => array_slice($productSales, 0, 15),
            ],
        ]);
    }

    /**
     * Stream a downloadable UTF-8 BOM CSV report for the requested report type.
     */
    public function download(Request $request, string $type): StreamedResponse|JsonResponse
    {
        if (! in_array($type, self::VALID_TYPES, true)) {
            return response()->json([
                'success' => false,
                'message' => 'Unknown report type requested.',
            ], 404);
        }

        $filename = "thyaga_{$type}_report_".now()->format('Y-m-d_His').'.csv';

        ActivityLog::record(
            'DOWNLOAD_REPORT',
            'Downloaded '.strtoupper(str_replace('-', ' ', $type))." report ({$filename})",
            'Report',
            null,
            $request->user(),
            $request
        );

        $headers = [
            'Content-Type' => 'text/csv; charset=utf-8',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
            'Pragma' => 'no-cache',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Expires' => '0',
        ];

        $callback = match ($type) {
            'orders' => $this->ordersCsvCallback($request),
            'merchant-sales' => $this->merchantSalesCsvCallback($request),
            'inventory' => $this->inventoryCsvCallback($request),
            'product-sales' => $this->productSalesCsvCallback($request),
            'vouchers' => $this->vouchersCsvCallback($request),
            'customers' => $this->customersCsvCallback($request),
        };

        return response()->streamDownload($callback, $filename, $headers);
    }

    /**
     * @return Builder<Order>
     */
    private function filteredOrdersQuery(Request $request): Builder
    {
        $query = Order::query();

        if ($startDate = $request->query('start_date')) {
            $query->where('created_at', '>=', Carbon::parse($startDate)->startOfDay());
        }

        if ($endDate = $request->query('end_date')) {
            $query->where('created_at', '<=', Carbon::parse($endDate)->endOfDay());
        }

        if ($status = $request->query('order_status')) {
            $query->where('order_status', $status);
        }

        if ($paymentStatus = $request->query('payment_status')) {
            $query->where('payment_status', $paymentStatus);
        }

        if ($paymentMethod = $request->query('payment_method')) {
            $query->where('payment_method', $paymentMethod);
        }

        if ($deliveryMethod = $request->query('delivery_method')) {
            $query->where('delivery_method', $deliveryMethod);
        }

        if ($merchantId = $request->query('merchant_id')) {
            $query->whereHas('items.product', fn (Builder $q) => $q->where('merchant_id', (int) $merchantId));
        }

        return $query;
    }

    /**
     * @return Builder<Product>
     */
    private function filteredProductsQuery(Request $request): Builder
    {
        $query = Product::with(['category', 'brand', 'merchant']);

        if ($categoryId = $request->query('category_id')) {
            $category = Category::find((int) $categoryId);
            $query->whereIn('category_id', $category ? $category->selfAndDescendantIds() : [(int) $categoryId]);
        }

        if ($merchantId = $request->query('merchant_id')) {
            $query->where('merchant_id', (int) $merchantId);
        }

        if ($stockState = $request->query('stock_state')) {
            match ($stockState) {
                'out_of_stock' => $query->where('stock_quantity', '<=', 0),
                'low_stock' => $query->where('stock_quantity', '>', 0)->whereColumn('stock_quantity', '<=', 'low_stock_threshold'),
                'in_stock' => $query->where('stock_quantity', '>', 0),
                default => null,
            };
        }

        return $query;
    }

    /**
     * Group non-cancelled order items by merchant to compute gross sales & commissions.
     *
     * @return list<array<string, mixed>>
     */
    private function buildMerchantSettlements(Request $request): array
    {
        $ordersQuery = $this->filteredOrdersQuery($request);
        if (! $request->query('order_status')) {
            $ordersQuery->where('order_status', '!=', 'cancelled');
        }

        $orders = $ordersQuery->with(['items.product.merchant'])->get();
        $filterMerchantId = $request->query('merchant_id') ? (int) $request->query('merchant_id') : null;

        $groups = [];
        foreach ($orders as $order) {
            foreach ($order->items as $item) {
                $merchant = $item->product?->merchant;
                if ($filterMerchantId !== null && (int) ($merchant?->id ?? 0) !== $filterMerchantId) {
                    continue;
                }

                $key = $merchant ? (string) $merchant->id : 'direct';

                if (! isset($groups[$key])) {
                    $groups[$key] = [
                        'merchant_id' => $merchant?->id,
                        'merchant_code' => $merchant?->code ?? 'DIRECT',
                        'merchant_name' => $merchant?->name ?? 'Thyaga In-House / Unassigned',
                        'contact_person' => $merchant?->contact_person ?? '',
                        'phone' => $merchant?->phone ?? '',
                        'commission_rate' => round((float) ($merchant?->commission_rate ?? 0), 2),
                        'order_ids' => [],
                        'units_sold' => 0,
                        'gross_sales' => 0.0,
                    ];
                }

                $lineTotal = (float) ($item->total_price ?: ((float) $item->unit_price * (int) $item->quantity));
                $groups[$key]['order_ids'][$order->id] = true;
                $groups[$key]['units_sold'] += (int) $item->quantity;
                $groups[$key]['gross_sales'] += $lineTotal;
            }
        }

        $rows = [];
        foreach ($groups as $g) {
            $gross = round($g['gross_sales'], 2);
            $rate = $g['commission_rate'];
            $commission = round($gross * ($rate / 100), 2);
            $netPayable = round($gross - $commission, 2);

            $rows[] = [
                'merchant_id' => $g['merchant_id'],
                'merchant_code' => $g['merchant_code'],
                'merchant_name' => $g['merchant_name'],
                'contact_person' => $g['contact_person'],
                'phone' => $g['phone'],
                'orders_count' => count($g['order_ids']),
                'units_sold' => $g['units_sold'],
                'gross_sales' => $gross,
                'commission_rate' => $rate,
                'commission_amount' => $commission,
                'net_payable' => $netPayable,
            ];
        }

        usort($rows, fn ($a, $b) => $b['gross_sales'] <=> $a['gross_sales']);

        return $rows;
    }

    /**
     * Aggregate units sold & revenue generated per product.
     *
     * @return list<array<string, mixed>>
     */
    private function buildProductSales(Request $request): array
    {
        $ordersQuery = $this->filteredOrdersQuery($request);
        if (! $request->query('order_status')) {
            $ordersQuery->where('order_status', '!=', 'cancelled');
        }

        $orderIds = $ordersQuery->pluck('id');
        if ($orderIds->isEmpty()) {
            return [];
        }

        $categoryIds = null;
        if ($categoryId = $request->query('category_id')) {
            $category = Category::find((int) $categoryId);
            $categoryIds = $category ? $category->selfAndDescendantIds() : [(int) $categoryId];
        }
        $merchantId = $request->query('merchant_id') ? (int) $request->query('merchant_id') : null;

        $items = OrderItem::with(['product.category', 'product.brand', 'product.merchant'])
            ->whereIn('order_id', $orderIds)
            ->get();

        $grouped = [];
        foreach ($items as $item) {
            $product = $item->product;
            if ($categoryIds !== null && ! in_array((int) ($product?->category_id ?? 0), $categoryIds, true)) {
                continue;
            }
            if ($merchantId !== null && (int) ($product?->merchant_id ?? 0) !== $merchantId) {
                continue;
            }

            $key = $product ? 'p_'.$product->id : 'n_'.md5($item->product_name);
            if (! isset($grouped[$key])) {
                $grouped[$key] = [
                    'product_id' => $product?->id,
                    'sku' => $product?->sku ?? '',
                    'product_name' => $product?->name ?? $item->product_name,
                    'category' => $product?->category?->name ?? '',
                    'brand' => $product?->brand?->name ?? '',
                    'merchant' => $product?->merchant?->name ?? 'Direct',
                    'current_stock' => $product?->stock_quantity ?? 0,
                    'unit_price' => round((float) ($product ? ($product->sale_price ?: $product->regular_price) : $item->unit_price), 2),
                    'units_sold' => 0,
                    'revenue' => 0.0,
                ];
            }

            $lineTotal = (float) ($item->total_price ?: ((float) $item->unit_price * (int) $item->quantity));
            $grouped[$key]['units_sold'] += (int) $item->quantity;
            $grouped[$key]['revenue'] += $lineTotal;
        }

        $rows = array_values(array_map(function ($row) {
            $row['revenue'] = round($row['revenue'], 2);

            return $row;
        }, $grouped));

        usort($rows, fn ($a, $b) => $b['revenue'] <=> $a['revenue']);

        return $rows;
    }

    private function ordersCsvCallback(Request $request): callable
    {
        $orders = $this->filteredOrdersQuery($request)
            ->with(['items'])
            ->latest()
            ->get();

        return function () use ($orders) {
            $file = fopen('php://output', 'w');
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($file, [
                'Order Number',
                'Order Date',
                'Customer Name',
                'Customer Email',
                'Customer Phone',
                'Delivery Method',
                'Shipping Address',
                'Shipping City',
                'Postal Code',
                'Items Summary',
                'Total Units',
                'Payment Method',
                'Payment Status',
                'Order Status',
                'Voucher Code',
                'Subtotal (LKR)',
                'Discount (LKR)',
                'Shipping Fee (LKR)',
                'Total (LKR)',
            ]);

            foreach ($orders as $o) {
                $itemsSummary = $o->items
                    ->map(fn (OrderItem $it) => "{$it->product_name} (x{$it->quantity})")
                    ->implode('; ');

                fputcsv($file, [
                    $this->safeCsvCell($o->order_number),
                    $o->created_at?->format('Y-m-d H:i:s') ?? '',
                    $this->safeCsvCell($o->customer_name),
                    $this->safeCsvCell($o->customer_email),
                    $this->safeCsvCell($o->customer_phone),
                    $o->delivery_method ?? 'delivery',
                    $this->safeCsvCell($o->shipping_address),
                    $this->safeCsvCell($o->shipping_city),
                    $this->safeCsvCell($o->shipping_postal_code ?? ''),
                    $this->safeCsvCell($itemsSummary),
                    (int) $o->items->sum('quantity'),
                    $o->payment_method,
                    $o->payment_status,
                    $o->order_status,
                    $this->safeCsvCell($o->voucher_code ?? ''),
                    number_format((float) $o->subtotal, 2, '.', ''),
                    number_format((float) $o->discount, 2, '.', ''),
                    number_format((float) $o->shipping_fee, 2, '.', ''),
                    number_format((float) $o->total, 2, '.', ''),
                ]);
            }

            fclose($file);
        };
    }

    private function merchantSalesCsvCallback(Request $request): callable
    {
        $rows = $this->buildMerchantSettlements($request);

        return function () use ($rows) {
            $file = fopen('php://output', 'w');
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($file, [
                'Merchant Code',
                'Merchant Name',
                'Contact Person',
                'Phone',
                'Orders Count',
                'Units Sold',
                'Gross Sales (LKR)',
                'Commission Rate (%)',
                'Commission Amount (LKR)',
                'Net Merchant Payable (LKR)',
            ]);

            foreach ($rows as $r) {
                fputcsv($file, [
                    $this->safeCsvCell($r['merchant_code']),
                    $this->safeCsvCell($r['merchant_name']),
                    $this->safeCsvCell($r['contact_person']),
                    $this->safeCsvCell($r['phone']),
                    $r['orders_count'],
                    $r['units_sold'],
                    number_format((float) $r['gross_sales'], 2, '.', ''),
                    number_format((float) $r['commission_rate'], 2, '.', ''),
                    number_format((float) $r['commission_amount'], 2, '.', ''),
                    number_format((float) $r['net_payable'], 2, '.', ''),
                ]);
            }

            fclose($file);
        };
    }

    private function inventoryCsvCallback(Request $request): callable
    {
        $products = $this->filteredProductsQuery($request)
            ->orderBy('stock_quantity', 'asc')
            ->get();

        return function () use ($products) {
            $file = fopen('php://output', 'w');
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($file, [
                'ID',
                'SKU',
                'Product Name',
                'Category',
                'Brand',
                'Merchant',
                'Regular Price (LKR)',
                'Sale Price (LKR)',
                'Stock Quantity',
                'Low Stock Threshold',
                'Stock Status',
                'Inventory Value (LKR)',
                'Active',
            ]);

            foreach ($products as $p) {
                $threshold = (int) ($p->low_stock_threshold ?: 5);
                $qty = (int) $p->stock_quantity;
                $stockStatus = $qty <= 0 ? 'Out of Stock' : ($qty <= $threshold ? 'Low Stock' : 'In Stock');
                $effectivePrice = (float) ($p->sale_price ?: $p->regular_price);
                $inventoryValue = max(0, $qty) * $effectivePrice;

                fputcsv($file, [
                    $p->id,
                    $this->safeCsvCell($p->sku ?? ''),
                    $this->safeCsvCell($p->name),
                    $this->safeCsvCell($p->category?->name ?? ''),
                    $this->safeCsvCell($p->brand?->name ?? ''),
                    $this->safeCsvCell($p->merchant?->name ?? 'Direct'),
                    number_format((float) $p->regular_price, 2, '.', ''),
                    $p->sale_price !== null ? number_format((float) $p->sale_price, 2, '.', '') : '',
                    $qty,
                    $threshold,
                    $stockStatus,
                    number_format($inventoryValue, 2, '.', ''),
                    $p->is_active ? 'Active' : 'Inactive',
                ]);
            }

            fclose($file);
        };
    }

    private function productSalesCsvCallback(Request $request): callable
    {
        $rows = $this->buildProductSales($request);

        return function () use ($rows) {
            $file = fopen('php://output', 'w');
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($file, [
                'SKU',
                'Product Name',
                'Category',
                'Brand',
                'Merchant',
                'Units Sold',
                'Revenue Generated (LKR)',
                'Current Stock',
                'Current Price (LKR)',
            ]);

            foreach ($rows as $r) {
                fputcsv($file, [
                    $this->safeCsvCell($r['sku']),
                    $this->safeCsvCell($r['product_name']),
                    $this->safeCsvCell($r['category']),
                    $this->safeCsvCell($r['brand']),
                    $this->safeCsvCell($r['merchant']),
                    $r['units_sold'],
                    number_format((float) $r['revenue'], 2, '.', ''),
                    $r['current_stock'],
                    number_format((float) $r['unit_price'], 2, '.', ''),
                ]);
            }

            fclose($file);
        };
    }

    private function vouchersCsvCallback(Request $request): callable
    {
        $orders = $this->filteredOrdersQuery($request)
            ->where(function (Builder $q) {
                $q->where('discount', '>', 0)
                    ->orWhereNotNull('voucher_code')
                    ->orWhereNotNull('voucher_redemption_id');
            })
            ->latest()
            ->get();

        return function () use ($orders) {
            $file = fopen('php://output', 'w');
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($file, [
                'Order Number',
                'Order Date',
                'Customer Name',
                'Customer Email',
                'Voucher Code',
                'Redemption ID',
                'Voucher Owner',
                'Voucher Discount (LKR)',
                'Order Total (LKR)',
                'Payment Method',
                'Payment Status',
                'Order Status',
            ]);

            foreach ($orders as $o) {
                fputcsv($file, [
                    $this->safeCsvCell($o->order_number),
                    $o->created_at?->format('Y-m-d H:i:s') ?? '',
                    $this->safeCsvCell($o->customer_name),
                    $this->safeCsvCell($o->customer_email),
                    $this->safeCsvCell($o->voucher_code ?? ''),
                    $this->safeCsvCell($o->voucher_redemption_id ?? ''),
                    $this->safeCsvCell($o->voucher_owner_name ?? ''),
                    number_format((float) $o->discount, 2, '.', ''),
                    number_format((float) $o->total, 2, '.', ''),
                    $o->payment_method,
                    $o->payment_status,
                    $o->order_status,
                ]);
            }

            fclose($file);
        };
    }

    private function customersCsvCallback(Request $request): callable
    {
        $query = User::where('role', 'customer')
            ->withCount('orders')
            ->withSum('orders as total_spent', 'total')
            ->latest();

        if ($startDate = $request->query('start_date')) {
            $query->where('created_at', '>=', Carbon::parse($startDate)->startOfDay());
        }

        if ($endDate = $request->query('end_date')) {
            $query->where('created_at', '<=', Carbon::parse($endDate)->endOfDay());
        }

        $customers = $query->get();

        return function () use ($customers) {
            $file = fopen('php://output', 'w');
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($file, [
                'Customer ID',
                'Name',
                'Email',
                'Phone',
                'Account Status',
                'Total Orders',
                'Total Spent (LKR)',
                'Joined Date',
            ]);

            foreach ($customers as $c) {
                fputcsv($file, [
                    $c->id,
                    $this->safeCsvCell($c->name),
                    $this->safeCsvCell($c->email),
                    $this->safeCsvCell($c->phone ?? ''),
                    $c->status ?? 'active',
                    (int) ($c->orders_count ?? 0),
                    number_format((float) ($c->total_spent ?? 0), 2, '.', ''),
                    $c->created_at?->format('Y-m-d H:i:s') ?? '',
                ]);
            }

            fclose($file);
        };
    }

    /**
     * Guard spreadsheet formulas (`=`, `+`, `-`, `@`) while keeping plain numbers intact.
     */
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
