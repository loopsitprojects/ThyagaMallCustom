<?php

namespace Tests\Feature;

use App\Mail\CustomerPasswordResetMail;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class CustomerPasswordResetTest extends TestCase
{
    use RefreshDatabase;

    public function test_active_customer_receives_password_reset_email(): void
    {
        Mail::fake();

        $customer = User::create([
            'name' => 'Amaya Silva',
            'email' => 'amaya@example.com',
            'password' => Hash::make('old-password-123'),
            'role' => 'customer',
            'status' => 'active',
        ]);

        $this->postJson('/api/auth/forgot-password', [
            'email' => 'Amaya@Example.com',
        ])
            ->assertOk()
            ->assertJsonPath('success', true);

        Mail::assertSent(CustomerPasswordResetMail::class, function (CustomerPasswordResetMail $mail) use ($customer) {
            $html = $mail->render();

            return $mail->hasTo($customer->email)
                && str_contains($html, '/forgot-password/?token=')
                && str_contains($html, 'email=amaya%40example.com');
        });

        $record = DB::table('password_reset_tokens')->where('email', 'amaya@example.com')->first();
        $this->assertNotNull($record);
    }

    public function test_forgot_password_does_not_leak_nonexistent_or_non_customer_accounts(): void
    {
        Mail::fake();

        User::create([
            'name' => 'Inactive User',
            'email' => 'inactive@example.com',
            'password' => Hash::make('secret-123'),
            'role' => 'customer',
            'status' => 'inactive',
        ]);

        $this->postJson('/api/auth/forgot-password', ['email' => 'missing@example.com'])
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->postJson('/api/auth/forgot-password', ['email' => 'inactive@example.com'])
            ->assertOk()
            ->assertJsonPath('success', true);

        Mail::assertNothingSent();
    }

    public function test_customer_can_reset_password_with_valid_token_and_login(): void
    {
        Mail::fake();

        $customer = User::create([
            'name' => 'Kasun Perera',
            'email' => 'kasun@example.com',
            'password' => Hash::make('old-password-123'),
            'role' => 'customer',
            'status' => 'active',
        ]);

        $customer->createToken('customer-token', ['customer']);

        $this->postJson('/api/auth/forgot-password', ['email' => 'kasun@example.com'])
            ->assertOk();

        $capturedToken = '';
        Mail::assertSent(CustomerPasswordResetMail::class, function (CustomerPasswordResetMail $mail) use (&$capturedToken) {
            $capturedToken = $mail->token;

            return true;
        });

        $this->postJson('/api/auth/reset-password', [
            'email' => 'kasun@example.com',
            'token' => $capturedToken,
            'password' => 'new-secure-password',
            'password_confirmation' => 'new-secure-password',
        ])
            ->assertOk()
            ->assertJsonPath('success', true);

        // Old personal access tokens were revoked and reset token row deleted
        $this->assertSame(0, $customer->fresh()->tokens()->count());
        $this->assertNull(DB::table('password_reset_tokens')->where('email', 'kasun@example.com')->first());
        // Using the emailed link proves the customer owns the address.
        $this->assertNotNull($customer->fresh()->email_verified_at);

        // Old password fails, new password succeeds, and reused token fails
        $this->postJson('/api/auth/login', [
            'email' => 'kasun@example.com',
            'password' => 'old-password-123',
        ])->assertStatus(422);

        $this->postJson('/api/auth/login', [
            'email' => 'kasun@example.com',
            'password' => 'new-secure-password',
        ])
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->postJson('/api/auth/reset-password', [
            'email' => 'kasun@example.com',
            'token' => $capturedToken,
            'password' => 'another-password-123',
            'password_confirmation' => 'another-password-123',
        ])->assertStatus(422);
    }

    public function test_expired_or_invalid_reset_token_is_rejected(): void
    {
        User::create([
            'name' => 'Nimali Silva',
            'email' => 'nimali@example.com',
            'password' => Hash::make('old-password-123'),
            'role' => 'customer',
            'status' => 'active',
        ]);

        DB::table('password_reset_tokens')->insert([
            'email' => 'nimali@example.com',
            'token' => Hash::make('expired-token-value'),
            'created_at' => now()->subMinutes(65),
        ]);

        // Wrong token
        $this->postJson('/api/auth/reset-password', [
            'email' => 'nimali@example.com',
            'token' => 'wrong-token-value',
            'password' => 'new-password-123',
            'password_confirmation' => 'new-password-123',
        ])->assertStatus(422);

        // Expired token (>60 minutes old)
        $this->postJson('/api/auth/reset-password', [
            'email' => 'nimali@example.com',
            'token' => 'expired-token-value',
            'password' => 'new-password-123',
            'password_confirmation' => 'new-password-123',
        ])->assertStatus(422);
    }
}
