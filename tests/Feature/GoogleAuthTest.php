<?php

namespace Tests\Feature;

use App\Http\Controllers\Api\CustomerAuthController;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class GoogleAuthTest extends TestCase
{
    use RefreshDatabase;

    /** Where the last Google callback sent the browser. */
    private string $lastGoogleRedirect = '';

    /**
     * Ask for the Google consent link the way the storefront does, keeping the browser cookie it sets.
     */
    private function startGoogleSignIn(string $uri): TestResponse
    {
        $response = $this->getJson($uri);
        $cookie = $response->getCookie(CustomerAuthController::GOOGLE_BROWSER_COOKIE, false);

        if ($cookie !== null) {
            // A browser sends its cookies with the storefront's own API calls.
            $this->withCredentials()->withUnencryptedCookie(CustomerAuthController::GOOGLE_BROWSER_COOKIE, (string) $cookie->getValue());
        }

        return $response;
    }

    private function configureGoogleOAuth(): void
    {
        config([
            'app.frontend_url' => 'https://uat.loopsintegrated.co/thyaga',
            'services.google.client_id' => 'test-google-client-id',
            'services.google.client_secret' => 'test-google-client-secret',
            'services.google.redirect' => 'https://uat.loopsintegrated.co/thyaga/api/auth/google/callback',
        ]);
    }

    public function test_google_url_returns_422_when_not_configured(): void
    {
        config([
            'services.google.client_id' => '',
            'services.google.client_secret' => '',
        ]);

        $this->getJson('/api/auth/google/url')
            ->assertStatus(422)
            ->assertJsonPath('success', false);
    }

    public function test_google_url_generates_consent_url_and_sanitizes_redirect(): void
    {
        $this->configureGoogleOAuth();

        $res = $this->startGoogleSignIn('/api/auth/google/url?redirect=/checkout')
            ->assertOk()
            ->assertJsonPath('success', true);

        $url = (string) $res->json('url');
        $parsed = parse_url($url);
        parse_str((string) ($parsed['query'] ?? ''), $query);

        $this->assertSame('accounts.google.com', $parsed['host'] ?? null);
        $this->assertSame('test-google-client-id', $query['client_id'] ?? null);
        $this->assertSame('https://uat.loopsintegrated.co/thyaga/api/auth/google/callback', $query['redirect_uri'] ?? null);
        $this->assertSame('code', $query['response_type'] ?? null);
        $this->assertNotEmpty($query['state'] ?? null);

        $cached = Cache::get('google_oauth_state:'.$query['state']);
        $this->assertSame('/checkout', $cached['redirect'] ?? null);

        $unsafe = $this->startGoogleSignIn('/api/auth/google/url?redirect=https://evil.example')
            ->assertOk();
        parse_str((string) parse_url((string) $unsafe->json('url'), PHP_URL_QUERY), $unsafeQuery);
        $unsafeCached = Cache::get('google_oauth_state:'.$unsafeQuery['state']);
        $this->assertSame('/account', $unsafeCached['redirect'] ?? null);
    }

    public function test_google_callback_rejects_invalid_state(): void
    {
        $this->configureGoogleOAuth();

        $response = $this->get('/api/auth/google/callback?code=auth-code&state=invalid-state');
        $response->assertRedirect();

        $location = (string) $response->headers->get('Location');
        $this->assertStringStartsWith('https://uat.loopsintegrated.co/thyaga/login/?', $location);
        parse_str((string) parse_url($location, PHP_URL_QUERY), $query);
        $this->assertArrayHasKey('google_error', $query);
    }

    public function test_google_callback_registers_new_customer_and_exchanges_code_once(): void
    {
        $this->configureGoogleOAuth();

        Http::fake([
            'https://oauth2.googleapis.com/token' => Http::response([
                'access_token' => 'google-access-token',
                'token_type' => 'Bearer',
            ], 200),
            'https://openidconnect.googleapis.com/v1/userinfo' => Http::response([
                'sub' => 'google-sub-12345',
                'email' => 'Dilmith.Customer@gmail.com',
                'email_verified' => true,
                'name' => 'Dilmith Perera',
            ], 200),
        ]);

        $urlRes = $this->startGoogleSignIn('/api/auth/google/url?redirect=/checkout')->assertOk();
        parse_str((string) parse_url((string) $urlRes->json('url'), PHP_URL_QUERY), $authQuery);
        $state = (string) $authQuery['state'];

        $callbackResponse = $this->get('/api/auth/google/callback?code=valid-auth-code&state='.urlencode($state));
        $callbackResponse->assertRedirect();

        $location = (string) $callbackResponse->headers->get('Location');
        parse_str((string) parse_url($location, PHP_URL_QUERY), $redirectQuery);
        $this->assertArrayHasKey('google_code', $redirectQuery);
        $this->assertSame('/checkout', $redirectQuery['redirect'] ?? null);

        $user = User::where('email', 'dilmith.customer@gmail.com')->first();
        $this->assertNotNull($user);
        $this->assertSame('google-sub-12345', $user->google_id);
        $this->assertSame('customer', $user->role);
        $this->assertSame('active', $user->status);
        $this->assertNotNull($user->email_verified_at);

        $exchangeResponse = $this->postJson('/api/auth/google/exchange', [
            'code' => $redirectQuery['google_code'],
        ])
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('redirect', '/checkout')
            ->assertJsonPath('user.email', 'dilmith.customer@gmail.com')
            // Google gives no mobile number or address, so the storefront asks for them.
            ->assertJsonPath('user.profile_complete', false)
            ->assertJsonPath('user.signed_in_with_google', true);

        $token = (string) $exchangeResponse->json('token');
        $this->assertNotEmpty($token);

        $this->withToken($token)
            ->getJson('/api/user/me')
            ->assertOk()
            ->assertJsonPath('user.email', 'dilmith.customer@gmail.com');

        $this->postJson('/api/auth/google/exchange', [
            'code' => $redirectQuery['google_code'],
        ])
            ->assertStatus(422)
            ->assertJsonPath('success', false);
    }

    public function test_google_callback_links_existing_customer(): void
    {
        $this->configureGoogleOAuth();

        $existingCustomer = User::create([
            'name' => 'Kavindi Silva',
            'email' => 'kavindi@example.com',
            'password' => Hash::make('existing-password'),
            'role' => 'customer',
            'status' => 'active',
        ]);

        Http::fake([
            'https://oauth2.googleapis.com/token' => Http::response([
                'access_token' => 'google-access-token',
            ], 200),
            'https://openidconnect.googleapis.com/v1/userinfo' => Http::response([
                'sub' => 'google-sub-existing',
                'email' => 'kavindi@example.com',
                'email_verified' => true,
                'name' => 'Kavindi Silva',
            ], 200),
        ]);

        $urlRes = $this->startGoogleSignIn('/api/auth/google/url')->assertOk();
        parse_str((string) parse_url((string) $urlRes->json('url'), PHP_URL_QUERY), $authQuery);

        $callback = $this->get('/api/auth/google/callback?code=code-1&state='.urlencode((string) $authQuery['state']));
        $callback->assertRedirect();
        parse_str((string) parse_url((string) $callback->headers->get('Location'), PHP_URL_QUERY), $query);
        $this->assertArrayHasKey('google_code', $query);

        $existingCustomer->refresh();
        $this->assertSame('google-sub-existing', $existingCustomer->google_id);
    }

    private function signInWithGoogleAs(string $email): void
    {
        Http::fake([
            'https://oauth2.googleapis.com/token' => Http::response(['access_token' => 'google-access-token'], 200),
            'https://openidconnect.googleapis.com/v1/userinfo' => Http::response([
                'sub' => 'google-sub-owner', 'email' => $email, 'email_verified' => true, 'name' => 'Kavindi Silva',
            ], 200),
        ]);

        $urlRes = $this->startGoogleSignIn('/api/auth/google/url')->assertOk();
        parse_str((string) parse_url((string) $urlRes->json('url'), PHP_URL_QUERY), $authQuery);

        $this->lastGoogleRedirect = (string) $this->get('/api/auth/google/callback?code=code-1&state='.urlencode((string) $authQuery['state']))
            ->assertRedirect()
            ->headers->get('Location');
    }

    public function test_google_sign_in_shuts_out_whoever_registered_the_email_before_its_owner_proved_it(): void
    {
        $this->configureGoogleOAuth();
        $squatter = User::create([
            'name' => 'Someone Else', 'email' => 'kavindi@example.com', 'password' => Hash::make('squatter-password'),
            'role' => 'customer', 'status' => 'active',
        ]);
        $squatter->createToken('customer-token');

        $this->signInWithGoogleAs('kavindi@example.com');

        $squatter->refresh();
        $this->assertSame('google-sub-owner', $squatter->google_id);
        $this->assertNotNull($squatter->email_verified_at);
        $this->assertFalse(Hash::check('squatter-password', $squatter->password));
        $this->assertSame(0, $squatter->tokens()->count());
        $this->postJson('/api/auth/login', ['email' => 'kavindi@example.com', 'password' => 'squatter-password'])->assertStatus(422);
    }

    public function test_google_sign_in_keeps_the_password_of_an_account_whose_email_was_already_proved(): void
    {
        $this->configureGoogleOAuth();
        $owner = User::create([
            'name' => 'Kavindi Silva', 'email' => 'kavindi@example.com', 'password' => Hash::make('owner-password'),
            'role' => 'customer', 'status' => 'active',
        ]);
        $owner->forceFill(['email_verified_at' => now()->subDay()])->save();
        $owner->createToken('customer-token');

        $this->signInWithGoogleAs('kavindi@example.com');

        $owner->refresh();
        $this->assertSame('google-sub-owner', $owner->google_id);
        $this->assertTrue(Hash::check('owner-password', $owner->password));
        $this->assertSame(1, $owner->tokens()->count());
    }

    public function test_google_callback_blocks_non_customer_and_inactive_users(): void
    {
        $this->configureGoogleOAuth();

        User::create([
            'name' => 'Portal Admin',
            'email' => 'admin@thyaga.lk',
            'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin',
            'status' => 'active',
        ]);

        User::create([
            'name' => 'Inactive Customer',
            'email' => 'inactive@example.com',
            'password' => Hash::make('inactive-pass-123'),
            'role' => 'customer',
            'status' => 'inactive',
        ]);

        Http::fake([
            'https://oauth2.googleapis.com/token' => Http::response([
                'access_token' => 'google-token',
            ], 200),
            'https://openidconnect.googleapis.com/v1/userinfo' => Http::sequence()
                ->push([
                    'sub' => 'google-sub-admin',
                    'email' => 'admin@thyaga.lk',
                    'email_verified' => true,
                    'name' => 'Portal Admin',
                ], 200)
                ->push([
                    'sub' => 'google-sub-inactive',
                    'email' => 'inactive@example.com',
                    'email_verified' => true,
                    'name' => 'Inactive Customer',
                ], 200),
        ]);

        $adminUrlRes = $this->startGoogleSignIn('/api/auth/google/url')->assertOk();
        parse_str((string) parse_url((string) $adminUrlRes->json('url'), PHP_URL_QUERY), $adminAuthQuery);

        $adminCallback = $this->get('/api/auth/google/callback?code=code-admin&state='.urlencode((string) $adminAuthQuery['state']));
        $adminCallback->assertRedirect();
        parse_str((string) parse_url((string) $adminCallback->headers->get('Location'), PHP_URL_QUERY), $adminRedirectQuery);
        $this->assertArrayHasKey('google_error', $adminRedirectQuery);
        $this->assertArrayNotHasKey('google_code', $adminRedirectQuery);

        $inactiveUrlRes = $this->startGoogleSignIn('/api/auth/google/url')->assertOk();
        parse_str((string) parse_url((string) $inactiveUrlRes->json('url'), PHP_URL_QUERY), $inactiveAuthQuery);

        $inactiveCallback = $this->get('/api/auth/google/callback?code=code-inactive&state='.urlencode((string) $inactiveAuthQuery['state']));
        $inactiveCallback->assertRedirect();
        parse_str((string) parse_url((string) $inactiveCallback->headers->get('Location'), PHP_URL_QUERY), $inactiveRedirectQuery);
        $this->assertArrayHasKey('google_error', $inactiveRedirectQuery);
        $this->assertArrayNotHasKey('google_code', $inactiveRedirectQuery);
    }

    public function test_google_sign_in_link_only_works_in_the_browser_that_started_it(): void
    {
        $this->configureGoogleOAuth();
        Http::fake([
            'https://oauth2.googleapis.com/token' => Http::response(['access_token' => 'google-access-token'], 200),
            'https://openidconnect.googleapis.com/v1/userinfo' => Http::response([
                'sub' => 'google-sub-attacker', 'email' => 'attacker@gmail.com', 'email_verified' => true, 'name' => 'Attacker',
            ], 200),
        ]);

        // Another browser asked for the link; this one has no matching cookie.
        $url = $this->getJson('/api/auth/google/url')->assertOk();
        parse_str((string) parse_url((string) $url->json('url'), PHP_URL_QUERY), $authQuery);

        $callback = $this->get('/api/auth/google/callback?code=code-1&state='.urlencode((string) $authQuery['state']));

        parse_str((string) parse_url((string) $callback->headers->get('Location'), PHP_URL_QUERY), $query);
        $this->assertArrayNotHasKey('google_code', $query);
        $this->assertArrayHasKey('google_error', $query);
        $this->assertDatabaseMissing('users', ['email' => 'attacker@gmail.com']);
        Http::assertNothingSent();
    }

    public function test_google_sign_in_code_cannot_be_redeemed_in_another_browser(): void
    {
        $this->configureGoogleOAuth();
        $this->signInWithGoogleAs('kavindi@gmail.com');
        $callbackLocation = $this->lastGoogleRedirect;
        parse_str((string) parse_url($callbackLocation, PHP_URL_QUERY), $query);

        $this->withUnencryptedCookie(CustomerAuthController::GOOGLE_BROWSER_COOKIE, 'someone-elses-browser')
            ->postJson('/api/auth/google/exchange', ['code' => $query['google_code']])
            ->assertStatus(422)
            ->assertJsonMissingPath('token');
    }
}
