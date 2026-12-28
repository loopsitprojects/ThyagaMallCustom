<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Services\StorePickupSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Admin → Store Pickup: switch the checkout pickup option on/off and set the store's details.
 */
class AdminStorePickupController extends Controller
{
    public function __construct(private StorePickupSettings $settings) {}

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
            'pay_at_store' => 'sometimes|boolean',
            'name' => 'required|string|max:100',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'phone' => 'nullable|string|max:50',
            'opening_hours' => 'nullable|string|max:150',
            'instructions' => 'nullable|string|max:300',
        ]);

        $payAtStoreBefore = $this->settings->get()['pay_at_store'];
        $pickup = $this->settings->update($validated);

        if ($pickup['pay_at_store'] !== $payAtStoreBefore) {
            ActivityLog::record(
                'UPDATE_PAY_AT_STORE',
                $pickup['pay_at_store'] ? 'Pay at Store switched on at checkout' : 'Pay at Store switched off at checkout',
                'SiteSetting',
                null,
                $request->user(),
                $request,
            );
        }

        ActivityLog::record(
            'UPDATE_STORE_PICKUP',
            $pickup['enabled'] ? "Updated store pickup ({$pickup['name']}, {$pickup['city']})" : 'Switched store pickup off',
            'SiteSetting',
            null,
            $request->user(),
            $request,
        );

        return response()->json([
            'success' => true,
            'message' => match (true) {
                $pickup['pay_at_store'] !== $payAtStoreBefore => $pickup['pay_at_store']
                    ? 'Pay at Store is on. Pickup customers can pay when they collect.'
                    : 'Pay at Store is off. Pickup orders must be paid by card or gift voucher.',
                $pickup['enabled'] => 'Store pickup saved and offered at checkout',
                default => 'Store pickup saved (switched off at checkout)',
            },
            'data' => $pickup,
        ]);
    }
}
