<?php

namespace App\Services;

use App\Models\Order;
use App\Models\SiteSetting;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Sequential order numbers (prefix + counter), set in Admin → Orders → Order numbers and stored
 * as JSON in site_settings. While switched off, orders get a long random number instead.
 */
class OrderNumberSettings
{
    public const KEY = 'order_number_sequence';

    private const DEFAULTS = ['enabled' => true, 'prefix' => 'THY-', 'digits' => 4, 'next_number' => 1];

    /**
     * @return array{enabled: bool, prefix: string, digits: int, next_number: int}
     */
    public function get(): array
    {
        return $this->decode(SiteSetting::getValue(self::KEY));
    }

    /**
     * Leave next_number out to keep counting from where the shop is now.
     *
     * @param  array<string, mixed>  $changes
     * @return array{enabled: bool, prefix: string, digits: int, next_number: int}
     */
    public function update(array $changes): array
    {
        return DB::transaction(function () use ($changes) {
            $stored = SiteSetting::where('key', self::KEY)->lockForUpdate()->value('value');
            $next = array_merge($this->decode($stored), array_intersect_key($changes, self::DEFAULTS));

            if ($next['enabled'] && Order::where('order_number', $this->format($next))->exists()) {
                throw ValidationException::withMessages([
                    'next_number' => ["Order {$this->format($next)} already exists. Choose a higher number or another prefix."],
                ]);
            }

            SiteSetting::setValue(self::KEY, json_encode($next));

            return $next;
        });
    }

    /**
     * Takes the next number, or null while the sequence is off. Call inside the order's transaction:
     * the counter stays locked until it commits, so numbers never repeat and a failed order leaves no gap.
     */
    public function allocate(): ?string
    {
        if (! $this->get()['enabled']) {
            return null;
        }

        $settings = $this->decode(SiteSetting::where('key', self::KEY)->lockForUpdate()->value('value'));

        while (Order::where('order_number', $this->format($settings))->exists()) {
            $settings['next_number']++;
        }

        $orderNumber = $this->format($settings);
        $settings['next_number']++;
        SiteSetting::setValue(self::KEY, json_encode($settings));

        return $orderNumber;
    }

    /**
     * @param  array{prefix: string, digits: int, next_number: int}  $settings
     */
    private function format(array $settings): string
    {
        return $settings['prefix'].str_pad((string) $settings['next_number'], $settings['digits'], '0', STR_PAD_LEFT);
    }

    /**
     * @return array{enabled: bool, prefix: string, digits: int, next_number: int}
     */
    private function decode(?string $stored): array
    {
        $settings = json_decode((string) $stored, true);

        return array_merge(self::DEFAULTS, is_array($settings) ? array_intersect_key($settings, self::DEFAULTS) : []);
    }
}
