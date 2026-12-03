<?php

namespace App\Http\Middleware;

use App\Models\Admin;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Ensures the authenticated Admin holds at least one of the required page permissions.
 */
class EnsureAdminPermission
{
    public function handle(Request $request, Closure $next, string ...$permissions): Response
    {
        $user = $request->user();

        if (! $user instanceof Admin || ! $user->tokenCan('admin')) {
            return response()->json([
                'success' => false,
                'message' => 'Administrator access required.',
            ], 403);
        }

        if ($user->status !== 'active') {
            $user->currentAccessToken()?->delete();

            return response()->json([
                'success' => false,
                'message' => 'This administrator account is not active.',
            ], 403);
        }

        if (! empty($permissions) && ! $user->hasAnyPermission($permissions)) {
            return response()->json([
                'success' => false,
                'message' => 'You do not have permission to access this resource.',
            ], 403);
        }

        return $next($request);
    }
}
