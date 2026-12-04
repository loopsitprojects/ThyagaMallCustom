@php
    $money = fn ($amount) => 'Rs. '.number_format((float) $amount, 2);
    $summary = $report['summary'];
    $merchants = $report['merchants'];
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Weekly Merchant Payment Report — {{ $report['report_monday'] }}</title>
</head>
<body style="margin:0;padding:0;background:#f4f2f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1f1f1f;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f2f7;padding:24px 12px;">
    <tr>
        <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px;background:#ffffff;border-radius:12px;overflow:hidden;">
                <tr>
                    <td style="padding:28px 32px 8px;">
                        <img src="{{ file_exists($logoPath) ? $message->embed($logoPath) : $logoUrl }}" alt="{{ config('app.name') }}" width="120" style="display:block;width:120px;height:auto;border:0;">
                    </td>
                </tr>
                <tr>
                    <td style="padding:12px 32px 24px;">
                        <div style="display:inline-block;background:#f3e8ff;color:#36135d;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;padding:4px 10px;border-radius:999px;margin-bottom:10px;">
                            Weekly Monday Settlement Report
                        </div>
                        <h1 style="margin:0 0 8px;font-size:22px;line-height:1.25;font-weight:800;color:#1f1f1f;">
                            Merchant Payment Report ({{ $report['report_monday_label'] }})
                        </h1>
                        <p style="margin:0 0 18px;font-size:13px;line-height:1.6;color:#4b5563;">
                            <strong>Order Cutoff Window:</strong> {{ $report['period_label'] }} (Sat 00:00 &ndash; Fri 23:59)<br>
                            Orders placed Saturday through Friday are included in the following Monday settlement report. A CSV spreadsheet is attached to this email.
                        </p>

                        <!-- Summary KPI Strip -->
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;border-collapse:separate;border-spacing:8px 0;">
                            <tr>
                                <td width="25%" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;">
                                    <div style="font-size:10px;text-transform:uppercase;color:#6b7280;font-weight:700;">Merchants</div>
                                    <div style="font-size:16px;font-weight:800;color:#111827;margin-top:2px;">{{ $summary['merchants_count'] }}</div>
                                </td>
                                <td width="25%" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;">
                                    <div style="font-size:10px;text-transform:uppercase;color:#6b7280;font-weight:700;">Orders / Units</div>
                                    <div style="font-size:16px;font-weight:800;color:#111827;margin-top:2px;">{{ $summary['total_orders'] }} / {{ $summary['total_units'] }}</div>
                                </td>
                                <td width="25%" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px;">
                                    <div style="font-size:10px;text-transform:uppercase;color:#6b7280;font-weight:700;">Gross Sales</div>
                                    <div style="font-size:15px;font-weight:800;color:#111827;margin-top:2px;">{{ $money($summary['gross_sales']) }}</div>
                                </td>
                                <td width="25%" style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px;padding:10px 12px;">
                                    <div style="font-size:10px;text-transform:uppercase;color:#047857;font-weight:700;">Net Payable</div>
                                    <div style="font-size:15px;font-weight:900;color:#065f46;margin-top:2px;">{{ $money($summary['net_payable']) }}</div>
                                </td>
                            </tr>
                        </table>

                        @if (count($merchants) === 0)
                            <div style="padding:18px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;text-align:center;font-size:13px;color:#6b7280;">
                                No eligible non-cancelled merchant orders were placed during {{ $report['period_label'] }}.
                            </div>
                        @else
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:12px;border-collapse:collapse;border:1px solid #e5e7eb;">
                                <thead>
                                    <tr style="background:#f9fafb;color:#374151;text-transform:uppercase;font-size:10px;">
                                        <th align="left" style="padding:10px;border-bottom:1px solid #e5e7eb;">Merchant</th>
                                        <th align="right" style="padding:10px;border-bottom:1px solid #e5e7eb;">Orders</th>
                                        <th align="right" style="padding:10px;border-bottom:1px solid #e5e7eb;">Gross Sales</th>
                                        <th align="right" style="padding:10px;border-bottom:1px solid #e5e7eb;">Commission</th>
                                        <th align="right" style="padding:10px;border-bottom:1px solid #e5e7eb;">Net Payable</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach ($merchants as $row)
                                        <tr>
                                            <td style="padding:10px;border-bottom:1px solid #f3f4f6;">
                                                <strong style="color:#111827;">{{ $row['merchant_name'] }}</strong><br>
                                                <span style="font-size:11px;color:#6b7280;">{{ $row['merchant_code'] }}@if (!empty($row['phone'])) &middot; {{ $row['phone'] }}@endif</span>
                                            </td>
                                            <td align="right" style="padding:10px;border-bottom:1px solid #f3f4f6;">{{ $row['orders_count'] }} ({{ $row['units_sold'] }} pcs)</td>
                                            <td align="right" style="padding:10px;border-bottom:1px solid #f3f4f6;">{{ $money($row['gross_sales']) }}</td>
                                            <td align="right" style="padding:10px;border-bottom:1px solid #f3f4f6;color:#b45309;">{{ $money($row['commission_amount']) }} ({{ $row['commission_rate'] }}%)</td>
                                            <td align="right" style="padding:10px;border-bottom:1px solid #f3f4f6;font-weight:800;color:#047857;">{{ $money($row['net_payable']) }}</td>
                                        </tr>
                                    @endforeach
                                </tbody>
                                <tfoot>
                                    <tr style="background:#f9fafb;font-weight:800;">
                                        <td style="padding:10px;">TOTAL</td>
                                        <td align="right" style="padding:10px;">{{ $summary['total_orders'] }}</td>
                                        <td align="right" style="padding:10px;">{{ $money($summary['gross_sales']) }}</td>
                                        <td align="right" style="padding:10px;color:#b45309;">{{ $money($summary['commission_amount']) }}</td>
                                        <td align="right" style="padding:10px;color:#065f46;">{{ $money($summary['net_payable']) }}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        @endif

                        <p style="margin:20px 0 0;font-size:12px;color:#6b7280;">
                            Manage notification recipients in <strong>Admin &rarr; Email Settings</strong> or view live payout breakdowns in
                            <a href="{{ $reportsUrl }}" style="color:#36135d;font-weight:700;text-decoration:none;">Admin Reports Center</a>.
                        </p>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
</body>
</html>
