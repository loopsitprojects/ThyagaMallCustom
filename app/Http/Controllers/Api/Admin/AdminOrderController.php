<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Mail\MerchantOrderDispatch;
use App\Models\ActivityLog;
use App\Models\Order;
use App\Models\OrderMerchantDispatch;
use App\Models\Product;
use App\Models\ThyagaVoucherHold;
use App\Services\OrderMerchantSeparator;
use App\Services\OrderStockService;
use App\Services\StorePickupSettings;
use App\Services\ThyagaVoucherService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;

class AdminOrderController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Order::with(['items.product.merchant', 'merchantDispatches', 'voucherHold'])->latest();

        if ($status = $request->query('status')) {
            $query->where('order_status', $status);
        }

        if ($paymentStatus = $request->query('payment_status')) {
            $query->where('payment_status', $paymentStatus);
        }

        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('order_number', 'like', "%{$search}%")
                    ->orWhere('customer_name', 'like', "%{$search}%")
                    ->orWhere('customer_email', 'like', "%{$search}%")
                    ->orWhere('customer_phone', 'like', "%{$search}%")
                    ->orWhere('voucher_code', 'like', "%{$search}%")
                    ->orWhere('voucher_redemption_id', 'like', "%{$search}%");
            });
        }

        $orders = $query->paginate(15);

        return response()->json([
            'success' => true,
            'data' => $orders->items(),
            'pagination' => [
                'current_page' => $orders->currentPage(),
                'last_page' => $orders->lastPage(),
                'per_page' => $orders->perPage(),
                'total' => $orders->total(),
            ],
        ]);
    }

    public function show(int $id): JsonResponse
    {
        $order = Order::with(['items.product.images', 'items.product.merchant', 'merchantDispatches', 'voucherHold'])->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $order,
        ]);
    }

    public function updateStatus(Request $request, int $id, ThyagaVoucherService $voucherService): JsonResponse
    {
        $order = Order::with('voucherHold')->findOrFail($id);

        $validated = $request->validate([
            'order_status' => 'sometimes|required|in:pending,processing,shipped,delivered,cancelled',
            'payment_status' => 'sometimes|required|in:pending,paid,failed,refunded',
            'notes' => 'nullable|string',
            'reverse_voucher' => 'sometimes|boolean',
        ]);

        $wantsVoucherReversal = ($validated['order_status'] ?? null) === 'cancelled'
            && $request->boolean('reverse_voucher')
            && ! empty($order->voucher_redemption_id)
            && $order->voucherHold?->status !== ThyagaVoucherHold::STATUS_RELEASED;

        $reversedVoucher = false;
        if ($wantsVoucherReversal) {
            $reversal = $voucherService->reverseForOrder($order, 'Order cancelled by admin');
            if (! $reversal['success']) {
                return response()->json([
                    'success' => false,
                    'message' => $reversal['message'],
                    'error_code' => $reversal['error_code'] ?? null,
                ], $reversal['status_code']);
            }
            $reversedVoucher = true;
            ActivityLog::record(
                'REVERSE_VOUCHER',
                "Reversed Thyāga voucher ({$order->voucher_redemption_id}) during cancellation of Order #{$order->order_number}",
                'Order',
                $order->id,
                $request->user(),
                $request
            );
        }

        $previousOrderStatus = $order->order_status;
        $previousPaymentStatus = $order->payment_status;

        $order->update(collect($validated)->except('reverse_voucher')->all());
        $this->syncStockWithStatus($order, $previousOrderStatus);
        $order->load(['items.product.images', 'items.product.merchant', 'merchantDispatches', 'voucherHold']);

        $changes = [];
        if ($order->order_status !== $previousOrderStatus) {
            $changes[] = 'fulfillment status to '.strtoupper($order->order_status);
        }
        if ($order->payment_status !== $previousPaymentStatus) {
            $changes[] = 'payment status to '.strtoupper($order->payment_status);
        }
        if ($changes === []) {
            $changes[] = 'fulfillment status to '.strtoupper($order->order_status);
        }

        ActivityLog::record(
            'UPDATE_ORDER',
            "Updated Order #{$order->order_number} ".implode(' and ', $changes),
            'Order',
            $order->id,
            $request->user(),
            $request
        );

        $message = $reversedVoucher
            ? "Order #{$order->order_number} cancelled and Thyāga voucher reversed."
            : "Order #{$order->order_number} updated.";

        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $order,
        ]);
    }

    /**
     * Cancelling an order returns its stock; moving it out of "cancelled" takes the stock again.
     */
    private function syncStockWithStatus(Order $order, string $previousStatus): void
    {
        $stock = app(OrderStockService::class);

        if ($order->order_status === 'cancelled' && $previousStatus !== 'cancelled') {
            $stock->release($order);
        } elseif ($previousStatus === 'cancelled' && $order->order_status !== 'cancelled') {
            $stock->reclaim($order);
        }
    }

    /**
     * Reverse a Thyāga voucher redemption attached to an order (Super Admin & Manager with Orders permission).
     */
    public function reverseVoucher(Request $request, int $id, ThyagaVoucherService $voucherService): JsonResponse
    {
        $validated = $request->validate([
            'reason' => 'nullable|string|max:255',
        ]);

        $order = Order::with(['items.product.images', 'items.product.merchant', 'merchantDispatches', 'voucherHold'])->findOrFail($id);
        $result = $voucherService->reverseForOrder($order, $validated['reason'] ?? null);

        if (! $result['success']) {
            return response()->json([
                'success' => false,
                'message' => $result['message'],
                'error_code' => $result['error_code'] ?? null,
            ], $result['status_code']);
        }

        ActivityLog::record(
            'REVERSE_VOUCHER',
            "Reversed Thyāga voucher ({$order->voucher_redemption_id}) for Order #{$order->order_number}"
                .(! empty($validated['reason']) ? ': '.$validated['reason'] : ''),
            'Order',
            $order->id,
            $request->user(),
            $request
        );

        $order->load(['items.product.images', 'items.product.merchant', 'merchantDispatches', 'voucherHold']);

        return response()->json([
            'success' => true,
            'message' => $result['message'],
            'data' => $order,
        ]);
    }

    /**
     * Bulk update the fulfillment status of multiple orders in one action.
     */
    public function bulkUpdateStatus(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'order_ids' => 'required|array|min:1',
            'order_ids.*' => 'required|integer|distinct|exists:orders,id',
            'order_status' => 'required|in:pending,processing,shipped,delivered,cancelled',
        ]);

        $orderIds = array_values(array_unique(array_map('intval', $validated['order_ids'])));
        $newStatus = $validated['order_status'];

        $orders = DB::transaction(function () use ($orderIds, $newStatus) {
            $lockedOrders = Order::whereIn('id', $orderIds)->lockForUpdate()->get();

            foreach ($lockedOrders as $order) {
                $previousStatus = $order->order_status;
                $order->update(['order_status' => $newStatus]);
                $this->syncStockWithStatus($order, $previousStatus);
            }

            return $lockedOrders;
        });

        $orderNumbers = $orders->pluck('order_number')->take(10)->implode(', ');
        $extraCount = max(0, $orders->count() - 10);
        $summarySuffix = $orderNumbers !== ''
            ? ' ('.$orderNumbers.($extraCount > 0 ? " +{$extraCount} more" : '').')'
            : '';

        ActivityLog::record(
            'UPDATE_ORDER',
            "Bulk updated {$orders->count()} order(s) fulfillment status to ".strtoupper($newStatus).$summarySuffix,
            'Order',
            $orders->first()?->id,
            $request->user(),
            $request
        );

        return response()->json([
            'success' => true,
            'message' => "Updated {$orders->count()} order".($orders->count() === 1 ? '' : 's')." to {$newStatus}",
            'data' => [
                'updated_count' => $orders->count(),
                'order_ids' => $orders->pluck('id')->values()->all(),
                'order_status' => $newStatus,
            ],
        ]);
    }

    /**
     * Permanently delete an order and restore its item quantities back to product stock (Super Admin only).
     */
    public function destroy(Request $request, int $id, ThyagaVoucherService $voucherService): JsonResponse
    {
        $orderForVoucher = Order::with('voucherHold')->findOrFail($id);
        $reversedVoucher = false;

        if ($request->boolean('reverse_voucher')
            && ! empty($orderForVoucher->voucher_redemption_id)
            && $orderForVoucher->voucherHold?->status !== ThyagaVoucherHold::STATUS_RELEASED) {
            $reversal = $voucherService->reverseForOrder($orderForVoucher, 'Order deleted by Super Admin');
            if (! $reversal['success']) {
                return response()->json([
                    'success' => false,
                    'message' => $reversal['message'],
                    'error_code' => $reversal['error_code'] ?? null,
                ], $reversal['status_code']);
            }
            $reversedVoucher = true;
            ActivityLog::record(
                'REVERSE_VOUCHER',
                "Reversed Thyāga voucher ({$orderForVoucher->voucher_redemption_id}) before deleting Order #{$orderForVoucher->order_number}",
                'Order',
                $orderForVoucher->id,
                $request->user(),
                $request
            );
        }

        $result = DB::transaction(function () use ($id): array {
            $order = Order::lockForUpdate()->findOrFail($id);
            $orderNumber = $order->order_number;
            $orderId = $order->id;

            // Orders already cancelled have had their stock returned, so nothing is added twice.
            $restoredUnits = app(OrderStockService::class)->release($order);

            $order->delete();

            return [
                'order_id' => $orderId,
                'order_number' => $orderNumber,
                'restored_units' => $restoredUnits,
            ];
        });

        ActivityLog::record(
            'DELETE_ORDER',
            "Deleted Order #{$result['order_number']} and restored {$result['restored_units']} unit(s) back to product stock",
            'Order',
            $result['order_id'],
            $request->user(),
            $request
        );

        return response()->json([
            'success' => true,
            'message' => $reversedVoucher
                ? "Order #{$result['order_number']} deleted, {$result['restored_units']} product unit(s) restored to stock, and Thyāga voucher reversed."
                : "Order #{$result['order_number']} deleted and {$result['restored_units']} product unit(s) added back to stock.",
            'data' => $result + ['voucher_reversed' => $reversedVoucher],
        ]);
    }

    /**
     * Generate structured merchant waybills for an order.
     */
    public function waybills(Request $request, int $id): JsonResponse
    {
        $order = Order::with(['items.product.merchant'])->findOrFail($id);
        $data = $this->buildOrderWaybills($order);

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    /**
     * Email separated merchant order breakdowns (with cost prices) to the selected merchants.
     */
    public function sendToMerchants(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'merchant_keys' => 'required|array|min:1',
            'merchant_keys.*' => 'required|string|max:40',
            'emails' => 'sometimes|array',
            'emails.*' => 'nullable|email|max:255',
        ]);

        $order = Order::with(['items.product.merchant', 'merchantDispatches'])->findOrFail($id);
        $groups = collect(OrderMerchantSeparator::separate($order))
            ->keyBy(fn (array $group): string => $group['merchant_id'] === null ? 'direct' : (string) $group['merchant_id']);

        $emailOverrides = $validated['emails'] ?? [];
        $targets = [];

        foreach (array_unique($validated['merchant_keys']) as $key) {
            $normalizedKey = $key === '0' ? 'direct' : (string) $key;
            $group = $groups->get($normalizedKey);

            if (! $group) {
                throw ValidationException::withMessages([
                    'merchant_keys' => ['One or more selected merchants do not have items on this order.'],
                ]);
            }

            $email = trim((string) ($emailOverrides[$normalizedKey] ?? $group['merchant_email'] ?? ''));
            if ($email === '' || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
                throw ValidationException::withMessages([
                    'emails' => ["Please enter a valid email address for {$group['merchant_name']} before sending."],
                ]);
            }

            $targets[$normalizedKey] = [
                'group' => $group,
                'email' => strtolower($email),
            ];
        }

        $admin = $request->user();
        $sentNames = [];

        foreach ($targets as $target) {
            $group = $target['group'];
            $recipientEmail = $target['email'];

            Mail::to($recipientEmail)->send(new MerchantOrderDispatch($order, $group));

            $merchantId = $group['merchant_id'];
            $attributes = [
                'merchant_name' => $group['merchant_name'],
                'recipient_email' => $recipientEmail,
                'sent_by_admin_id' => $admin?->id,
                'sent_at' => now(),
                'items_count' => $group['item_count'],
                'cost_total' => $group['cost_subtotal'],
            ];

            if ($merchantId === null) {
                $existing = OrderMerchantDispatch::where('order_id', $order->id)
                    ->whereNull('merchant_id')
                    ->first();
                if ($existing) {
                    $existing->update($attributes);
                } else {
                    OrderMerchantDispatch::create(array_merge([
                        'order_id' => $order->id,
                        'merchant_id' => null,
                    ], $attributes));
                }
            } else {
                OrderMerchantDispatch::updateOrCreate([
                    'order_id' => $order->id,
                    'merchant_id' => $merchantId,
                ], $attributes);
            }

            $sentNames[] = $group['merchant_name'];
        }

        $order->load('merchantDispatches');

        ActivityLog::record(
            'SEND_ORDER_TO_MERCHANT',
            "Sent separated Order #{$order->order_number} (cost prices) to: ".implode(', ', $sentNames),
            'Order',
            $order->id,
            $admin,
            $request
        );

        return response()->json([
            'success' => true,
            'message' => 'Sent merchant order breakdown to: '.implode(', ', $sentNames),
            'data' => [
                'merchant_dispatches' => $order->merchantDispatches,
            ],
        ]);
    }

    /**
     * Render the printable HTML waybill view.
     */
    public function printWaybill(Request $request, int $id, ?int $merchantId = null)
    {
        $order = Order::with(['items.product.merchant'])->findOrFail($id);
        $data = $this->buildOrderWaybills($order, $request->only([
            'delivery_date',
            'delivery_address',
            'dispatch_contact',
            'store_address',
        ]));

        if ($merchantId !== null) {
            $data['waybills'] = array_values(array_filter($data['waybills'], function ($wb) use ($merchantId) {
                return (int) ($wb['merchant']['id'] ?? 0) === $merchantId;
            }));
        }

        return view('admin.waybill', [
            'order' => $data['order'],
            'waybills' => $data['waybills'],
            'logoUrl' => $this->resolveLogoUrl(),
        ]);
    }

    /**
     * Generate structured customer delivery note data for a delivery order.
     */
    public function deliveryNote(Request $request, int $id): JsonResponse
    {
        $order = Order::with(['items.product.merchant'])->findOrFail($id);

        if (($order->delivery_method ?? 'delivery') === 'pickup') {
            return response()->json([
                'success' => false,
                'message' => 'Delivery notes are only generated for delivery orders (this order is Store Pickup).',
            ], 422);
        }

        $data = $this->buildDeliveryNote($order, $request->only([
            'dispatch_date',
            'courier_name',
            'tracking_number',
            'delivery_notes',
            'sender_name',
            'sender_address',
            'sender_phone',
        ]));

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    /**
     * Render the printable HTML customer delivery note view for a delivery order.
     */
    public function printDeliveryNote(Request $request, int $id)
    {
        $order = Order::with(['items.product.merchant'])->findOrFail($id);

        if (($order->delivery_method ?? 'delivery') === 'pickup') {
            abort(422, 'Delivery notes are only generated for delivery orders (this order is Store Pickup).');
        }

        $data = $this->buildDeliveryNote($order, $request->only([
            'dispatch_date',
            'courier_name',
            'tracking_number',
            'delivery_notes',
            'sender_name',
            'sender_address',
            'sender_phone',
        ]));

        $labelSize = $request->query('label_size') === '4x6' ? '4x6' : 'a4';

        return view('admin.delivery-note', [
            'deliveryNote' => $data,
            'labelSize' => $labelSize,
            'logoUrl' => $this->resolveLogoUrl(),
        ]);
    }

    /**
     * Build the structured payload for a customer parcel delivery sticker / note.
     *
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function buildDeliveryNote(Order $order, array $overrides = []): array
    {
        $items = [];
        $totalQuantity = 0;

        foreach ($order->items as $item) {
            $quantity = (int) $item->quantity;
            $totalQuantity += $quantity;

            $items[] = [
                'id' => $item->id,
                'product_id' => $item->product_id,
                'product_name' => $item->product_name,
                'sku' => $item->product?->sku ?? '',
                'merchant_name' => $item->product?->merchant?->name ?? 'Thyaga Direct',
                'quantity' => $quantity,
                'unit_price' => round((float) $item->unit_price, 2),
                'total_price' => round((float) $item->total_price, 2),
            ];
        }

        $isPaid = strtolower((string) $order->payment_status) === 'paid';
        $totalAmount = round((float) $order->total, 2);

        $dispatchDate = trim((string) ($overrides['dispatch_date'] ?? ''));
        if ($dispatchDate === '') {
            $dispatchDate = now()->format('d/m/Y');
        }

        $deliveryNotes = array_key_exists('delivery_notes', $overrides)
            ? trim((string) $overrides['delivery_notes'])
            : trim((string) ($order->notes ?? ''));

        $storeSettings = app(StorePickupSettings::class)->get();
        $defaultStoreName = trim((string) ($storeSettings['name'] ?? '')) ?: 'Thyaga Mall';
        $defaultStoreAddress = trim(implode(', ', array_filter([
            trim((string) ($storeSettings['address'] ?? '')),
            trim((string) ($storeSettings['city'] ?? '')),
        ])));
        if ($defaultStoreAddress === '') {
            $defaultStoreAddress = (string) config('thyaga.waybill.store_address', 'No. 2 Sulaiman Terrace, Colombo 5');
        }
        $defaultDispatchContact = (string) config('thyaga.waybill.dispatch_contact', 'JOY - 0710982629');
        $defaultStorePhone = trim((string) ($storeSettings['phone'] ?? '')) ?: $defaultDispatchContact;

        $senderName = trim((string) ($overrides['sender_name'] ?? '')) ?: $defaultStoreName;
        $senderAddress = trim((string) ($overrides['sender_address'] ?? '')) ?: $defaultStoreAddress;
        $senderPhone = trim((string) ($overrides['sender_phone'] ?? '')) ?: $defaultStorePhone;

        return [
            'delivery_note_number' => 'DN-'.$order->order_number,
            'order_id' => $order->id,
            'order_number' => $order->order_number,
            'order_date' => $order->created_at ? $order->created_at->format('d/m/Y') : now()->format('d/m/Y'),
            'dispatch_date' => $dispatchDate,
            'order_status' => $order->order_status,
            'delivery_method' => $order->delivery_method ?? 'delivery',
            'courier_name' => trim((string) ($overrides['courier_name'] ?? '')),
            'tracking_number' => trim((string) ($overrides['tracking_number'] ?? '')),
            'recipient' => [
                'name' => $order->customer_name,
                'phone' => $order->customer_phone,
                'email' => $order->customer_email,
                'address' => $order->shipping_address,
                'city' => $order->shipping_city,
                'postal_code' => $order->shipping_postal_code,
                'notes' => $deliveryNotes,
            ],
            'sender' => [
                'name' => $senderName,
                'address' => $senderAddress,
                'phone' => $senderPhone,
                'dispatch_contact' => $defaultDispatchContact,
            ],
            'items' => $items,
            'total_quantity' => $totalQuantity,
            'totals' => [
                'subtotal' => round((float) $order->subtotal, 2),
                'discount' => round((float) $order->discount, 2),
                'voucher_code' => $order->voucher_code,
                'shipping_fee' => round((float) $order->shipping_fee, 2),
                'total' => $totalAmount,
                'payment_method' => $order->payment_method,
                'payment_status' => $order->payment_status,
                'is_paid' => $isPaid,
                'amount_to_collect' => $isPaid ? 0.0 : $totalAmount,
            ],
        ];
    }

    /**
     * Build structured waybills grouped by merchant for an order.
     *
     * @param  array<string, mixed>  $overrides
     * @return array{order: array<string, mixed>, waybills: array<int, array<string, mixed>>}
     */
    private function buildOrderWaybills(Order $order, array $overrides = []): array
    {
        $order->loadMissing(['items.product.merchant']);

        $groups = [];
        foreach ($order->items as $item) {
            $merchant = $item->product?->merchant;
            $merchantKey = $merchant ? (string) $merchant->id : 'direct';

            if (! isset($groups[$merchantKey])) {
                $groups[$merchantKey] = [
                    'merchant' => [
                        'id' => $merchant?->id ?? null,
                        'name' => $merchant?->name ?? 'Thyaga In-House / Direct',
                        'code' => $merchant?->code ?? 'DIRECT',
                        'phone' => $merchant?->phone ?? (string) config('thyaga.waybill.dispatch_contact', 'JOY- 0710982629'),
                        'contact_person' => $merchant?->contact_person ?? 'Thyaga Operations',
                        'email' => $merchant?->email ?? null,
                        'address' => $merchant?->address ?? (string) config('thyaga.waybill.store_address', 'No.2 Sulaiman Terrace, Colombo 5'),
                        'city' => $merchant?->city ?? 'Colombo 5',
                    ],
                    'items' => [],
                    'subtotal' => 0.0,
                ];
            }

            $unitPrice = (float) $item->unit_price;
            $qty = (int) $item->quantity;
            $totalPrice = (float) $item->total_price ?: ($unitPrice * $qty);

            $groups[$merchantKey]['items'][] = [
                'id' => $item->id,
                'product_id' => $item->product_id,
                'product_name' => $item->product_name,
                'sku' => $item->product?->sku ?? '',
                'quantity' => $qty,
                'unit_price' => $unitPrice,
                'total_price' => $totalPrice,
            ];

            $groups[$merchantKey]['subtotal'] += $totalPrice;
        }

        $waybills = [];
        $defaultDeliveryDate = trim((string) ($overrides['delivery_date'] ?? '')) ?: (string) config('thyaga.waybill.default_delivery_date', 'Within 24 hours');
        $defaultDeliveryAddress = trim((string) ($overrides['delivery_address'] ?? '')) ?: (string) config('thyaga.waybill.default_delivery_address', 'THYAGA OFFICE');
        $storeAddress = trim((string) ($overrides['store_address'] ?? '')) ?: (string) config('thyaga.waybill.store_address', 'No.2 Sulaiman Terrace, Colombo 5');
        $dispatchContact = trim((string) ($overrides['dispatch_contact'] ?? '')) ?: (string) config('thyaga.waybill.dispatch_contact', 'JOY- 0710982629');

        foreach ($groups as $group) {
            $subtotal = round((float) $group['subtotal'], 2);
            $deliveryCharges = 0.00;
            $grandTotal = round($subtotal + $deliveryCharges, 2);

            $waybills[] = [
                'merchant' => $group['merchant'],
                'order_no' => $order->order_number,
                'order_id' => $order->id,
                'date' => $order->created_at ? $order->created_at->format('d/m/Y') : now()->format('d/m/Y'),
                'delivery_date' => $defaultDeliveryDate,
                'delivery_address' => $defaultDeliveryAddress,
                'items' => $group['items'],
                'subtotal' => $subtotal,
                'delivery_charges' => $deliveryCharges,
                'grand_total' => $grandTotal,
                'store_address' => $storeAddress,
                'dispatch_contact' => $dispatchContact,
                'pickup_label' => 'Pickup-',
                'delivery_label' => 'Delivery-',
            ];
        }

        return [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'created_at' => $order->created_at,
                'customer_name' => $order->customer_name,
                'customer_phone' => $order->customer_phone,
                'shipping_address' => $order->shipping_address,
                'shipping_city' => $order->shipping_city,
                'payment_method' => $order->payment_method,
                'order_status' => $order->order_status,
            ],
            'waybills' => $waybills,
        ];
    }

    /**
     * Resolve an inline-safe logo URI so standalone blob print tabs always display the logo.
     */
    private function resolveLogoUrl(): string
    {
        $logoPath = public_path('logo.png');
        if (is_file($logoPath)) {
            $contents = file_get_contents($logoPath);
            if ($contents !== false) {
                return 'data:image/png;base64,'.base64_encode($contents);
            }
        }

        $frontendUrl = rtrim((string) config('app.frontend_url', ''), '/');

        return $frontendUrl !== '' ? $frontendUrl.'/logo.png' : asset('logo.png');
    }
}
