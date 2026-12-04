<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Parcel Delivery Note - {{ $deliveryNote['order_number'] ?? '' }}</title>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            background-color: #f3f4f6;
            color: #111827;
            padding: 20px 12px;
        }
        .actions-bar {
            max-width: 520px;
            margin: 0 auto 18px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            background: #ffffff;
            padding: 12px 18px;
            border-radius: 12px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 14px;
            font-size: 12px;
            font-weight: 700;
            border-radius: 8px;
            cursor: pointer;
            text-decoration: none;
            border: none;
        }
        .btn-primary {
            background-color: #36135d;
            color: #ffffff;
        }
        .btn-secondary {
            background-color: #e5e7eb;
            color: #374151;
        }

        .cut-frame {
            width: 105mm;
            max-width: 100%;
            margin: 0 auto;
            padding: 4mm;
            background: #ffffff;
            border: 1.5px dashed #9ca3af;
            border-radius: 4px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
        }
        .cut-hint {
            text-align: center;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            color: #6b7280;
            margin-bottom: 3mm;
        }

        .sticker {
            width: 100%;
            border: 2px solid #000000;
            background: #ffffff;
            color: #000000;
        }

        .sticker-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 10px;
            border-bottom: 2px solid #000000;
            gap: 8px;
        }
        .logo-img {
            max-height: 28px;
            width: auto;
            display: block;
        }
        .header-badge-wrap {
            text-align: right;
        }
        .header-badge {
            display: inline-block;
            background: #000000;
            color: #ffffff;
            font-size: 9.5px;
            font-weight: 800;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            padding: 3px 7px;
        }
        .header-date {
            font-family: monospace, -apple-system, sans-serif;
            font-size: 9.5px;
            font-weight: 700;
            margin-top: 3px;
        }

        .order-banner {
            padding: 8px 10px;
            border-bottom: 2px solid #000000;
            background: #f9fafb;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
        }
        .order-label {
            font-size: 9px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: #374151;
        }
        .order-number {
            font-family: monospace, -apple-system, sans-serif;
            font-size: 16px;
            font-weight: 900;
            letter-spacing: 0.02em;
            color: #000000;
        }
        .dn-ref {
            text-align: right;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 9.5px;
            font-weight: 700;
            color: #111827;
        }

        .courier-strip {
            display: flex;
            justify-content: space-between;
            gap: 8px;
            padding: 5px 10px;
            border-bottom: 1.5px solid #000000;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 10px;
            font-weight: 700;
            text-transform: uppercase;
        }

        .to-block {
            padding: 10px 10px 11px;
            border-bottom: 2px solid #000000;
        }
        .section-tag {
            display: inline-block;
            font-size: 9.5px;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            border-bottom: 1.5px solid #000000;
            padding-bottom: 1px;
            margin-bottom: 6px;
        }
        .recipient-name {
            font-size: 15px;
            font-weight: 900;
            line-height: 1.2;
            margin-bottom: 4px;
            color: #000000;
        }
        .recipient-address {
            font-size: 12px;
            font-weight: 600;
            line-height: 1.4;
            color: #111827;
        }
        .recipient-city {
            font-size: 12.5px;
            font-weight: 800;
            text-transform: uppercase;
            margin-top: 2px;
        }
        .recipient-phone-box {
            margin-top: 7px;
            display: inline-block;
            border: 1.5px solid #000000;
            padding: 3px 8px;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 13px;
            font-weight: 900;
            letter-spacing: 0.04em;
            background: #f9fafb;
        }
        .recipient-notes {
            margin-top: 6px;
            padding-top: 5px;
            border-top: 1px dashed #9ca3af;
            font-size: 10.5px;
            line-height: 1.35;
        }

        .cod-strip {
            padding: 7px 10px;
            border-bottom: 2px solid #000000;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 12px;
            font-weight: 900;
            text-transform: uppercase;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .cod-strip.collect {
            background: #000000;
            color: #ffffff;
        }
        .cod-strip.prepaid {
            background: #f3f4f6;
            color: #000000;
        }

        .contents-block {
            padding: 7px 10px;
            border-bottom: 2px solid #000000;
            font-size: 10.5px;
        }
        .contents-head {
            display: flex;
            justify-content: space-between;
            font-size: 9px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #374151;
            margin-bottom: 4px;
        }
        .contents-list {
            list-style: none;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 10px;
            line-height: 1.4;
        }
        .contents-list li {
            display: flex;
            justify-content: space-between;
            gap: 8px;
        }

        .from-block {
            padding: 8px 10px;
            border-bottom: 1.5px solid #000000;
            font-size: 10.5px;
            line-height: 1.4;
            background: #f9fafb;
        }
        .from-name {
            font-weight: 800;
            text-transform: uppercase;
        }

        .sticker-footer {
            padding: 6px 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 9px;
            font-weight: 700;
        }

        @media print {
            body {
                background: #ffffff !important;
                padding: 0 !important;
            }
            .actions-bar {
                display: none !important;
            }
            @if (($labelSize ?? 'a4') === '4x6')
            .cut-frame {
                width: 100% !important;
                padding: 0 !important;
                border: none !important;
                box-shadow: none !important;
            }
            .cut-hint {
                display: none !important;
            }
            @page {
                size: 100mm 150mm;
                margin: 2.5mm;
            }
            @else
            .cut-frame {
                margin: 8mm auto 0 !important;
                box-shadow: none !important;
            }
            @page {
                size: A4 portrait;
                margin: 10mm;
            }
            @endif
        }
    </style>
</head>
<body>

    <div class="actions-bar">
        <div>
            <strong style="font-size: 13px;">{{ $deliveryNote['delivery_note_number'] }}</strong>
            <div style="font-size: 11px; color: #6b7280;">
                Parcel Sticker &bull; {{ ($labelSize ?? 'a4') === '4x6' ? '4x6 Thermal Label' : 'A4 Cut & Stick' }}
            </div>
        </div>
        <div style="display: flex; gap: 8px;">
            <button onclick="window.print()" class="btn btn-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                Print Sticker
            </button>
            <a href="javascript:window.close()" class="btn btn-secondary">Close</a>
        </div>
    </div>

    <div class="cut-frame">
        <div class="cut-hint">Parcel Delivery Sticker &bull; Cut &amp; Affix to Package</div>

        <div class="sticker">
            <div class="sticker-header">
                <img src="{{ $logoUrl }}" alt="Thyaga Mall" class="logo-img">
                <div class="header-badge-wrap">
                    <div class="header-badge">DELIVERY NOTE</div>
                    <div class="header-date">DATE: {{ $deliveryNote['dispatch_date'] }}</div>
                </div>
            </div>

            <div class="order-banner">
                <div>
                    <div class="order-label">Order Number</div>
                    <div class="order-number">{{ $deliveryNote['order_number'] }}</div>
                </div>
                <div class="dn-ref">
                    <div>{{ $deliveryNote['delivery_note_number'] }}</div>
                    <div>{{ $deliveryNote['total_quantity'] }} {{ $deliveryNote['total_quantity'] === 1 ? 'ITEM' : 'ITEMS' }}</div>
                </div>
            </div>

            @if (!empty($deliveryNote['courier_name']) || !empty($deliveryNote['tracking_number']))
                <div class="courier-strip">
                    <span>{{ !empty($deliveryNote['courier_name']) ? 'COURIER: ' . $deliveryNote['courier_name'] : 'DISPATCH PARCEL' }}</span>
                    @if (!empty($deliveryNote['tracking_number']))
                        <span>TRK: {{ $deliveryNote['tracking_number'] }}</span>
                    @endif
                </div>
            @endif

            <div class="to-block">
                <div class="section-tag">Deliver To (Customer Shipping Details)</div>
                <div class="recipient-name">{{ $deliveryNote['recipient']['name'] }}</div>
                <div class="recipient-address">{{ $deliveryNote['recipient']['address'] }}</div>
                <div class="recipient-city">
                    {{ $deliveryNote['recipient']['city'] }}@if (!empty($deliveryNote['recipient']['postal_code'])) - {{ $deliveryNote['recipient']['postal_code'] }}@endif
                </div>
                <div class="recipient-phone-box">
                    TEL: {{ $deliveryNote['recipient']['phone'] }}
                </div>
                @if (!empty($deliveryNote['recipient']['notes']))
                    <div class="recipient-notes">
                        <strong>Note:</strong> {{ $deliveryNote['recipient']['notes'] }}
                    </div>
                @endif
            </div>

            <div class="cod-strip {{ $deliveryNote['totals']['is_paid'] ? 'prepaid' : 'collect' }}">
                @if ($deliveryNote['totals']['is_paid'])
                    <span>PREPAID ORDER</span>
                    <span>DO NOT COLLECT CASH</span>
                @else
                    <span>COD &bull; COLLECT CASH</span>
                    <span>RS. {{ number_format((float) $deliveryNote['totals']['amount_to_collect'], 2) }}</span>
                @endif
            </div>

            <div class="contents-block">
                <div class="contents-head">
                    <span>Parcel Contents</span>
                    <span>Total: Rs. {{ number_format((float) $deliveryNote['totals']['total'], 2) }}</span>
                </div>
                <ul class="contents-list">
                    @foreach ($deliveryNote['items'] as $item)
                        <li>
                            <span>{{ $item['quantity'] }}x {{ $item['product_name'] }}@if (!empty($item['sku'])) [{{ $item['sku'] }}]@endif</span>
                        </li>
                    @endforeach
                </ul>
            </div>

            <div class="from-block">
                <div class="section-tag">From (Store Return Address)</div>
                <div class="from-name">{{ $deliveryNote['sender']['name'] }}</div>
                <div>{{ $deliveryNote['sender']['address'] }}</div>
                <div><strong>Contact:</strong> {{ $deliveryNote['sender']['phone'] ?? $deliveryNote['sender']['dispatch_contact'] }}</div>
            </div>

            <div class="sticker-footer">
                <span>HANDLE WITH CARE</span>
                <span>RCV SIGN: __________________</span>
            </div>
        </div>
    </div>

</body>
</html>
