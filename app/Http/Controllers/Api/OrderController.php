<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\PublicOrderResource;
use App\Jobs\SendOrderPlacedEmails;
use App\Models\FlashSaleItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ThyagaVoucherHold;
use App\Models\User;
use App\Models\Voucher;
use App\Services\CardPaymentSettings;
use App\Services\OrderNumberSettings;
use App\Services\ShippingCalculator;
use App\Services\StorePickupSettings;
use App\Services\ThyagaVoucherService;
use App\Services\WebxpayService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'required|string|max:50',
            'delivery_method' => 'sometimes|string|in:delivery,pickup',
            // Not needed for store pickup: the store's own address is saved instead.
            'shipping_address' => 'exclude_if:delivery_method,pickup|required|string',
            'shipping_city' => 'exclude_if:delivery_method,pickup|required|string|max:100',
            'shipping_postal_code' => 'exclude_if:delivery_method,pickup|nullable|string|max:20',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1|max:100',
            'voucher_code' => 'nullable|string',
            'voucher_redemption_id' => 'nullable|string',
            'voucher_owner_name' => 'nullable|string',
            // Ignored: the voucher amount is taken from the server-side hold record.
            'voucher_amount' => 'nullable|numeric|min:0',
            'payment_method' => 'required|string|in:cod,card,webxpay,voucher,voucher_cod,cash_transfer,bank_transfer',
            'transfer_reference' => 'nullable|string|max:160',
            'notes' => 'nullable|string',
        ]);

        if (($validated['payment_method'] ?? '') === 'bank_transfer') {
            $validated['payment_method'] = 'cash_transfer';
        }

        if (! empty($validated['transfer_reference'])) {
            $refNote = 'Cash Transfer Ref: '.trim((string) $validated['transfer_reference']);
            $existingNotes = trim((string) ($validated['notes'] ?? ''));
            $validated['notes'] = $existingNotes !== '' ? $existingNotes."\n".$refNote : $refNote;
        }

        $isPickup = ($validated['delivery_method'] ?? 'delivery') === 'pickup';
        $cardPaymentsEnabled = app(CardPaymentSettings::class)->isEnabled();

        if (! $cardPaymentsEnabled && in_array($validated['payment_method'], ['card', 'webxpay'], true)) {
            throw ValidationException::withMessages([
                'payment_method' => ['Card payment is not available right now. Please choose another way to pay.'],
            ]);
        }

        // Paying in cash at pickup ("Pay at Store") is checked against its own switch below.
        if (! $isPickup && ! config('thyaga.cash_on_delivery') && in_array($validated['payment_method'], ['cod', 'voucher_cod'], true)) {
            throw ValidationException::withMessages([
                'payment_method' => ['Cash on delivery is not available. Please pay by card.'],
            ]);
        }

        if ($isPickup) {
            $pickup = app(StorePickupSettings::class)->get();

            if (! $pickup['enabled']) {
                throw ValidationException::withMessages([
                    'delivery_method' => ['Store pickup is not available right now. Please choose home delivery.'],
                ]);
            }

            if (! $pickup['pay_at_store'] && in_array($validated['payment_method'], ['cod', 'voucher_cod'], true)) {
                throw ValidationException::withMessages([
                    'payment_method' => ['Paying at the store is not available right now. Please choose another way to pay.'],
                ]);
            }

            // Saved on the order so staff, receipts and emails show where it is collected.
            $validated['shipping_address'] = $pickup['name'].', '.$pickup['address'];
            $validated['shipping_city'] = $pickup['city'];
        }

        return DB::transaction(function () use ($validated, $isPickup, $cardPaymentsEnabled) {
            $subtotal = 0;
            $orderItemsData = [];

            foreach ($validated['items'] as $item) {
                $product = Product::with('images')->lockForUpdate()->findOrFail($item['product_id']);

                if (! $product->is_active) {
                    throw ValidationException::withMessages([
                        'items' => ["\"{$product->name}\" is no longer available."],
                    ]);
                }

                $minimumQuantity = $product->minimumOrderQuantity();
                if ($item['quantity'] < $minimumQuantity) {
                    throw ValidationException::withMessages([
                        'items' => ["\"{$product->name}\" must be bought in a quantity of at least {$minimumQuantity}."],
                    ]);
                }

                if ($product->stock_quantity < $item['quantity']) {
                    throw ValidationException::withMessages([
                        'items' => ["Only {$product->stock_quantity} of \"{$product->name}\" left in stock."],
                    ]);
                }
                $regularPrice = $product->sale_price ?: $product->regular_price;
                $primaryImg = $product->primary_image;
                $remainingQuantity = (int) $item['quantity'];

                // A running flash sale sets the price for as many units as its allowance has left;
                // any extra units are charged at the normal price on their own line.
                $flashItem = FlashSaleItem::where('product_id', $product->id)
                    ->whereHas('flashSale', fn ($q) => $q->running())
                    ->lockForUpdate()
                    ->first();

                if ($flashItem !== null && $flashItem->stock_remaining > 0) {
                    $flashQuantity = min($remainingQuantity, $flashItem->stock_remaining);
                    $flashLineTotal = $flashItem->flash_price * $flashQuantity;
                    $subtotal += $flashLineTotal;

                    $orderItemsData[] = [
                        'product_id' => $product->id,
                        'flash_sale_item_id' => $flashItem->id,
                        'product_name' => $product->name,
                        'product_image' => $primaryImg,
                        'unit_price' => $flashItem->flash_price,
                        'quantity' => $flashQuantity,
                        'total_price' => $flashLineTotal,
                    ];

                    $flashItem->increment('quantity_sold', $flashQuantity);
                    $remainingQuantity -= $flashQuantity;
                }

                if ($remainingQuantity > 0) {
                    $lineTotal = $regularPrice * $remainingQuantity;
                    $subtotal += $lineTotal;

                    $orderItemsData[] = [
                        'product_id' => $product->id,
                        'flash_sale_item_id' => null,
                        'product_name' => $product->name,
                        'product_image' => $primaryImg,
                        'unit_price' => $regularPrice,
                        'quantity' => $remainingQuantity,
                        'total_price' => $lineTotal,
                    ];
                }

                // Decrement stock
                $product->decrement('stock_quantity', $item['quantity']);
            }

            $shippingFee = ShippingCalculator::calculate(
                $subtotal,
                $isPickup,
                $validated['shipping_city'] ?? null,
                $validated['shipping_postal_code'] ?? null,
            );

            // Calculate voucher discount (Thyāga API or local DB)
            $discount = 0.00;
            $voucherCode = null;
            $redemptionId = $validated['voucher_redemption_id'] ?? null;
            $hold = null;
            $thyagaService = app(ThyagaVoucherService::class);

            if ($redemptionId) {
                // The discount must come from a hold this server verified via OTP —
                // never from an amount supplied by the browser. Each hold is single-use.
                $hold = ThyagaVoucherHold::usable()->where('redemption_id', $redemptionId)->lockForUpdate()->first();

                if (! $thyagaService->isConfigured()
                    || $hold === null
                    || ! $thyagaService->validateHoldStatus($redemptionId)) {
                    throw ValidationException::withMessages([
                        'voucher_redemption_id' => ['The Thyāga voucher hold has expired or is invalid. Please re-verify your voucher.'],
                    ]);
                }

                $discount = min($subtotal + $shippingFee, (float) $hold->amount);
                // The voucher number saved when the voucher was verified, so staff can trace the order back to it.
                $voucherCode = $hold->voucher_code
                    ?: (filled($validated['voucher_code'] ?? null) ? strtoupper(trim($validated['voucher_code'])) : 'THYAGA-VOUCHER');
            } elseif (! empty($validated['voucher_code'])) {
                $voucher = Voucher::where('code', strtoupper(trim($validated['voucher_code'])))->first();
                if ($voucher && $voucher->isValidForAmount($subtotal)) {
                    $discount = $voucher->calculateDiscount($subtotal);
                    $voucherCode = $voucher->code;
                    $voucher->increment('times_used');
                }
            }

            $total = max(0, ($subtotal - $discount) + $shippingFee);

            // Without cash on delivery, a voucher-only home delivery must be fully covered by the voucher.
            if (! $isPickup && ! config('thyaga.cash_on_delivery') && $validated['payment_method'] === 'voucher' && $total > 0) {
                throw ValidationException::withMessages([
                    'payment_method' => [$cardPaymentsEnabled
                        ? 'Your voucher does not cover the full amount. Please pay the remaining balance by card.'
                        : 'Your voucher does not cover the full amount. Card payment is not available right now, so please choose store pickup and pay the rest at the store.'],
                ]);
            }
            $orderNumber = app(OrderNumberSettings::class)->allocate();
            // Sequential numbers can be guessed, so those orders also get a private key.
            $accessKey = $orderNumber === null ? null : Str::random(32);

            // Long random suffix so order numbers (which unlock order details) can't be guessed.
            while ($orderNumber === null || ($accessKey === null && Order::where('order_number', $orderNumber)->exists())) {
                $orderNumber = 'THY-'.now()->format('Ymd').'-'.strtoupper(Str::random(10));
            }

            // Only link the order to an account when that customer is actually signed in.
            // (Emails are unverified, so matching guest orders by email would leak them.)
            $authUser = auth('sanctum')->user();
            $userId = $authUser instanceof User && $authUser->role === 'customer'
                ? $authUser->id
                : null;

            $isOnlinePayment = in_array($validated['payment_method'], ['card', 'webxpay']) && $total > 0;
            $paymentStatus = ($validated['payment_method'] === 'voucher' && $total == 0) ? 'paid' : 'pending';

            $order = Order::create([
                'order_number' => $orderNumber,
                'access_key' => $accessKey,
                'user_id' => $userId,
                'customer_name' => $validated['customer_name'],
                'customer_email' => $validated['customer_email'],
                'customer_phone' => $validated['customer_phone'],
                'shipping_address' => $validated['shipping_address'],
                'shipping_city' => $validated['shipping_city'],
                'shipping_postal_code' => $validated['shipping_postal_code'] ?? null,
                'delivery_method' => $isPickup ? 'pickup' : 'delivery',
                'subtotal' => $subtotal,
                'discount' => $discount,
                'shipping_fee' => $shippingFee,
                'total' => $total,
                'voucher_code' => $voucherCode,
                'voucher_redemption_id' => $redemptionId,
                'voucher_owner_name' => $validated['voucher_owner_name'] ?? null,
                'payment_method' => $validated['payment_method'],
                'payment_status' => $paymentStatus,
                'order_status' => 'pending',
                'notes' => $validated['notes'] ?? null,
            ]);

            if ($hold !== null) {
                $hold->update(['status' => ThyagaVoucherHold::STATUS_USED, 'order_id' => $order->id]);
            }

            foreach ($orderItemsData as $itemData) {
                $itemData['order_id'] = $order->id;
                OrderItem::create($itemData);
            }

            // If order has a held Thyāga redemption and no online gateway pending (COD or fully paid by voucher), complete it immediately
            if ($redemptionId && ! $isOnlinePayment) {
                $thyagaService->completeForOrder($order);
            }

            $responseData = [
                'order_id' => $order->id,
                'order_number' => $order->order_number,
                'access_key' => $order->access_key,
                'total' => $order->total,
                'shipping_fee' => $order->shipping_fee,
                'delivery_method' => $order->delivery_method,
                'discount' => $order->discount,
                'order_status' => $order->order_status,
                'payment_method' => $order->payment_method,
                'payment_status' => $order->payment_status,
            ];

            if ($isOnlinePayment) {
                $webxpayService = app(WebxpayService::class);
                $paymentPayload = $webxpayService->preparePaymentPayload($order);
                $responseData['payment_url'] = $paymentPayload['gateway_url'];
                $responseData['payment_params'] = $paymentPayload['params'];
                $responseData['redirect_required'] = true;
            } else {
                // Online payments notify the store once WebXpay confirms the payment instead.
                DB::afterCommit(fn () => SendOrderPlacedEmails::dispatchAfterResponse($order));
            }

            return response()->json([
                'success' => true,
                'message' => $isOnlinePayment
                    ? 'Order placed. Redirecting to WebXpay secure gateway...'
                    : 'Thank you! Your order has been placed successfully.',
                'data' => $responseData,
            ], 201);
        });
    }

    public function show(string $orderNumber): JsonResponse
    {
        return $this->publicOrder($orderNumber);
    }

    /**
     * Same as show(), but proves access with the order's key or the customer's email / phone.
     * A POST, so those never end up in URLs and server logs.
     */
    public function track(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'order_number' => 'required|string|max:60',
            'key' => 'nullable|string|max:40',
            'contact' => 'nullable|string|max:255',
        ]);

        return $this->publicOrder($validated['order_number'], $validated['key'] ?? null, $validated['contact'] ?? null);
    }

    /**
     * Missing orders and refused ones get the same 404, so numbers can't be probed.
     */
    private function publicOrder(string $orderNumber, ?string $key = null, ?string $contact = null): JsonResponse
    {
        $order = Order::where('order_number', $orderNumber)->with('items')->first();
        $viewer = auth('sanctum')->user();

        abort_unless($order?->canBeViewedWith($viewer instanceof User ? $viewer : null, $key, $contact) ?? false, 404, 'Order not found.');

        return response()->json([
            'success' => true,
            'data' => new PublicOrderResource($order),
        ]);
    }

    /**
     * Return public Cash / Bank Transfer instructions configured for checkout.
     */
    public function bankTransferDetails(): JsonResponse
    {
        $details = config('thyaga.bank_transfer', []);

        return response()->json([
            'success' => true,
            'data' => [
                'bank_name' => (string) ($details['bank_name'] ?? ''),
                'account_name' => (string) ($details['account_name'] ?? ''),
                'account_number' => (string) ($details['account_number'] ?? ''),
                'branch' => (string) ($details['branch'] ?? ''),
                'whatsapp' => (string) ($details['whatsapp'] ?? '+94 70 685 0414'),
                'email' => (string) ($details['email'] ?? 'mall@thyaga.lk'),
            ],
        ]);
    }
}
