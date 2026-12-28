<?php

use App\Http\Middleware\BlockStorefrontDuringMaintenance;
use App\Http\Middleware\EnsureAdmin;
use App\Http\Middleware\EnsureAdminPermission;
use App\Http\Middleware\EnsureCustomer;
use App\Http\Middleware\VerifyRecaptcha;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Cloudflare's published ranges (cloudflare.com/ips), so rate limits and logs use the visitor's own address.
        $middleware->trustProxies(
            at: [
                '173.245.48.0/20',
                '103.21.244.0/22',
                '103.22.200.0/22',
                '103.31.4.0/22',
                '141.101.64.0/18',
                '108.162.192.0/18',
                '190.93.240.0/20',
                '188.114.96.0/20',
                '197.234.240.0/22',
                '198.41.128.0/17',
                '162.158.0.0/15',
                '104.16.0.0/13',
                '104.24.0.0/14',
                '172.64.0.0/13',
                '131.0.72.0/22',
                '2400:cb00::/32',
                '2606:4700::/32',
                '2803:f800::/32',
                '2405:b500::/32',
                '2405:8100::/32',
                '2a06:98c0::/29',
                '2c0f:f248::/32',
            ],
            headers: Request::HEADER_X_FORWARDED_FOR | Request::HEADER_X_FORWARDED_PROTO,
        );

        // Maintenance mode closes the storefront API; the admin portal and payment callbacks stay open.
        $middleware->appendToGroup('api', BlockStorefrontDuringMaintenance::class);

        // The API has no login page: signed-out API calls get a 401 instead of a redirect to a missing route.
        $middleware->redirectGuestsTo(fn (Request $request): ?string => $request->is('api/*') ? null : '/');

        $middleware->alias([
            'admin' => EnsureAdmin::class,
            'admin.permission' => EnsureAdminPermission::class,
            'customer' => EnsureCustomer::class,
            'recaptcha' => VerifyRecaptcha::class,
        ]);

        $middleware->validateCsrfTokens(except: [
            'api/*',
            'payment/*',
            'payment/webxpay/*',
            'api/payment/webxpay/*',
            'checkout',
            'checkout/*',
            '*webxpay*',
            '*checkout*',
            'ThyagaMall/api/payment/webxpay/*',
            'ThyagaMall/checkout',
            'ThyagaMall/checkout/*',
            'thyaga/api/payment/webxpay/*',
            'thyaga/checkout',
            'thyaga/checkout/*',
            'Thyaga/api/payment/webxpay/*',
            'Thyaga/checkout',
            'Thyaga/checkout/*',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // API errors are always JSON with their real status code (404, 422, ...).
        // Laravel only includes file paths / stack traces when APP_DEBUG=true.
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson()
        );
    })->create();
