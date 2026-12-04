<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Category;
use App\Models\FlashSale;
use App\Models\FlashSaleItem;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class FlashSaleScheduleTest extends TestCase
{
    use RefreshDatabase;

    public function test_utc_times_from_the_admin_are_stored_in_sri_lanka_time(): void
    {
        $token = Admin::create([
            'name' => 'Admin', 'email' => 'admin@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;

        // 10:00 → 18:00 in Colombo, as the browser sends it (UTC ISO strings)
        $this->withToken($token)->postJson('/api/admin/flash-sales', [
            'title' => 'Avurudu Deals', 'start_time' => '2026-10-29T04:30:00.000Z', 'end_time' => '2026-10-29T12:30:00.000Z', 'is_active' => true,
        ])->assertCreated();

        $sale = FlashSale::firstOrFail();
        $this->assertSame('2026-10-29 10:00:00', $sale->getRawOriginal('start_time'));
        $this->assertSame('2026-10-29 18:00:00', $sale->getRawOriginal('end_time'));

        $this->travelTo(Carbon::parse('2026-10-29 09:59:00', 'Asia/Colombo'));
        $this->assertFalse($sale->fresh()->is_currently_active);

        $this->travelTo(Carbon::parse('2026-10-29 10:01:00', 'Asia/Colombo'));
        $this->assertTrue($sale->fresh()->is_currently_active);
    }

    public function test_admin_can_update_existing_flash_sale_item(): void
    {
        $token = Admin::create([
            'name' => 'Admin', 'email' => 'admin-edit@thyaga.lk', 'password' => Hash::make('admin-pass-123'),
            'role' => 'super_admin', 'status' => 'active',
        ])->createToken('admin-token', ['admin'])->plainTextToken;

        $category = Category::create([
            'name' => 'Snacks',
            'slug' => 'snacks',
            'is_active' => true,
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Cheetos Flaming Hot',
            'slug' => 'cheetos-flaming-hot',
            'sku' => '0011CH/06',
            'regular_price' => 2000,
            'stock_quantity' => 30,
            'is_active' => true,
        ]);

        $sale = FlashSale::create([
            'title' => 'Mega 24H Flash Deals',
            'start_time' => now()->subHour(),
            'end_time' => now()->addHours(23),
            'is_active' => true,
        ]);

        $item = FlashSaleItem::create([
            'flash_sale_id' => $sale->id,
            'product_id' => $product->id,
            'flash_price' => 1140,
            'quantity_limit' => 30,
            'quantity_sold' => 21,
            'sort_order' => 0,
        ]);

        $this->withToken($token)
            ->withHeaders(['X-HTTP-Method-Override' => 'PUT'])
            ->postJson("/api/admin/flash-sales/{$sale->id}/items/{$item->id}", [
                'flash_price' => 990,
                'quantity_limit' => 40,
                'quantity_sold' => 25,
            ])
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.quantity_limit', 40)
            ->assertJsonPath('data.quantity_sold', 25);

        $item->refresh();
        $this->assertEquals(990.0, (float) $item->flash_price);
        $this->assertSame(40, $item->quantity_limit);
        $this->assertSame(25, $item->quantity_sold);

        $this->withToken($token)
            ->withHeaders(['X-HTTP-Method-Override' => 'PUT'])
            ->postJson("/api/admin/flash-sales/{$sale->id}/items/{$item->id}", [
                'flash_price' => 990,
                'quantity_limit' => 10,
                'quantity_sold' => 25,
            ])
            ->assertStatus(422);
    }
}
