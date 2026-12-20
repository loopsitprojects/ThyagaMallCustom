<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Services\SnowEffectSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Admin → Snow Effect: switch the storefront's falling snow on or off.
 */
class AdminSnowEffectController extends Controller
{
    public function __construct(private SnowEffectSettings $settings) {}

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

        $snow = $this->settings->update(['enabled' => (bool) $validated['enabled']]);

        ActivityLog::record(
            'UPDATE_SNOW_EFFECT',
            $snow['enabled'] ? 'Switched the storefront snow effect on' : 'Switched the storefront snow effect off',
            'SiteSetting',
            null,
            $request->user(),
            $request,
        );

        return response()->json([
            'success' => true,
            'message' => $snow['enabled'] ? 'Snow is now falling on the storefront' : 'Snow effect switched off',
            'data' => $snow,
        ]);
    }
}
