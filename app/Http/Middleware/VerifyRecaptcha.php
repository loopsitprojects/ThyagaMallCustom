<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;

/**
 * Checks the Google reCAPTCHA v3 token a form sends in the X-Recaptcha-Token header, so bots can't
 * sign in, register, place orders or try voucher codes. Used as recaptcha:{action}, where action is
 * the name the page gave the token.
 *
 * Does nothing while RECAPTCHA_SECRET_KEY is not set. If Google can't be reached the request is let
 * through, so an outage at Google never stops shoppers from ordering.
 */
class VerifyRecaptcha
{
    private const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';

    public function handle(Request $request, Closure $next, string $action): Response
    {
        $secret = (string) config('services.recaptcha.secret_key');

        if ($secret === '') {
            return $next($request);
        }

        $token = (string) $request->header('X-Recaptcha-Token', '');

        if ($token === '') {
            return $this->refuse();
        }

        try {
            $result = Http::asForm()->timeout(5)->post(self::VERIFY_URL, [
                'secret' => $secret,
                'response' => $token,
                'remoteip' => $request->ip(),
            ])->json();
        } catch (ConnectionException $e) {
            Log::warning('reCAPTCHA could not be checked, request allowed', ['action' => $action]);

            return $next($request);
        }

        $passed = is_array($result)
            && ($result['success'] ?? false) === true
            && ($result['action'] ?? null) === $action
            && (float) ($result['score'] ?? 0) >= (float) config('services.recaptcha.min_score');

        if (! $passed) {
            Log::info('reCAPTCHA refused a request', [
                'action' => $action,
                'score' => $result['score'] ?? null,
                'errors' => $result['error-codes'] ?? null,
            ]);

            return $this->refuse();
        }

        return $next($request);
    }

    private function refuse(): Response
    {
        return response()->json([
            'success' => false,
            'error_code' => 'RECAPTCHA_FAILED',
            'message' => 'We could not confirm you are not a robot. Please refresh the page and try again.',
        ], 422);
    }
}
