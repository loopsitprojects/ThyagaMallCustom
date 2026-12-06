@php
    $money = fn ($amount) => 'Rs.'.number_format((float) $amount, 2);
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Merchant Order #{{ $order->order_number }}</title>
</head>
<body style="margin:0;padding:0;background:#f4f2f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1f1f1f;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f2f7;padding:24px 12px;">
    <tr>
        <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
                <tr>
                    <td style="padding:28px 32px 12px;">
                        <img src="{{ file_exists($logoPath) ? $message->embed($logoPath) : $logoUrl }}" alt="{{ config('app.name') }}" width="120" style="display:block;width:120px;height:auto;border:0;">
                    </td>
                </tr>
                <tr>
                    <td style="padding:8px 32px 28px;">
                        <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#6d28d9;">
                            Merchant Collection / Purchase Order
                        </p>
                        <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;font-weight:800;color:#1f1f1f;">
                            Order #{{ $order->order_number }} &mdash; {{ $merchantGroup['merchant_name'] }}
                        </h1>
                        <p style="margin:0 0 20px;font-size:13px;line-height:1.6;color:#4b5563;">
                            Hello{{ ! empty($merchantGroup['contact_person']) ? ' '.$merchantGroup['contact_person'] : '' }}, please prepare the following item(s) for collection/dispatch for Thyaga Mall.
                        </p>

                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f9f8fc;border:1px solid #e7e5ea;border-radius:10px;margin-bottom:20px;font-size:12px;line-height:1.6;">
                            <tr>
                                <td style="padding:12px 14px;width:50%;vertical-align:top;">
                                    <strong>Order No:</strong> {{ $order->order_number }}<br>
                                    <strong>Merchant:</strong> {{ $merchantGroup['merchant_name'] }}<br>
                                    <strong>Merchant Code:</strong> {{ $merchantGroup['merchant_code'] }}
                                </td>
                                <td style="padding:12px 14px;width:50%;vertical-align:top;">
                                    <strong>Date:</strong> {{ $order->created_at?->format('d/m/Y') }}<br>
                                    <strong>Collection Window:</strong> {{ $deliveryWindow }}<br>
                                    <strong>Deliver To:</strong> {{ $deliveryDestination }}
                                </td>
                            </tr>
                        </table>

                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:13px;border-collapse:collapse;border:1px solid #e7e5ea;">
                            <thead>
                                <tr style="background:#f9f8fc;border-bottom:1px solid #e7e5ea;">
                                    <th align="left" style="padding:10px 12px;font-weight:700;">Product &amp; SKU</th>
                                    <th align="center" style="padding:10px 8px;font-weight:700;">Qty</th>
                                    <th align="right" style="padding:10px 10px;font-weight:700;white-space:nowrap;">Unit Cost</th>
                                    <th align="right" style="padding:10px 12px;font-weight:700;white-space:nowrap;">Cost Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach ($merchantGroup['items'] as $item)
                                    <tr>
                                        <td style="padding:10px 12px;border-top:1px solid #e7e5ea;">
                                            <strong>{{ $item['product_name'] }}</strong>
                                            @if ($item['sku'] !== '')
                                                <br><span style="font-size:11px;color:#6b7280;">SKU: #{{ ltrim($item['sku'], '#') }}</span>
                                            @endif
                                        </td>
                                        <td align="center" style="padding:10px 8px;border-top:1px solid #e7e5ea;white-space:nowrap;">&times;{{ $item['quantity'] }}</td>
                                        <td align="right" style="padding:10px 10px;border-top:1px solid #e7e5ea;white-space:nowrap;">
                                            {{ $item['unit_cost'] !== null ? $money($item['unit_cost']) : '—' }}
                                        </td>
                                        <td align="right" style="padding:10px 12px;border-top:1px solid #e7e5ea;font-weight:700;white-space:nowrap;">
                                            {{ $item['line_cost_total'] !== null ? $money($item['line_cost_total']) : '—' }}
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                            <tfoot>
                                <tr style="background:#f4f2f7;border-top:2px solid #d8d4e0;">
                                    <td colspan="3" align="right" style="padding:12px;font-weight:800;color:#36135d;">
                                        Total Cost Payable ({{ $merchantGroup['item_count'] }} {{ $merchantGroup['item_count'] === 1 ? 'unit' : 'units' }}):
                                    </td>
                                    <td align="right" style="padding:12px;font-weight:900;font-size:15px;color:#36135d;white-space:nowrap;">
                                        {{ $money($merchantGroup['cost_subtotal']) }}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>

                        <p style="margin:20px 0 0;font-size:12px;color:#6b7280;line-height:1.6;">
                            <strong>Dispatch Contact:</strong> {{ $dispatchContact }} &bull; {{ $storeAddress }}
                        </p>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
</body>
</html>
