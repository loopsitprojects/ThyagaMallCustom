<?php

namespace App\Http\Middleware;

use App\Services\MaintenanceModeSettings;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Refuses storefront API requests with 503 while maintenance mode is on.
 * The admin portal, the maintenance status, health checks and payment gateway callbacks keep working.
 */
class BlockStorefrontDuringMaintenance
{
    /**
     * API paths that stay available during maintenance.
     *
     * @var list<string>
     */
    private const ALWAYS_OPEN = [
        'api',
        'api/health',
        'api/maintenance',
        'api/admin',
        'api/admin/*',
        'api/payment/webxpay/*',
    ];

    public function __construct(private MaintenanceModeSettings $settings) {}

    public function handle(Request $request, Closure $next): Response
    {
        if ($request->is(...self::ALWAYS_OPEN) || ! $this->settings->isEnabled()) {
            return $next($request);
        }

        return response()->json([
            'success' => false,
            'error_code' => 'MAINTENANCE_MODE',
            'message' => 'Thyaga Mall is closed for maintenance. Please check back soon.',
        ], 503);
    }
}
