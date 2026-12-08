<?php

namespace App\Services;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class WebxpayService
{
    protected string $mode;

    protected string $checkoutUrl;

    protected string $merchantId;

    protected string $secretKey;

    protected string $publicKey;

    protected string $currency;

    protected ?string $returnUrl;

    protected string $frontendUrl;

    public function __construct()
    {
        $this->mode = config('webxpay.mode', 'sandbox');
        $endpoints = config('webxpay.endpoints', []);
        $this->checkoutUrl = $this->mode === 'live'
            ? ($endpoints['live'] ?? 'https://webxpay.com/index.php?route=checkout/billing')
            : ($endpoints['sandbox'] ?? 'https://stagingxpay.info/index.php?route=checkout/billing');

        $this->merchantId = config('webxpay.merchant_id', '');
        $this->secretKey = config('webxpay.secret_key', '');
        $this->publicKey = config('webxpay.public_key', '');
        $this->currency = config('webxpay.currency', 'LKR');
        $this->frontendUrl = rtrim(config('webxpay.frontend_url', 'https://ai.loopsintegrated.co/ThyagaMall'), '/');
        $this->returnUrl = config('webxpay.return_url') ?: ($this->frontendUrl.'/api/payment/webxpay/callback');
    }

    /**
     * Get the gateway endpoint URL for redirect form submission
     */
    public function getCheckoutUrl(): string
    {
        return $this->checkoutUrl;
    }

    /**
     * The amount WebXpay is asked to charge for an order (the sandbox gateway allows at most LKR 100.00).
     */
    public function chargeableAmount(Order $order): string
    {
        $total = (float) $order->total;

        return number_format($this->mode === 'sandbox' ? min($total, 100.00) : $total, 2, '.', '');
    }

    public function isSandbox(): bool
    {
        return $this->mode === 'sandbox';
    }

    /**
     * Prepare payment form fields for WebXpay redirect
     *
     * @throws ValidationException When the amount cannot be encrypted for WebXpay.
     */
    public function preparePaymentPayload(Order $order): array
    {
        // Split customer name into first and last name
        $nameParts = preg_split('/\s+/', trim($order->customer_name));
        $firstName = mb_substr($nameParts[0] ?? 'Customer', 0, 30);
        $lastName = count($nameParts) > 1 ? mb_substr(implode(' ', array_slice($nameParts, 1)), 0, 30) : 'Customer';

        // Clean and validate contact number
        $cleanPhone = preg_replace('/[^\d+]/', '', $order->customer_phone);
        if (strlen($cleanPhone) < 9) {
            $cleanPhone = '0770000000';
        }

        $price = $this->chargeableAmount($order);

        // Custom fields pipe-separated (e.g. order_number|total|order_id)
        $customFieldsPlain = $order->order_number.'|'.$price.'|'.$order->id;
        $customFieldsEncoded = base64_encode($customFieldsPlain);

        // Core fields standard for WebXPay
        $fields = [
            'first_name' => $firstName,
            'last_name' => $lastName,
            'email' => $order->customer_email,
            'contact_number' => $cleanPhone,
            'address_line_one' => mb_substr($order->shipping_address, 0, 100),
            'address_line_two' => '',
            'city' => mb_substr($order->shipping_city ?: 'Colombo', 0, 50),
            'state' => 'Western',
            'postal_code' => $order->shipping_postal_code ?: '00500',
            'country' => 'Sri Lanka',
            'process_payment' => '1',
            'price' => $price,
            'amount' => $price,
            'order_id' => $order->order_number,
            'order_reference_number' => $order->order_number,
            'currency' => $this->currency,
            'custom_fields' => $customFieldsEncoded,
            'return_url' => $this->returnUrl,
            'cancel_url' => $this->frontendUrl.'/transaction-unsuccessful/?order='.urlencode($order->order_number).'&reason='.urlencode('Payment was cancelled by user'),
        ];

        if (! empty($this->merchantId)) {
            $fields['merchant_id'] = $this->merchantId;
            $fields['merchant_mid'] = $this->merchantId;
        }

        // Despite its name, WebXpay requires this key as a form field in the customer's browser.
        if (! empty($this->secretKey)) {
            $fields['secret_key'] = $this->secretKey;
        }

        $fields['payment'] = $this->encryptPayment("{$order->order_number}|{$price}");

        return [
            'gateway_url' => $this->checkoutUrl,
            'method' => 'POST',
            'params' => $fields,
            'order_number' => $order->order_number,
            'total' => $order->total,
        ];
    }

