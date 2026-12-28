<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\CustomerPasswordResetMail;
use App\Models\Order;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Throwable;

class CustomerAuthController extends Controller
{
    /**
     * Ties a Google sign-in to the browser that started it, so a sign-in link cannot be handed to someone else.
     */
    public const GOOGLE_BROWSER_COOKIE = 'thyaga_google_signin';

    /**
     * Register a new customer account.
     */
    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'first_name' => 'required_without:name|string|max:120',
            'last_name' => 'required_without:name|string|max:120',
            'name' => 'nullable|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'phone' => ['required', 'string', 'max:30', 'regex:/^[0-9+\-\s()]{9,20}$/'],
            'password' => 'required|string|min:8|confirmed',
        ], [
            'first_name.required_without' => 'First name is required.',
            'last_name.required_without' => 'Last name is required.',
            'phone.required' => 'Mobile number is required.',
            'phone.regex' => 'Please enter a valid mobile number.',
        ]);

        $fullName = trim(implode(' ', array_filter([
            trim((string) ($validated['first_name'] ?? '')),
            trim((string) ($validated['last_name'] ?? '')),
        ])));

        if ($fullName === '') {
            $fullName = trim((string) ($validated['name'] ?? ''));
        }

        $user = User::create([
            'name' => $fullName,
            'email' => strtolower(trim($validated['email'])),
            'phone' => trim($validated['phone']),
            'password' => Hash::make($validated['password']),
            'role' => 'customer',
            'status' => 'active',
            'last_login_at' => now(),
        ]);

        $token = $user->createToken('customer-token', ['customer'])->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Welcome to Thyaga Mall! Your account has been created.',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'role' => $user->role,
                'status' => $user->status,
                'created_at' => $user->created_at,
            ],
        ], 201);
    }

    /**
     * Authenticate an existing customer.
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $email = strtolower(trim($request->email));
        $user = User::where('email', $email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Invalid email or password.'],
            ]);
        }

        if ($user->role !== 'customer') {
            throw ValidationException::withMessages([
                'email' => ['Please sign in via the admin portal.'],
            ]);
        }

        if ($user->status === 'suspended' || $user->status === 'inactive') {
            return response()->json([
                'success' => false,
                'message' => 'Your account has been deactivated. Please contact support at support@thyaga.lk.',
            ], 403);
        }

        $user->update(['last_login_at' => now()]);

        return $this->customerSessionResponse($user, 'Welcome back, '.$user->name.'!');
    }

    /**
     * Get the authenticated customer's profile.
     */
    /**
     * Save the signed-in customer's name, mobile number and delivery address.
     * The email address can't be changed here, as it is how the customer signs in.
     */
    public function updateProfile(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => ['required', 'string', 'max:30', 'regex:/^[0-9+\-\s()]{9,20}$/'],
            'address' => 'required|string|max:500',
            'city' => 'required|string|max:120',
            'postal_code' => 'nullable|string|max:20',
        ], [
            'phone.required' => 'Mobile number is required.',
            'phone.regex' => 'Please enter a valid mobile number.',
            'address.required' => 'Delivery address is required.',
            'city.required' => 'City is required.',
        ]);

        $user = $request->user();
        $user->update(array_map(
            fn (?string $value): ?string => $value === null || trim($value) === '' ? null : trim($value),
            $validated + ['postal_code' => null],
        ));

        return response()->json([
            'success' => true,
            'message' => 'Your details have been saved.',
            'user' => $this->customerProfile($user->fresh()),
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        $user = $request->user();

        $ordersCount = Order::where('user_id', $user->id)->count();

        return response()->json([
            'success' => true,
            'user' => $this->customerProfile($user) + ['orders_count' => $ordersCount],
        ]);
    }

    /**
     * Get customer orders history.
     */
    public function orders(Request $request): JsonResponse
    {
        $user = $request->user();

        $orders = Order::with('items')
            ->where('user_id', $user->id)
            ->latest()
            ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $orders->items(),
            'pagination' => [
                'current_page' => $orders->currentPage(),
                'last_page' => $orders->lastPage(),
                'per_page' => $orders->perPage(),
                'total' => $orders->total(),
            ],
        ]);
    }

    /**
     * Logout customer and revoke token.
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'You have been signed out successfully.',
        ]);
    }

    /**
     * Send a password reset link to an active customer's email address.
     */
    public function forgotPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => 'required|email|max:255',
        ]);

        $email = strtolower(trim($validated['email']));
        $user = User::where('email', $email)
            ->where('role', 'customer')
            ->where('status', 'active')
            ->first();

        if ($user) {
            $token = Str::random(64);

            DB::table('password_reset_tokens')->updateOrInsert(
                ['email' => $email],
                [
                    'token' => Hash::make($token),
                    'created_at' => now(),
                ]
            );

            try {
                Mail::to($user->email)->send(new CustomerPasswordResetMail($user, $token));
            } catch (Throwable $exception) {
                Log::error('Customer password reset email failed', [
                    'email' => $email,
                    'error' => $exception->getMessage(),
                ]);
            }
        }

        return response()->json([
            'success' => true,
            'message' => "If an account exists with {$email}, we've sent password reset instructions.",
        ]);
    }

    /**
     * Reset a customer's password using a valid reset token from email.
     */
    public function resetPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => 'required|email|max:255',
            'token' => 'required|string',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $email = strtolower(trim($validated['email']));
        $record = DB::table('password_reset_tokens')->where('email', $email)->first();

        if (! $record || ! Hash::check((string) $validated['token'], (string) $record->token)) {
            return response()->json([
                'success' => false,
                'message' => 'This password reset link is invalid or has already been used.',
            ], 422);
        }

        $createdAt = Carbon::parse($record->created_at);
        if ($createdAt->lt(now()->subMinutes(60))) {
            DB::table('password_reset_tokens')->where('email', $email)->delete();

            return response()->json([
                'success' => false,
                'message' => 'This password reset link has expired. Please request a new one.',
            ], 422);
        }

        $user = User::where('email', $email)
            ->where('role', 'customer')
            ->where('status', 'active')
            ->first();

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'No active customer account found for this email address.',
            ], 422);
        }

        // The reset link was emailed to this address, so whoever used it owns the email.
        $user->forceFill([
            'password' => Hash::make($validated['password']),
            'email_verified_at' => $user->email_verified_at ?? now(),
        ])->save();

        $user->tokens()->delete();
        DB::table('password_reset_tokens')->where('email', $email)->delete();

        return response()->json([
            'success' => true,
            'message' => 'Your password has been reset successfully. You can now sign in.',
        ]);
    }

    /**
     * Build the Google OAuth 2.0 consent URL for customer sign-in or sign-up.
     */
    public function googleRedirectUrl(Request $request): JsonResponse
    {
        $config = $this->googleOAuthConfig();

        if (! $config) {
            return response()->json([
                'success' => false,
                'message' => 'Google sign-in is not configured yet. Please continue with email and password.',
            ], 422);
        }

        $redirectPath = $this->sanitizeFrontendRedirect($request->query('redirect'));
        $state = Str::random(40);
        $browserKey = Str::random(40);

        Cache::put('google_oauth_state:'.$state, [
            'redirect' => $redirectPath,
            'browser' => hash('sha256', $browserKey),
        ], now()->addMinutes(10));

        $authUrl = 'https://accounts.google.com/o/oauth2/v2/auth?'.http_build_query([
            'client_id' => $config['client_id'],
            'redirect_uri' => $config['redirect'],
            'response_type' => 'code',
            'scope' => 'openid email profile',
            'state' => $state,
            'access_type' => 'online',
            'prompt' => 'select_account',
        ]);

        return response()->json([
            'success' => true,
            'url' => $authUrl,
        ])->cookie(self::GOOGLE_BROWSER_COOKIE, $browserKey, 10, '/', null, $request->isSecure(), true, false, 'lax');
    }

    /**
     * Handle Google OAuth 2.0 callback, find or register the customer, and redirect to the storefront login page.
     */
    public function googleCallback(Request $request): RedirectResponse
    {
        if ($request->filled('error')) {
            return redirect()->away($this->buildFrontendLoginUrl([
                'google_error' => 'Google sign-in was cancelled. Please try again.',
            ]));
        }

        $code = trim((string) $request->query('code', ''));
        $state = trim((string) $request->query('state', ''));

        if ($code === '' || $state === '') {
            return redirect()->away($this->buildFrontendLoginUrl([
                'google_error' => 'Invalid response received from Google. Please try again.',
            ]));
        }

        $statePayload = Cache::pull('google_oauth_state:'.$state);
        if (! is_array($statePayload)) {
            return redirect()->away($this->buildFrontendLoginUrl([
                'google_error' => 'Your Google sign-in session expired. Please try again.',
            ]));
        }

        if (! $this->isSameGoogleBrowser($request, $statePayload['browser'] ?? null)) {
            return redirect()->away($this->buildFrontendLoginUrl([
                'google_error' => 'Please start Google sign-in again from this browser.',
            ]));
        }

        $redirectPath = $this->sanitizeFrontendRedirect($statePayload['redirect'] ?? null);
        $config = $this->googleOAuthConfig();

        if (! $config) {
            return redirect()->away($this->buildFrontendLoginUrl([
                'google_error' => 'Google sign-in is currently unavailable. Please use email and password.',
                'redirect' => $redirectPath,
            ]));
        }

        try {
            $tokenResponse = Http::asForm()->timeout(10)->post('https://oauth2.googleapis.com/token', [
                'code' => $code,
                'client_id' => $config['client_id'],
                'client_secret' => $config['client_secret'],
                'redirect_uri' => $config['redirect'],
                'grant_type' => 'authorization_code',
            ]);

            $accessToken = (string) ($tokenResponse->json('access_token') ?? '');
            if (! $tokenResponse->successful() || $accessToken === '') {
                Log::warning('Google OAuth token exchange failed', [
                    'status' => $tokenResponse->status(),
                ]);

                return redirect()->away($this->buildFrontendLoginUrl([
                    'google_error' => 'Could not verify your Google sign-in. Please try again.',
                    'redirect' => $redirectPath,
                ]));
            }

            $profileResponse = Http::withToken($accessToken)
                ->timeout(10)
                ->get('https://openidconnect.googleapis.com/v1/userinfo');

            if (! $profileResponse->successful()) {
                Log::warning('Google OAuth userinfo fetch failed', [
                    'status' => $profileResponse->status(),
                ]);

                return redirect()->away($this->buildFrontendLoginUrl([
                    'google_error' => 'Could not retrieve your Google profile details. Please try again.',
                    'redirect' => $redirectPath,
                ]));
            }
        } catch (Throwable $exception) {
            Log::warning('Google OAuth request exception', [
                'message' => $exception->getMessage(),
            ]);

            return redirect()->away($this->buildFrontendLoginUrl([
                'google_error' => 'Google sign-in service is temporarily unavailable. Please try again.',
                'redirect' => $redirectPath,
            ]));
        }

        $googleId = trim((string) $profileResponse->json('sub', ''));
        $email = strtolower(trim((string) $profileResponse->json('email', '')));
        $emailVerified = filter_var($profileResponse->json('email_verified', false), FILTER_VALIDATE_BOOLEAN);
        $name = trim((string) $profileResponse->json('name', ''));

        if ($googleId === '' || $email === '' || ! $emailVerified) {
            return redirect()->away($this->buildFrontendLoginUrl([
                'google_error' => 'Your Google account must have a verified email address.',
                'redirect' => $redirectPath,
            ]));
        }

        $user = User::where('google_id', $googleId)->first();
        $isLinkingByEmail = false;
        if (! $user) {
            $user = User::where('email', $email)->first();
            $isLinkingByEmail = $user !== null;
        }

        if ($user) {
            if ($user->role !== 'customer') {
                return redirect()->away($this->buildFrontendLoginUrl([
                    'google_error' => 'Please sign in via the admin portal.',
                ]));
            }

            if ($user->status === 'suspended' || $user->status === 'inactive') {
                return redirect()->away($this->buildFrontendLoginUrl([
                    'google_error' => 'Your account has been deactivated. Please contact support at support@thyaga.lk.',
                ]));
            }

            // Anyone can register with an email address they don't own. Until the owner has proved it
            // (by Google now, or an emailed password reset), the account's password and sign-ins may belong
            // to someone else, so they stop working and only the email's owner keeps access.
            if ($isLinkingByEmail && $user->email_verified_at === null) {
                $user->forceFill(['password' => Hash::make(Str::random(40))]);
                $user->tokens()->delete();
            }

            $user->forceFill([
                'google_id' => $googleId,
                'name' => $user->name !== '' ? $user->name : ($name !== '' ? $name : Str::before($email, '@')),
                'email_verified_at' => $user->email_verified_at ?? now(),
                'last_login_at' => now(),
            ])->save();

            $message = 'Welcome back, '.$user->name.'!';
        } else {
            $user = User::create([
                'name' => $name !== '' ? $name : Str::before($email, '@'),
                'email' => $email,
                'password' => Hash::make(Str::random(40)),
                'google_id' => $googleId,
                'role' => 'customer',
                'status' => 'active',
                'last_login_at' => now(),
            ]);

            $user->forceFill([
                'email_verified_at' => now(),
            ])->save();

            $message = 'Welcome to Thyaga Mall! Your account has been created.';
        }

        $exchangeCode = Str::random(48);
        Cache::put('google_auth_exchange:'.$exchangeCode, [
            'user_id' => $user->id,
            'redirect' => $redirectPath,
            'message' => $message,
            'browser' => $statePayload['browser'],
        ], now()->addMinutes(5));

        return redirect()->away($this->buildFrontendLoginUrl([
            'google_code' => $exchangeCode,
            'redirect' => $redirectPath,
        ]));
    }

    /**
     * Exchange a short-lived single-use Google callback code for a Sanctum customer session.
     */
    public function googleExchange(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => 'required|string|min:16|max:128',
        ]);

        $payload = Cache::pull('google_auth_exchange:'.$validated['code']);
        if (! is_array($payload) || empty($payload['user_id']) || ! $this->isSameGoogleBrowser($request, $payload['browser'] ?? null)) {
            return response()->json([
                'success' => false,
                'message' => 'This Google sign-in session has expired or was already used. Please try again.',
            ], 422);
        }

        $user = User::find($payload['user_id']);
        if (! $user || $user->role !== 'customer') {
            return response()->json([
                'success' => false,
                'message' => 'Please sign in via the admin portal.',
            ], 403);
        }

        if ($user->status === 'suspended' || $user->status === 'inactive') {
            return response()->json([
                'success' => false,
                'message' => 'Your account has been deactivated. Please contact support at support@thyaga.lk.',
            ], 403);
        }

        return $this->customerSessionResponse(
            $user,
            (string) ($payload['message'] ?? 'Welcome back, '.$user->name.'!'),
            200,
            ['redirect' => $this->sanitizeFrontendRedirect($payload['redirect'] ?? null)],
        )->withoutCookie(self::GOOGLE_BROWSER_COOKIE);
    }

    /**
     * Whether this request comes from the browser that started the Google sign-in.
     */
    private function isSameGoogleBrowser(Request $request, mixed $expectedHash): bool
    {
        $browserKey = $request->cookie(self::GOOGLE_BROWSER_COOKIE);

        return is_string($expectedHash) && is_string($browserKey) && $browserKey !== ''
            && hash_equals($expectedHash, hash('sha256', $browserKey));
    }

    /**
     * Issue a Sanctum token and standard customer auth payload.
     *
     * @param  array<string, mixed>  $extra
     */
    private function customerSessionResponse(User $user, string $message, int $status = 200, array $extra = []): JsonResponse
    {
        $token = $user->createToken('customer-token', ['customer'])->plainTextToken;

        return response()->json(array_merge([
            'success' => true,
            'message' => $message,
            'token' => $token,
            'user' => $this->customerProfile($user),
        ], $extra), $status);
    }

    /**
     * The customer details the storefront shows and fills checkout with.
     *
     * @return array<string, mixed>
     */
    private function customerProfile(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'phone' => $user->phone,
            'address' => $user->address,
            'city' => $user->city,
            'postal_code' => $user->postal_code,
            'profile_complete' => $user->hasCompleteProfile(),
            'signed_in_with_google' => $user->google_id !== null,
            'role' => $user->role,
            'status' => $user->status,
            'created_at' => $user->created_at,
        ];
    }

    /**
     * Resolve configured Google OAuth credentials and callback URL.
     *
     * @return array{client_id: string, client_secret: string, redirect: string}|null
     */
    private function googleOAuthConfig(): ?array
    {
        $clientId = trim((string) config('services.google.client_id', ''));
        $clientSecret = trim((string) config('services.google.client_secret', ''));
        $redirect = trim((string) config('services.google.redirect', '')) ?: url('/api/auth/google/callback');

        if ($clientId === '' || $clientSecret === '') {
            return null;
        }

        return [
            'client_id' => $clientId,
            'client_secret' => $clientSecret,
            'redirect' => $redirect,
        ];
    }

    /**
     * Sanitize an in-app storefront redirect path so open redirects are never allowed.
     */
    private function sanitizeFrontendRedirect(mixed $redirect): string
    {
        $path = is_string($redirect) ? trim($redirect) : '';

        if ($path === '' || ! str_starts_with($path, '/') || str_starts_with($path, '//') || str_contains($path, '\\')) {
            return '/account';
        }

        return $path;
    }

    /**
     * Build a storefront /login URL with query parameters for Google OAuth return handling.
     *
     * @param  array<string, string>  $query
     */
    private function buildFrontendLoginUrl(array $query): string
    {
        $frontendUrl = rtrim((string) config('app.frontend_url', ''), '/');

        return $frontendUrl.'/login/?'.http_build_query($query);
    }
}
