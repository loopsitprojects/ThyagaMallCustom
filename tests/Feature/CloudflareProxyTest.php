<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CloudflareProxyTest extends TestCase
{
    use RefreshDatabase;

    public function test_request_through_cloudflare_records_the_visitors_own_address(): void
    {
        $this->withServerVariables(['REMOTE_ADDR' => '172.64.10.20'])
            ->withHeader('X-Forwarded-For', '112.134.5.6')
            ->postJson('/api/newsletter/subscribe', ['email' => 'visitor@example.com'])
            ->assertCreated();

        $this->assertDatabaseHas('newsletter_subscribers', [
            'email' => 'visitor@example.com',
            'ip_address' => '112.134.5.6',
        ]);
    }

    public function test_forwarded_address_from_outside_cloudflare_is_ignored(): void
    {
        $this->withServerVariables(['REMOTE_ADDR' => '8.8.8.8'])
            ->withHeader('X-Forwarded-For', '112.134.5.6')
            ->postJson('/api/newsletter/subscribe', ['email' => 'spoofer@example.com'])
            ->assertCreated();

        $this->assertDatabaseHas('newsletter_subscribers', [
            'email' => 'spoofer@example.com',
            'ip_address' => '8.8.8.8',
        ]);
    }
}
