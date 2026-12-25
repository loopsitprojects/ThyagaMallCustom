<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Merchant Waybill - Order #{{ $order['order_number'] ?? '' }}</title>
    {{-- The PDF copy of admin/waybill.blade.php. Tables instead of flex/grid, which the PDF renderer cannot lay out. --}}
    <style>
        @page { size: A4 portrait; margin: 14mm 12mm; }
        body { margin: 0; font-family: "DejaVu Sans Mono", monospace; color: #000000; font-size: 11px; }
        .sheet { page-break-after: always; }
        .sheet.last { page-break-after: auto; }
        .header { text-align: center; margin-bottom: 6px; }
        .logo-img { height: 48px; margin-bottom: 8px; }
        .form-title { font-family: "DejaVu Serif", serif; font-size: 17px; letter-spacing: 6px; font-weight: bold; margin: 4px 0 10px; }
        .divider { border-bottom: 2px solid #000000; margin-bottom: 14px; }
        .meta { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-weight: bold; text-transform: uppercase; }
        .meta td { padding: 2px 0; vertical-align: top; }
        .meta .label { width: 22%; }
        .meta .value { width: 28%; font-weight: normal; }
        .box { border: 2px solid #000000; margin-bottom: 18px; }
        .items { width: 100%; border-collapse: collapse; }
        .items th { padding: 7px 8px; text-transform: uppercase; border-bottom: 1px solid #000000; }
        .items td { padding: 6px 8px; border-bottom: 1px solid #d1d5db; }
        .items .c-item { text-align: left; width: 54%; border-right: 1px solid #000000; }
        .items td.c-item { font-weight: bold; }
        .items .c-qty { text-align: center; width: 12%; border-right: 1px solid #000000; }
        .items .c-price { text-align: right; width: 17%; border-right: 1px solid #000000; }
        .items .c-total { text-align: right; width: 17%; }
        .items td.c-total { font-weight: bold; }
        .items tr.blank td { height: 14px; }
        .sku { font-size: 9px; color: #555555; font-weight: normal; }
        .bottom { width: 100%; border-collapse: collapse; border-top: 1px solid #000000; font-weight: bold; }
        .bottom td { vertical-align: top; }
        .signatures { width: 50%; border-right: 1px solid #000000; padding: 12px 10px; }
        .signatures div { padding: 8px 0; }
        .rule { display: inline-block; width: 70%; border-bottom: 1px solid #000000; }
        .totals { width: 50%; padding: 8px 12px; }
        .totals table { width: 100%; border-collapse: collapse; text-transform: uppercase; }
        .totals td { padding: 3px 0; }
        .totals .amount { text-align: right; }
        .totals .grand td { border-top: 1px solid #000000; padding-top: 6px; font-size: 12px; }
        .footer { width: 100%; border-collapse: collapse; font-weight: bold; text-transform: uppercase; }
        .footer td { padding-top: 6px; }
    </style>
</head>
<body>
    @foreach ($waybills as $wb)
        <div class="sheet {{ $loop->last ? 'last' : '' }}">
            <div class="header">
                <img src="{{ $logoUrl }}" alt="Thyaga Mall" class="logo-img">
                <div class="form-title">ORDER FORM</div>
            </div>

            <div class="divider"></div>

            <table class="meta">
                <tr>
                    <td class="label">Order No:</td><td class="value">{{ $wb['order_no'] }}</td>
                    <td class="label">Date:</td><td class="value">{{ $wb['date'] }}</td>
                </tr>
                <tr>
                    <td class="label">Merchant:</td><td class="value">{{ $wb['merchant']['name'] }}</td>
                    <td class="label">Delivery Date:</td><td class="value">{{ $wb['delivery_date'] }}</td>
                </tr>
                <tr>
                    <td class="label">Merchant Code:</td><td class="value">{{ $wb['merchant']['code'] }}</td>
                    <td class="label">Delivery Address:</td><td class="value">{{ $wb['delivery_address'] }}</td>
                </tr>
            </table>

            <div class="box">
                <table class="items">
                    <thead>
                        <tr>
                            <th class="c-item">Item</th>
                            <th class="c-qty">Qty</th>
                            <th class="c-price">Price</th>
                            <th class="c-total">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach ($wb['items'] as $item)
                            <tr>
                                <td class="c-item">
                                    {{ $item['product_name'] }}
                                    @if (! empty($item['sku']))
                                        <span class="sku">({{ $item['sku'] }})</span>
                                    @endif
                                </td>
                                <td class="c-qty">{{ $item['quantity'] }}</td>
                                <td class="c-price">{{ number_format((float) $item['unit_price'], 2, '.', '') }}</td>
                                <td class="c-total">{{ number_format((float) $item['total_price'], 2, '.', '') }}</td>
                            </tr>
                        @endforeach

                        @for ($i = 0; $i < max(2, 10 - count($wb['items'])); $i++)
                            <tr class="blank">
                                <td class="c-item">&nbsp;</td>
                                <td class="c-qty">&nbsp;</td>
                                <td class="c-price">&nbsp;</td>
                                <td class="c-total">&nbsp;</td>
                            </tr>
                        @endfor
                    </tbody>
                </table>

                <table class="bottom">
                    <tr>
                        <td class="signatures">
                            <div>{{ $wb['pickup_label'] }} <span class="rule">&nbsp;</span></div>
                            <div>{{ $wb['delivery_label'] }} <span class="rule">&nbsp;</span></div>
                        </td>
                        <td class="totals">
                            <table>
                                <tr><td>Subtotal</td><td class="amount">{{ number_format((float) $wb['subtotal'], 2) }}</td></tr>
                                <tr>
                                    <td>Delivery Charges</td>
                                    <td class="amount">{{ (float) $wb['delivery_charges'] > 0 ? number_format((float) $wb['delivery_charges'], 2) : '-' }}</td>
                                </tr>
                                <tr class="grand"><td>Grand Total</td><td class="amount">{{ number_format((float) $wb['grand_total'], 2) }}</td></tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </div>

            <table class="footer">
                <tr>
                    <td>{{ $wb['store_address'] }}</td>
                    <td style="text-align: right;">{{ $wb['dispatch_contact'] }}</td>
                </tr>
            </table>
        </div>
    @endforeach
</body>
</html>
