<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CustomerRegisterTest extends TestCase
{
    use RefreshDatabase;

    public function test_customer_can_register_with_first_name_last_name_and_mandatory_phone(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'first_name' => 'Kasun',
            'last_name' => 'Perera',
            'email' => 'Kasun.Perera@Example.com',
            'phone' => '077 123 4567',
            'password' => 'secret1234',
            'password_confirmation' => 'secret1234',
        ]);

        $response->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('user.name', 'Kasun Perera')
            ->assertJsonPath('user.email', 'kasun.perera@example.com')
            ->assertJsonPath('user.phone', '077 123 4567');

        $user = User::where('email', 'kasun.perera@example.com')->first();
        $this->assertNotNull($user);
        $this->assertSame('Kasun Perera', $user->name);
        $this->assertSame('077 123 4567', $user->phone);
        $this->assertSame('customer', $user->role);
    }

    public function test_customer_registration_requires_valid_phone_and_separated_names(): void
    {
        $this->postJson('/api/auth/register', [
            'first_name' => 'Kasun',
            'last_name' => 'Perera',
            'email' => 'no-phone@example.com',
            'password' => 'secret1234',
            'password_confirmation' => 'secret1234',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['phone']);

        $this->postJson('/api/auth/register', [
            'first_name' => 'Kasun',
            'last_name' => 'Perera',
            'email' => 'short-phone@example.com',
            'phone' => '123',
            'password' => 'secret1234',
            'password_confirmation' => 'secret1234',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['phone']);

        $this->postJson('/api/auth/register', [
            'first_name' => 'Kasun',
            'email' => 'no-last@example.com',
            'phone' => '0771234567',
            'password' => 'secret1234',
            'password_confirmation' => 'secret1234',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['last_name']);
    }
}
