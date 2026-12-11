<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Merchant;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Testing\TestResponse;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class MerchantLogoUploadTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @param  list<string>|null  $permissions
     */
    private function adminToken(?array $permissions = null): string
    {
        return Admin::create([
            'name' => 'Manager', 'email' => 'manager@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'manager', 'status' => 'active', 'permissions' => $permissions,
        ])->createToken('admin-token', ['admin'])->plainTextToken;
    }

    private function uploadLogo(string $token, UploadedFile $file): TestResponse
    {
        return $this->withToken($token)->post('/api/admin/merchants/logo', ['image' => $file], ['Accept' => 'application/json']);
    }

    public function test_uploaded_logo_is_saved_and_its_path_works_as_the_merchant_logo(): void
    {
        Storage::fake('public_uploads');
        $token = $this->adminToken();

        $logoUrl = $this->uploadLogo($token, UploadedFile::fake()->image('gift-max.png'))->assertOk()->json('data.image_url');

        $this->assertStringStartsWith('/uploads/merchants/', $logoUrl);
        Storage::disk('public_uploads')->assertExists(substr($logoUrl, strlen('/uploads/')));

        $merchantId = $this->withToken($token)->postJson('/api/admin/merchants', ['name' => 'Gift Max', 'logo_url' => $logoUrl])
            ->assertCreated()
            ->json('data.id');
        $this->assertSame($logoUrl, Merchant::find($merchantId)->logo_url);

        $this->withToken($token)->putJson("/api/admin/merchants/{$merchantId}", ['name' => 'Gift Max', 'logo_url' => 'https://cdn.example.com/gift-max.png'])->assertOk();
        $this->assertSame('https://cdn.example.com/gift-max.png', Merchant::find($merchantId)->logo_url);
    }

    public function test_logo_upload_rejects_files_that_are_not_photos(): void
    {
        Storage::fake('public_uploads');

        $this->uploadLogo($this->adminToken(), UploadedFile::fake()->create('logo.svg', 10, 'image/svg+xml'))
            ->assertUnprocessable()
            ->assertJsonValidationErrors('image');

        $this->assertEmpty(Storage::disk('public_uploads')->allFiles());
    }

    public function test_logo_upload_needs_the_merchants_page(): void
    {
        Storage::fake('public_uploads');

        $this->uploadLogo($this->adminToken(['orders']), UploadedFile::fake()->image('gift-max.png'))->assertForbidden();

        $this->assertEmpty(Storage::disk('public_uploads')->allFiles());
    }

    /**
     * @return array<string, array{string}>
     */
    public static function unusableLogos(): array
    {
        return [
            'file on a computer' => ['file:///C:/Users/Joy/Downloads/logo.png'],
            'protocol-relative url' => ['//evil.example.com/logo.png'],
            'javascript' => ['javascript:alert(1)'],
        ];
    }

    #[DataProvider('unusableLogos')]
    public function test_merchant_logo_must_be_a_web_address(string $logoUrl): void
    {
        $this->withToken($this->adminToken())->postJson('/api/admin/merchants', ['name' => 'Gift Max', 'logo_url' => $logoUrl])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('logo_url');
    }
}
