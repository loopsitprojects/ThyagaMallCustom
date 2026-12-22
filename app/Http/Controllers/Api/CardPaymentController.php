<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\CardPaymentSettings;
use Illuminate\Http\JsonResponse;

class CardPaymentController extends Controller
{
    /**
     * Whether checkout offers card payment.
     */
    public function show(CardPaymentSettings $settings): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => ['enabled' => $settings->isEnabled()],
        ]);
    }
}
