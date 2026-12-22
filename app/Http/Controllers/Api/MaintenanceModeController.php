<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\MaintenanceModeSettings;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;

class MaintenanceModeController extends Controller
{
    /**
     * Whether the store is closed for maintenance, and the message to show. Falls back to open if the setting can't be read.
     */
    public function show(MaintenanceModeSettings $settings): JsonResponse
    {
        try {
            $maintenance = $settings->get();
        } catch (QueryException $e) {
            report($e);
            $maintenance = $settings->defaults();
        }

        return response()->json([
            'success' => true,
            'data' => $maintenance,
        ]);
    }
}
