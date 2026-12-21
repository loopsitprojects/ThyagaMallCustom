<?php

namespace App\Services;

/**
 * Calculates order delivery charges (as published in the FAQ):
 * - Store pickup is always free.
 * - Colombo region (Colombo 1–15, postal codes 00100–01500): Rs. 400, free for orders of Rs. 2,999+.
 * - Outstation (everywhere else in Sri Lanka): Rs. 500.
 */
class ShippingCalculator
{
    public const FREE_THRESHOLD = 2999.0;

    public const COLOMBO_FEE = 400.0;

    public const OUTSTATION_FEE = 500.0;

    public static function calculate(float $subtotal, bool $isPickup, ?string $city, ?string $postalCode = null): float
    {
        if ($isPickup) {
            return 0.00;
        }

        if (! self::isColombo1To15($city, $postalCode)) {
            return self::OUTSTATION_FEE;
        }

        return $subtotal >= self::FREE_THRESHOLD ? 0.00 : self::COLOMBO_FEE;
    }

    public static function isColombo1To15(?string $city, ?string $postalCode = null): bool
    {
        $digits = preg_replace('/\D/', '', (string) $postalCode);
        if ($digits !== null && preg_match('/^0(?:0[1-9]|1[0-5])\d{2}$/', $digits) === 1) {
            return true;
        }

        $normalizedCity = trim((string) $city);
        if ($normalizedCity === '') {
            return false;
        }

        return preg_match('/\bcolombo[\s\-\/]*(?:0?[1-9]|1[0-5])\b/i', $normalizedCity) === 1;
    }
}
