<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_number',
        'access_key',
        'user_id',
        'customer_name',
        'customer_email',
        'customer_phone',
        'shipping_address',
        'shipping_city',
        'shipping_postal_code',
        'delivery_method',
        'subtotal',
        'discount',
        'shipping_fee',
        'total',
        'voucher_code',
        'voucher_redemption_id',
        'voucher_owner_name',
        'payment_method',
        'payment_status',
        'order_status',
        'notes',
    ];

    /** Opens the order's public page, so only the customer may get it. */
    protected $hidden = [
        'access_key',
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'discount' => 'decimal:2',
        'shipping_fee' => 'decimal:2',
        'total' => 'decimal:2',
        'stock_released_at' => 'datetime',
    ];

    /**
     * Whether someone who knows the order number may see the order. Random numbers (no access key)
     * are proof enough; sequential ones also need the key, or the email or phone on the order.
     */
    public function canBeViewedWith(?User $viewer, ?string $key, ?string $contact): bool
    {
        if ($this->access_key === null || ($viewer !== null && $viewer->id === $this->user_id)) {
            return true;
        }

        if ($key !== null && hash_equals($this->access_key, $key)) {
            return true;
        }

        $contact = strtolower(trim((string) $contact));
        if (str_contains($contact, '@')) {
            return $contact === strtolower(trim($this->customer_email));
        }

        // The last 9 digits match whether it was typed as 077..., 77... or +9477...
        $phone = fn (string $value): string => substr((string) preg_replace('/\D/', '', $value), -9);

        return strlen($phone($contact)) === 9 && $phone($contact) === $phone($this->customer_phone);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function merchantDispatches(): HasMany
    {
        return $this->hasMany(OrderMerchantDispatch::class);
    }

    public function voucherHold(): HasOne
    {
        return $this->hasOne(ThyagaVoucherHold::class);
    }
}