    /**
     * Encrypt "order_id|total_amount" for WebXpay. There is no plain-text fallback: the form passes
     * through the customer's browser, where an unencrypted amount could be edited.
     *
     * @throws ValidationException
     */
    protected function encryptPayment(string $payment): string
    {
        $key = empty($this->publicKey) ? false : @openssl_pkey_get_public($this->formatPublicKey($this->publicKey));
        $encrypted = '';

        if (! $key || ! @openssl_public_encrypt($payment, $encrypted, $key, OPENSSL_PKCS1_OAEP_PADDING)) {
            Log::error('WebXpay payment could not be encrypted. Check WEBXPAY_PUBLIC_KEY.');

            throw ValidationException::withMessages([
                'payment_method' => ['Card payments are temporarily unavailable. Please choose another payment method.'],
            ]);
        }

        return base64_encode($encrypted);
    }

    /**
     * Verify and parse incoming WebXpay callback response.
     *
     * A payment is only reported as successful when the `payment` payload carries a
     * valid RSA signature from WebXpay. Anything else (unsigned fields, a bad or
     * missing signature, no public key configured) is treated as failed — the
     * callback URL is public, so unsigned data can be forged by anyone.
     */
    public function verifyCallback(Request $request): array
    {
        Log::info('WebXpay Callback received', [
            'method' => $request->method(),
            'keys' => array_keys($request->all()),
            'ip' => $request->ip(),
        ]);

        $orderNumber = null;
        $signatureValid = false;
        $status = 'failed';
        $transactionId = null;
        $message = 'Payment could not be verified';

        $parsed = [];
        $paymentEncoded = (string) $request->input('payment', '');
        $signatureEncoded = (string) $request->input('signature', '');

        if ($paymentEncoded !== '') {
            $paymentData = (string) base64_decode($paymentEncoded, true);
            $signature = $signatureEncoded !== '' ? base64_decode($signatureEncoded, true) : false;
            $signatureValid = $signature !== false && $paymentData !== '' && $this->isValidSignature($paymentData, $signature);

            $parsed = $this->parsePaymentData($paymentData);
            $orderNumber = $parsed['order_number'] ?? null;
            $transactionId = $parsed['transaction_id'] ?? null;

            if (! $signatureValid) {
                Log::error('WebXpay callback rejected: invalid or missing signature', [
                    'mode' => $this->mode,
                    'order_number' => $orderNumber,
                    'decoded_status_code' => $parsed['status_code'] ?? null,
                    'has_payment' => $paymentData !== '',
                    'payment_len' => strlen($paymentData),
                    'has_signature' => $signature !== false && $signature !== '',
                    'signature_len' => is_string($signature) ? strlen($signature) : 0,
                    'has_public_key' => ! empty($this->publicKey),
                ]);
            } elseif ($parsed['status'] === 'success' || in_array((string) $parsed['status_code'], ['0', '00'], true)) {
                $status = 'success';
                $message = $parsed['message'] ?: 'Payment approved';
            } else {
                $message = $parsed['message'] ?: 'Payment rejected';
            }

            if (! $orderNumber && ($customFieldsEncoded = $request->input('custom_fields'))) {
                $customParts = explode('|', (string) base64_decode($customFieldsEncoded));
                $orderNumber = $customParts[0] ?? null;
            }
        } else {
            Log::error('WebXpay callback rejected: missing payment payload', [
                'method' => $request->method(),
                'keys' => array_keys($request->all()),
                'mode' => $this->mode,
                'has_public_key' => ! empty($this->publicKey),
            ]);
        }

        // Unsigned fields are only used to find the order for the "payment failed" redirect.
        if (! $orderNumber) {
            $orderNumber = $request->input('order_id')
                ?: $request->input('order_reference_number')
                ?: $request->input('merchant_ref');
            $message = $request->input('message') ? (string) $request->input('message') : 'Payment unsuccessful or cancelled';
        }

        return [
            'is_valid' => ($status === 'success'),
            // True when WebXpay signed a result we can read, so a "failed" status can be trusted too.
            'is_signed' => $signatureValid && ($parsed['status_code'] ?? null) !== null,
            'status' => $status,
            'order_number' => $orderNumber ? (string) $orderNumber : null,
            'transaction_id' => $transactionId,
            // Only set when WebXpay includes it in the signed data (its standard response does not).
            'amount' => $signatureValid ? ($parsed['amount'] ?? null) : null,
            'message' => mb_substr($message, 0, 200),
        ];
    }

