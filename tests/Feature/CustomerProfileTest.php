<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class CustomerProfileTest extends TestCase
{
    use RefreshDatabase;

    private function customer(array $attributes = []): User
    {
        return User::create($attributes + [
            'name' => 'Kavindi Silva', 'email' => 'kavindi@example.com', 'password' => Hash::make('password-123'),
            'role' => 'customer', 'status' => 'active',
        ]);
    }

    /**
     * @return array<string, string>
     */
    private function details(): array
    {
        return [
            'name' => 'Kavindi Perera',
            'phone' => '077 123 4567',
            'address' => '12 Galle Road',
            'city' => 'Colombo 03',
            'postal_code' => '00300',
        ];
    }

    public function test_customer_saves_their_details_and_the_profile_becomes_complete(): void
    {
        $customer = $this->customer();
        $token = $customer->createToken('customer-token', ['customer'])->plainTextToken;

        $this->withToken($token)->getJson('/api/user/me')->assertOk()->assertJsonPath('user.profile_complete', false);

        $this->withToken($token)
            ->putJson('/api/user/profile', $this->details() + ['email' => 'someone-else@example.com'])
            ->assertOk()
            ->assertJsonPath('user.profile_complete', true)
            ->assertJsonPath('user.address', '12 Galle Road')
            ->assertJsonPath('user.email', 'kavindi@example.com');

        $customer->refresh();
        $this->assertSame('Kavindi Perera', $customer->name);
        $this->assertSame('077 123 4567', $customer->phone);
        $this->assertSame('Colombo 03', $customer->city);
        $this->assertSame('00300', $customer->postal_code);
        $this->assertSame('kavindi@example.com', $customer->email);
    }

    public function test_an_empty_postal_code_is_saved_as_none(): void
    {
        $customer = $this->customer(['postal_code' => '00300']);
        $token = $customer->createToken('customer-token', ['customer'])->plainTextToken;

        $this->withToken($token)->putJson('/api/user/profile', ['postal_code' => ''] + $this->details())->assertOk();

        $this->assertNull($customer->fresh()->postal_code);
    }

    public function test_profile_returns_422_for_missing_or_invalid_details(): void
    {
        $token = $this->customer()->createToken('customer-token', ['customer'])->plainTextToken;

        $this->withToken($token)->putJson('/api/user/profile', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'phone', 'address', 'city']);

        $this->withToken($token)->putJson('/api/user/profile', ['phone' => 'call me maybe'] + $this->details())
            ->assertUnprocessable()
            ->assertJsonPath('errors.phone.0', 'Please enter a valid mobile number.');
    }

    public function test_only_a_signed_in_customer_can_change_their_profile(): void
    {
        $this->putJson('/api/user/profile', $this->details())->assertUnauthorized();
    }
}
