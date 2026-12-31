<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Merchant extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'code',
        'business_type',
        'tags',
        'contact_person',
        'email',
        'phone',
        'city',
        'address',
        'logo_url',
        'banner_url',
        'website',
        'description',
        'status',
        'is_featured',
    ];

    /** No longer used: commission was removed from merchants and reports. */
    protected $hidden = [
        'commission_rate',
    ];

    protected $casts = [
        'tags' => 'array',
        'is_featured' => 'boolean',
    ];

    /**
     * SKUs start with the merchant's code: "#0002GM/77" belongs to merchant 0002GM.
     */
    public static function codeFromSku(?string $sku): ?string
    {
        $matched = preg_match('~^(\d{3,4}[A-Z]+|\d{3,4}(?=/))~', strtoupper(ltrim((string) $sku, '# ')), $parts);

        return $matched ? $parts[1] : null;
    }

    public static function idForSku(?string $sku): ?int
    {
        $code = self::codeFromSku($sku);

        return $code ? self::where('code', $code)->value('id') : null;
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }
}
