<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class RecaptchaTest extends TestCase
{
    use RefreshDatabase;

    private const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';

    protected function setUp(): void
    {
        parent::setUp();

        config(['services.recaptcha.secret_key' => 'test-secret', 'services.recaptcha.min_score' => 0.3]);
        Http::preventStrayRequests();
    }

    /**
     * @param  array<string, mixed>  $result
     */
    private function googleAnswers(array $result): void
    {
        Http::fake([self::VERIFY_URL => Http::response($result)]);
    }

    private function subscribe(?string $token = 'browser-token'): TestResponse
    {
        $headers = $token === null ? [] : ['X-Recaptcha-Token' => $token];

        return $this->withHeaders($headers)->postJson('/api/newsletter/subscribe', ['email' => 'nimali@example.com']);
    }

    private function assertRefused(TestResponse $response): void
    {
        $response->assertUnprocessable()->assertJsonPath('error_code', 'RECAPTCHA_FAILED');
        $this->assertDatabaseCount('newsletter_subscribers', 0);
    }

    public function test_a_request_from_a_person_goes_through_and_google_gets_the_token(): void
    {
        $this->googleAnswers(['success' => true, 'score' => 0.9, 'action' => 'newsletter']);

        $this->subscribe()->assertSuccessful();

        $this->assertDatabaseHas('newsletter_subscribers', ['email' => 'nimali@example.com']);
        Http::assertSent(fn (Request $request): bool => $request->url() === self::VERIFY_URL
            && $request['secret'] === 'test-secret'
            && $request['response'] === 'browser-token');
    }

    public function test_a_request_without_a_token_is_refused_without_asking_google(): void
    {
        $this->assertRefused($this->subscribe(null));

        Http::assertNothingSent();
    }

    public function test_a_low_score_is_refused(): void
    {
        $this->googleAnswers(['success' => true, 'score' => 0.1, 'action' => 'newsletter']);

        $this->assertRefused($this->subscribe());
    }

    public function test_a_token_made_for_another_form_is_refused(): void
    {
        $this->googleAnswers(['success' => true, 'score' => 0.9, 'action' => 'login']);

        $this->assertRefused($this->subscribe());
    }

    public function test_a_token_google_rejects_is_refused(): void
    {
        $this->googleAnswers(['success' => false, 'error-codes' => ['timeout-or-duplicate']]);

        $this->assertRefused($this->subscribe());
    }

    public function test_requests_go_through_when_google_cannot_be_reached(): void
    {
        Http::fake([self::VERIFY_URL => fn () => throw new ConnectionException('Connection timed out')]);

        $this->subscribe()->assertSuccessful();
    }

    public function test_orders_and_sign_in_are_protected_too(): void
    {
        $this->postJson('/api/orders', [])->assertUnprocessable()->assertJsonPath('error_code', 'RECAPTCHA_FAILED');
        $this->postJson('/api/auth/login', ['email' => 'a@example.com', 'password' => 'x'])->assertJsonPath('error_code', 'RECAPTCHA_FAILED');
        $this->postJson('/api/admin/login', ['email' => 'a@example.com', 'password' => 'x'])->assertJsonPath('error_code', 'RECAPTCHA_FAILED');
        $this->getJson('/api/vouchers/thyaga/details/09297673ZW')->assertJsonPath('error_code', 'RECAPTCHA_FAILED');
    }

    public function test_nothing_is_checked_while_no_secret_key_is_set(): void
    {
        config(['services.recaptcha.secret_key' => '']);

        $this->subscribe(null)->assertSuccessful();

        Http::assertNothingSent();
    }
}
