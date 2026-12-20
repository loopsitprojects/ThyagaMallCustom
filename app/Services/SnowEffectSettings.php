<?php

namespace App\Services;

use App\Models\SiteSetting;

/**
 * The storefront's Christmas snowfall, switched on and off in Admin → Snow Effect
 * and stored as JSON in site_settings.
 */
class SnowEffectSettings
{
    public const KEY = 'snow_effect';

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
     * @param  array<string, mixed>  $changes
     * @return array{enabled: bool}
     */
    public function update(array $changes): array
    {
        $next = array_merge($this->get(), array_intersect_key($changes, $this->defaults()));

        SiteSetting::setValue(self::KEY, json_encode($next));

        return $this->get();
    }
}