    /**
     * Check WebXpay's RSA signature over the decoded payment string.
     */
    protected function isValidSignature(string $paymentData, string $signature): bool
    {
        if (empty($this->publicKey)) {
            Log::error('WebXpay callback cannot be verified: WEBXPAY_PUBLIC_KEY is not configured.');

            return false;
        }

        $key = @openssl_pkey_get_public($this->formatPublicKey($this->publicKey));
        if (! $key) {
            Log::error('WebXpay public key is invalid: '.openssl_error_string());

            return false;
        }

        // WebXpay signs by encrypting the payment string with its private key.
        // Handle single-block or multi-block RSA output when payment exceeds 117 bytes.
        $keyDetails = openssl_pkey_get_details($key);
        $keyBits = $keyDetails['bits'] ?? null;
        $blockSize = (int) (($keyBits ?: 1024) / 8);
        $decrypted = '';
        $decryptOk = false;

        if ($blockSize > 0 && strlen($signature) > $blockSize && strlen($signature) % $blockSize === 0) {
            $allBlocksOk = true;
            foreach (str_split($signature, $blockSize) as $chunk) {
                $chunkOut = '';
                if (! @openssl_public_decrypt($chunk, $chunkOut, $key, OPENSSL_PKCS1_PADDING)) {
                    $allBlocksOk = false;
                    break;
                }
                $decrypted .= $chunkOut;
            }
            $decryptOk = $allBlocksOk;
            if ($allBlocksOk && hash_equals($paymentData, $decrypted)) {
                return true;
            }
        } else {
            $decryptOk = @openssl_public_decrypt($signature, $decrypted, $key, OPENSSL_PKCS1_PADDING);
            if ($decryptOk && hash_equals($paymentData, $decrypted)) {
                return true;
            }
        }

        $opensslError = openssl_error_string() ?: null;

        if (@openssl_verify($paymentData, $signature, $key, OPENSSL_ALGO_SHA256) === 1) {
            return true;
        }

        if (@openssl_verify($paymentData, $signature, $key, OPENSSL_ALGO_SHA1) === 1) {
            return true;
        }

        $rawNoPad = '';
        $noPadOk = strlen($signature) === $blockSize
            && @openssl_public_decrypt($signature, $rawNoPad, $key, OPENSSL_NO_PADDING);

        if ($noPadOk && $keyBits) {
            foreach (['sha256', 'sha1'] as $algo) {
                if ($this->verifyRsaPss($paymentData, $rawNoPad, (int) $keyBits, $algo)
                    || $this->verifyRsaPss(base64_encode($paymentData), $rawNoPad, (int) $keyBits, $algo)) {
                    return true;
                }
            }
        }

        $body = preg_replace('/\s+|-----BEGIN PUBLIC KEY-----|-----END PUBLIC KEY-----/', '', $this->publicKey) ?? '';
        Log::error('WebXpay signature cryptographic check failed', [
            'key_bits' => $keyBits,
            'key_sha256_12' => substr(hash('sha256', $body), 0, 12),
            'decrypt_ok' => $decryptOk,
            'decrypted_len' => strlen($decrypted),
            'matches_trimmed' => $decryptOk && hash_equals(trim($paymentData), trim($decrypted)),
            'openssl_err' => $opensslError,
            'no_pad_ok' => $noPadOk,
            'no_pad_head_hex' => $noPadOk ? bin2hex(substr($rawNoPad, 0, 8)) : null,
            'no_pad_tail_hex' => $noPadOk ? bin2hex(substr($rawNoPad, -8)) : null,
            'no_pad_has_payment' => $noPadOk && str_contains($rawNoPad, $paymentData),
            'no_pad_has_b64' => $noPadOk && str_contains($rawNoPad, base64_encode($paymentData)),
        ]);

        return false;
    }

