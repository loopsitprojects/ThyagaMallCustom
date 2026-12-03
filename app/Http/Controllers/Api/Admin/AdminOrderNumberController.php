<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Services\OrderNumberSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Admin → Orders → Order numbers: the prefix and counter new orders are numbered with.
 */
class AdminOrderNumberController extends Controller
{
    public function __construct(private readonly OrderNumberSettings $settings) {}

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
            // Goes into URLs and WebXpay's pipe-separated fields, so letters, digits and dashes only.
            'prefix' => ['present', 'nullable', 'string', 'max:15', 'regex:/^[A-Za-z0-9-]*$/D'],
            'digits' => 'required|integer|between:1,10',
            'next_number' => 'sometimes|required|integer|between:1,999999999',
        ], [
            'prefix.regex' => 'The prefix can only contain letters, numbers and dashes.',
        ]);

        $changes = [
            'enabled' => (bool) $validated['enabled'],
            'prefix' => strtoupper((string) $validated['prefix']),
            'digits' => (int) $validated['digits'],
        ];
        if (isset($validated['next_number'])) {
            $changes['next_number'] = (int) $validated['next_number'];
        }

        $settings = $this->settings->update($changes);

        ActivityLog::record(
            'UPDATE_ORDER_NUMBERS',
            $settings['enabled']
                ? "Order number sequence on: prefix '{$settings['prefix']}', next number {$settings['next_number']}, at least {$settings['digits']} digit(s)"
                : 'Switched the order number sequence off',
            'SiteSetting',
            null,
            $request->user(),
            $request,
        );

        return response()->json([
            'success' => true,
            'message' => $settings['enabled'] ? 'Order number sequence saved' : 'Sequence off: new orders get a random number',
            'data' => $settings,
        ]);
    }
}
