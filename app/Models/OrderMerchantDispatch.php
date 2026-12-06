<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderMerchantDispatch extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'merchant_id',
        'merchant_name',
        'recipient_email',
        'sent_by_admin_id',
        'sent_at',
        'items_count',
        'cost_total',
    ];

    protected $casts = [
        'sent_at' => 'datetime',
        'items_count' => 'integer',
        'cost_total' => 'decimal:2',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function merchant(): BelongsTo
    {
        return $this->belongsTo(Merchant::class);
    }

    public function sentByAdmin(): BelongsTo
    {
        return $this->belongsTo(Admin::class, 'sent_by_admin_id');
    }
}
