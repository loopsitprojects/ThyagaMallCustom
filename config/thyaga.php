<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Thyāga Gift Voucher Integration Mode
    |--------------------------------------------------------------------------
    | Supported: "sandbox", "live"
    */
    'mode' => env('THYAGA_VOUCHER_MODE', 'live'),

    /*
    |--------------------------------------------------------------------------
    | Thyāga Partner API Key
    |--------------------------------------------------------------------------
    | Generated from the Thyāga Partner Portal.
    */
    'api_key' => env('THYAGA_VOUCHER_API_KEY', ''),

    /*
    |--------------------------------------------------------------------------
    | API Base URLs
    |--------------------------------------------------------------------------
    */
    'endpoints' => [
        'sandbox' => env('THYAGA_VOUCHER_SANDBOX_URL', ''),
        'live' => env('THYAGA_VOUCHER_LIVE_URL', ''),
    ],

    /*
    |--------------------------------------------------------------------------
    | Timeout in seconds for HTTP requests
    |--------------------------------------------------------------------------
    */
    'timeout' => (int) env('THYAGA_VOUCHER_TIMEOUT', 15),

    /*
    |--------------------------------------------------------------------------
    | Merchant Waybill / Dispatch Settings
    |--------------------------------------------------------------------------
    | Default values for merchant collection orders & waybills.
    */
    'waybill' => [
        'store_address' => env('WAYBILL_STORE_ADDRESS', 'No.2 Sulaiman Terrace, Colombo 5'),
        'dispatch_contact' => env('WAYBILL_DISPATCH_CONTACT', 'JOY- 0710982629'),
        'default_delivery_date' => env('WAYBILL_DELIVERY_DATE', 'Within 24 hours'),
        'default_delivery_address' => env('WAYBILL_DELIVERY_ADDRESS', 'THYAGA OFFICE'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Cash on Delivery
    |--------------------------------------------------------------------------
    |
    | Whether shoppers may pay cash on delivery for home delivery. When off,
    | home deliveries are paid by card unless a Thyāga voucher covers the
    | whole amount. Store pickup can always be paid at the store.
    |
    */

    'cash_on_delivery' => (bool) env('THYAGA_CASH_ON_DELIVERY', false),

    /*
    |--------------------------------------------------------------------------
    | Cash / Bank Transfer Payment Details
    |--------------------------------------------------------------------------
    */
    'bank_transfer' => [
        'bank_name' => env('BANK_TRANSFER_BANK_NAME', ''),
        'account_name' => env('BANK_TRANSFER_ACCOUNT_NAME', ''),
        'account_number' => env('BANK_TRANSFER_ACCOUNT_NUMBER', ''),
        'branch' => env('BANK_TRANSFER_BRANCH', ''),
        'whatsapp' => env('BANK_TRANSFER_WHATSAPP', '+94 70 685 0414'),
        'email' => env('BANK_TRANSFER_EMAIL', 'mall@thyaga.lk'),
    ],
];
