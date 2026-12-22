<?php

namespace App\Services;

use App\Models\SiteSetting;
use Illuminate\Database\QueryException;

/**
 * Store maintenance mode, switched on and off in Admin → Maintenance Mode and stored as JSON in site_settings.
 * While it is on, shoppers see the maintenance page and the storefront API refuses requests; the admin portal keeps working.
 */
class MaintenanceModeSettings
{
    public const KEY = 'maintenance_mode';

    /**
     * @return array{enabled: bool, message: string|null}
     */
    public function defaults(): array
    {
        return [
            'enabled' => false,
            'message' => null,
        ];
    }

    /**
     * Saved settings merged over the defaults.
     *
     * @return array{enabled: bool, message: string|null}
     */
    public function get(): array
    {
        $stored = json_decode((string) SiteSetting::getValue(self::KEY), true);

        return array_merge($this->defaults(), is_array($stored) ? array_intersect_key($stored, $this->defaults()) : []);
    }

    /**
     * Whether the store is closed for maintenance. The store stays open if the setting can't be read.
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
     * @param  array<string, mixed>  $changes
     * @return array{enabled: bool, message: string|null}
     */
    public function update(array $changes): array
    {
        $next = array_merge($this->get(), array_intersect_key($changes, $this->defaults()));

        SiteSetting::setValue(self::KEY, json_encode($next));

        return $this->get();
    }
}
