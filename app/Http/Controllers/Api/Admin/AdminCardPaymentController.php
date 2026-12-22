<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Services\CardPaymentSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Admin → Card Payments: offer or stop card payment (WebXpay) at checkout.
 */
class AdminCardPaymentController extends Controller
{
    public function __construct(private CardPaymentSettings $settings) {}

    public function show(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->settings->get(),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'enabled' => 'required|boolean',
        ]);

        $cardPayments = $this->settings->update((bool) $validated['enabled']);

        ActivityLog::record(
            'UPDATE_CARD_PAYMENTS',
            $cardPayments['enabled'] ? 'Card payments switched on at checkout' : 'Card payments switched off at checkout',
            'SiteSetting',
            null,
            $request->user(),
            $request,
        );

        return response()->json([
            'success' => true,
            'message' => $cardPayments['enabled']
                ? 'Card payments are on. Shoppers can pay by card at checkout.'
                : 'Card payments are off. Checkout no longer offers card payment.',
            'data' => $cardPayments,
        ]);
    }
}
