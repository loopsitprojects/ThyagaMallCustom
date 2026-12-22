<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Services\MaintenanceModeSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Admin → Maintenance Mode: close the store to every shopper, or open it again.
 */
class AdminMaintenanceModeController extends Controller
{
    public function __construct(private MaintenanceModeSettings $settings) {}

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
            'message' => 'nullable|string|max:500',
        ]);

        $message = trim((string) ($validated['message'] ?? ''));

        $maintenance = $this->settings->update([
            'enabled' => (bool) $validated['enabled'],
            'message' => $message !== '' ? $message : null,
        ]);

        ActivityLog::record(
            'UPDATE_MAINTENANCE_MODE',
            $maintenance['enabled'] ? 'Maintenance mode switched on: the store is closed' : 'Maintenance mode switched off: the store is open',
            'SiteSetting',
            null,
            $request->user(),
            $request,
        );

        return response()->json([
            'success' => true,
            'message' => $maintenance['enabled']
                ? 'Maintenance mode is on. Shoppers now see the maintenance page.'
                : 'Maintenance mode is off. The store is open again.',
            'data' => $maintenance,
        ]);
    }
}
