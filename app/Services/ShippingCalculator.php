<?php

namespace App\Services;

/**
 * Calculates order delivery charges:
 * - Store pickup is always free.
 * - Home delivery is free for orders of Rs. 2,999+ within Colombo 1–15 (postal codes 00100–01500).
 * - Standard flat delivery fee (Rs. 350) applies everywhere else.
 */
class ShippingCalculator
{
    public const FREE_THRESHOLD = 2999.0;

    public const STANDARD_FEE = 350.0;

    public static function calculate(float $subtotal, bool $isPickup, ?string $city, ?string $postalCode = null): float
    {
        if ($isPickup) {
            return 0.00;
        }

        if ($subtotal >= self::FREE_THRESHOLD && self::isColombo1To15($city, $postalCode)) {
            return 0.00;
        }

        return self::STANDARD_FEE;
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