    /**
     * Verify an EMSA-PSS encoded message recovered via OPENSSL_NO_PADDING (RFC 8017).
     */
    protected function verifyRsaPss(string $message, string $em, int $modBits, string $algo): bool
    {
        $emBits = $modBits - 1;
        $emLen = (int) ceil($emBits / 8);
        $hLen = strlen(hash($algo, '', true));

        if (strlen($em) !== $emLen || $emLen < $hLen + 2 || ord($em[$emLen - 1]) !== 0xBC) {
            return false;
        }

        $topUnusedBits = (8 * $emLen) - $emBits;
        $topMask = 0xFF >> $topUnusedBits;
        if ((ord($em[0]) & (~$topMask & 0xFF)) !== 0) {
            return false;
        }

        $dbLen = $emLen - $hLen - 1;
        $maskedDb = substr($em, 0, $dbLen);
        $h = substr($em, $dbLen, $hLen);

        $dbMask = '';
        for ($counter = 0; strlen($dbMask) < $dbLen; $counter++) {
            $dbMask .= hash($algo, $h.pack('N', $counter), true);
        }

        $db = $maskedDb ^ substr($dbMask, 0, $dbLen);
        $db[0] = chr(ord($db[0]) & $topMask);

        $zeroCount = strspn($db, "\x00");
        if ($zeroCount >= $dbLen || ord($db[$zeroCount]) !== 0x01) {
            return false;
        }

        $salt = substr($db, $zeroCount + 1);
        $mHash = hash($algo, $message, true);
        $hDash = hash($algo, str_repeat("\x00", 8).$mHash.$salt, true);

        return hash_equals($h, $hDash);
    }

    /**
     * Helper to format RSA Public Key if stored without headers or with escaped newlines.
     */
    protected function formatPublicKey(string $key): string
    {
        $key = trim(str_replace(['\\n', "\r\n", "\r"], "\n", $key));
        $cleanBase64 = preg_replace('/\s+|-----BEGIN PUBLIC KEY-----|-----END PUBLIC KEY-----/', '', $key) ?? $key;

        return "-----BEGIN PUBLIC KEY-----\n".wordwrap($cleanBase64, 64, "\n", true)."\n-----END PUBLIC KEY-----";
    }

    /**
     * Parse payment response data (JSON or pipe-separated)
     */
    protected function parsePaymentData(string $data): array
    {
        // Try JSON decode first
        $json = json_decode($data, true);
        if (is_array($json)) {
            return [
                'order_number' => $json['order_id'] ?? $json['order_reference_number'] ?? $json['merchant_ref'] ?? null,
                'status' => strtolower($json['status'] ?? ''),
                'status_code' => $json['status_code'] ?? null,
                'transaction_id' => $json['transaction_id'] ?? $json['ref_id'] ?? null,
                'message' => $json['message'] ?? null,
                'amount' => $json['amount'] ?? $json['transaction_amount'] ?? null,
            ];
        }

        // WebXpay redirect guide v3.0, section 2.6:
        // order_id|order_reference_number|date_time_transaction|status_code|comment|payment_gateway_used
        $parts = array_map('trim', explode('|', $data));
        $statusCode = $parts[3] ?? null;

        return [
            'order_number' => $parts[0] ?: null,
            'transaction_id' => $parts[1] ?? null,
            'status_code' => $statusCode,
            'status' => in_array($statusCode, ['0', '00'], true) ? 'success' : 'failed',
            'message' => $parts[4] ?? null,
        ];
    }

    /**
     * Get frontend URL to redirect user after payment
     */
    public function getFrontendRedirectUrl(
        string $orderNumber,
        bool $isSuccess,
        ?string $errorMessage = null,
        ?string $transactionId = null
    ): string {
        $base = rtrim($this->frontendUrl, '/');
        if ($isSuccess) {
            $txSuffix = ($transactionId !== null && trim($transactionId) !== '')
                ? '&tx='.urlencode(trim($transactionId))
                : '';

            return "{$base}/transaction-successful/?order=".urlencode($orderNumber)."&payment=paid{$txSuffix}";
        }

        $errorMsg = urlencode($errorMessage ?: 'Payment could not be completed. Please try again.');

        return "{$base}/transaction-unsuccessful/?order=".urlencode($orderNumber)."&reason={$errorMsg}";
    }
}
