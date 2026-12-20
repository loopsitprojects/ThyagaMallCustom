<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\SnowEffectSettings;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;

class SnowEffectController extends Controller
{
    /**
     * Which Christmas effects the storefront shows. Falls back to all off if the setting can't be read.
     */
    public function show(SnowEffectSettings $settings): JsonResponse
    {
        try {
            $snow = $settings->get();
        } catch (QueryException $e) {
            report($e);
            $snow = $settings->defaults();
        }

        return response()->json([
            'success' => true,
            'data' => $snow,
        ]);
    }
}
