<?php

namespace App\Services;

use App\Models\SiteSetting;

/**
 * Whether back-in-stock emails go out on their own. Off until an admin turns it on in
 * Admin → Restock Alerts; until then they are sent from there by hand.
 */
class RestockAlertSettings
{
    public const KEY = 'restock_alerts_auto_send';

    public function autoSend(): bool
    {
        return SiteSetting::getValue(self::KEY) === '1';
    }

    public function setAutoSend(bool $enabled): void
    {
        SiteSetting::setValue(self::KEY, $enabled ? '1' : '0');
    }
}
