<?php

namespace App\Services;

use App\Models\SiteSetting;
use Illuminate\Database\QueryException;

/**
 * Whether shoppers may pay by card (WebXpay) at checkout, switched in Admin → Card Payments and stored as JSON in site_settings.
 * Card payments are off until an admin turns them on.
 */
class CardPaymentSettings
{
    public const KEY = 'card_payments';

    /**
     * @return array{enabled: bool}
     */
    public function defaults(): array
    {
        return [
            'enabled' => false,
        ];
    }

    /**
     * Saved settings merged over the defaults.
     *
     * @return array{enabled: bool}
     */
    public function get(): array
    {
        $stored = json_decode((string) SiteSetting::getValue(self::KEY), true);

        return array_merge($this->defaults(), is_array($stored) ? array_intersect_key($stored, $this->defaults()) : []);
    }

    /**
     * Whether card payments are offered. Card payments stay off if the setting can't be read.
     */
    public function isEnabled(): bool
    {
        try {
            return (bool) $this->get()['enabled'];
        } catch (QueryException $e) {
            report($e);

            return false;
        }
    }

    /**
     * @return array{enabled: bool}
     */
    public function update(bool $enabled): array
    {
        SiteSetting::setValue(self::KEY, json_encode(['enabled' => $enabled]));

        return $this->get();
    }
}
