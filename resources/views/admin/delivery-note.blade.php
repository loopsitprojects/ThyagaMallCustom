<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Delivery Note - {{ $deliveryNote['delivery_note_number'] ?? '' }}</title>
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
            padding: 24px 12px;
        }
        .actions-bar {
            max-width: 820px;
            margin: 0 auto 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #ffffff;
            padding: 12px 20px;
            border-radius: 12px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 16px;
            font-size: 13px;
            font-weight: 700;
            border-radius: 8px;
            cursor: pointer;
            text-decoration: none;
            border: none;
            transition: all 0.2s;
        }
        .btn-primary {
            background-color: #36135d;
            color: #ffffff;
        }
        .btn-primary:hover {
            background-color: #4a1d7c;
        }
        .btn-secondary {
            background-color: #e5e7eb;
            color: #374151;
        }
        .btn-secondary:hover {
            background-color: #d1d5db;
        }

        .delivery-note-sheet {
            max-width: 820px;
            margin: 0 auto 30px;
            background: #ffffff;
            padding: 36px 44px;
            border-radius: 4px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            color: #000000;
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            margin-bottom: 12px;
        }
        .header-brand {
            display: flex;
            align-items: center;
            gap: 14px;
        }
        .logo-img {
            max-height: 48px;
            width: auto;
            display: block;
        }
        .doc-title-block {
            text-align: right;
        }
        .doc-title {
            font-family: Georgia, "Times New Roman", serif;
            font-size: 20px;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            font-weight: 700;
            color: #111111;
        }
        .doc-number {
            font-family: monospace, -apple-system, sans-serif;
            font-size: 12px;
            font-weight: 700;
            margin-top: 4px;
        }
        .divider {
            border-bottom: 2px solid #000000;
            margin-bottom: 16px;
        }

        .meta-strip {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
            border: 1.5px solid #000000;
            padding: 10px 12px;
            margin-bottom: 16px;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 11px;
        }
        .meta-item-label {
            font-size: 9px;
            text-transform: uppercase;
            color: #4b5563;
            font-weight: 700;
            display: block;
            margin-bottom: 2px;
        }
        .meta-item-value {
            font-weight: 700;
            text-transform: uppercase;
            color: #000000;
        }

        .info-grid {
            display: grid;
            grid-template-columns: 1.15fr 1fr;
            gap: 16px;
            margin-bottom: 18px;
        }
        .info-box {
            border: 1.5px solid #000000;
            padding: 12px 14px;
            font-size: 12px;
            line-height: 1.55;
        }
        .info-box-title {
            font-family: monospace, -apple-system, sans-serif;
            font-size: 10.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            border-bottom: 1px solid #000000;
            padding-bottom: 5px;
            margin-bottom: 8px;
        }
        .info-row {
            margin-bottom: 3px;
        }
        .info-label {
            font-weight: 700;
        }

        .collect-banner {
            margin-top: 8px;
            padding: 6px 10px;
            border: 1.5px solid #000000;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 11.5px;
            font-weight: 700;
            text-transform: uppercase;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #f9fafb;
        }

        .table-wrap {
            border: 2px solid #000000;
            margin-bottom: 18px;
        }
        .items-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 11.5px;
            font-family: monospace, -apple-system, sans-serif;
        }
        .items-table th {
            padding: 8px 10px;
            font-weight: 700;
            text-transform: uppercase;
            border-bottom: 1.5px solid #000000;
            background: #ffffff;
        }
        .col-no {
            width: 7%;
            text-align: center;
            border-right: 1px solid #000000;
        }
        .col-item {
            width: 49%;
            text-align: left;
            border-right: 1px solid #000000;
        }
        .col-qty {
            width: 10%;
            text-align: center;
            border-right: 1px solid #000000;
        }
        .col-price {
            width: 17%;
            text-align: right;
            border-right: 1px solid #000000;
        }
        .col-total {
            width: 17%;
            text-align: right;
        }
        .items-table td {
            padding: 7px 10px;
            border-bottom: 1px solid #d1d5db;
            vertical-align: middle;
        }
        .cell-no {
            text-align: center;
            border-right: 1px solid #000000;
        }
        .cell-item {
            border-right: 1px solid #000000;
            font-weight: 600;
        }
        .cell-qty {
            text-align: center;
            border-right: 1px solid #000000;
            font-weight: 700;
        }
        .cell-price {
            text-align: right;
            border-right: 1px solid #000000;
        }
        .cell-total {
            text-align: right;
            font-weight: 700;
        }

        .summary-section {
            display: grid;
            grid-template-columns: 1.15fr 1fr;
            border-top: 1.5px solid #000000;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 11.5px;
        }
        .notes-col {
            padding: 12px 14px;
            border-right: 1px solid #000000;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 8px;
        }
        .totals-col {
            padding: 10px 14px;
        }
        .totals-row {
            display: flex;
            justify-content: space-between;
            padding: 3px 0;
            font-weight: 700;
        }
        .totals-row.grand {
            border-top: 1.5px solid #000000;
            margin-top: 5px;
            padding-top: 6px;
            font-size: 13px;
            font-weight: 900;
        }
        .totals-row.collect {
            margin-top: 4px;
            padding-top: 5px;
            border-top: 1px dashed #000000;
            font-size: 12px;
            font-weight: 900;
        }

        .signatures-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
            margin-top: 22px;
            margin-bottom: 18px;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 10.5px;
        }
        .sig-box {
            border: 1px solid #000000;
            padding: 10px 12px;
            min-height: 92px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .sig-title {
            font-weight: 700;
            text-transform: uppercase;
            margin-bottom: 18px;
        }
        .sig-line {
            border-top: 1px solid #000000;
            padding-top: 4px;
            font-size: 9.5px;
            color: #374151;
        }

        .footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-family: monospace, -apple-system, sans-serif;
            font-size: 10.5px;
            font-weight: 700;
            text-transform: uppercase;
            border-top: 1px solid #d1d5db;
            padding-top: 10px;
        }

        @media print {
            body {
                background: #ffffff !important;
                padding: 0 !important;
            }
            .actions-bar {
                display: none !important;
            }
            .delivery-note-sheet {
                box-shadow: none !important;
                padding: 16px 20px !important;
                margin: 0 !important;
                max-width: 100% !important;
            }
            @page {
                size: A4 portrait;
                margin: 10mm;
            }
        }
    </style>
</head>
<body>

    <div class="actions-bar">
        <div>
            <strong>{{ $deliveryNote['delivery_note_number'] }}</strong> &bull;
            <span>Order #{{ $deliveryNote['order_number'] }}</span>
        </div>
        <div style="display: flex; gap: 8px;">
            <button onclick="window.print()" class="btn btn-primary">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                Print / Save PDF
            </button>
            <a href="javascript:window.close()" class="btn btn-secondary">Close</a>
        </div>
    </div>

    <div class="delivery-note-sheet">
        <div class="header">
            <div class="header-brand">
                <img src="{{ $logoUrl }}" alt="Thyaga Mall" class="logo-img">
            </div>
            <div class="doc-title-block">
                <div class="doc-title">D E L I V E R Y &nbsp; N O T E</div>
                <div class="doc-number">{{ $deliveryNote['delivery_note_number'] }}</div>
            </div>
        </div>

        <div class="divider"></div>

        <div class="meta-strip">
            <div>
                <span class="meta-item-label">Order Number</span>
                <span class="meta-item-value">{{ $deliveryNote['order_number'] }}</span>
            </div>
            <div>
                <span class="meta-item-label">Order Date</span>
                <span class="meta-item-value">{{ $deliveryNote['order_date'] }}</span>
            </div>
            <div>
                <span class="meta-item-label">Dispatch Date</span>
                <span class="meta-item-value">{{ $deliveryNote['dispatch_date'] }}</span>
            </div>
            <div>
                <span class="meta-item-label">Total Items</span>
                <span class="meta-item-value">{{ $deliveryNote['total_quantity'] }} PCS</span>
            </div>
        </div>

        <div class="info-grid">
            <div class="info-box">
                <div class="info-box-title">Deliver To (Recipient)</div>
                <div class="info-row"><span class="info-label">Name:</span> {{ $deliveryNote['recipient']['name'] }}</div>
                <div class="info-row"><span class="info-label">Phone:</span> {{ $deliveryNote['recipient']['phone'] }}</div>
                @if (!empty($deliveryNote['recipient']['email']))
                    <div class="info-row"><span class="info-label">Email:</span> {{ $deliveryNote['recipient']['email'] }}</div>
                @endif
                <div class="info-row"><span class="info-label">Address:</span> {{ $deliveryNote['recipient']['address'] }}</div>
                <div class="info-row">
                    <span class="info-label">City:</span> {{ $deliveryNote['recipient']['city'] }}
                    @if (!empty($deliveryNote['recipient']['postal_code']))
                        ({{ $deliveryNote['recipient']['postal_code'] }})
                    @endif
                </div>
            </div>

            <div class="info-box">
                <div class="info-box-title">Dispatch &amp; Payment Info</div>
                <div class="info-row"><span class="info-label">Dispatched By:</span> {{ $deliveryNote['sender']['name'] }}</div>
                <div class="info-row"><span class="info-label">Contact:</span> {{ $deliveryNote['sender']['dispatch_contact'] }}</div>
                <div class="info-row">
                    <span class="info-label">Payment:</span>
                    {{ strtoupper((string) $deliveryNote['totals']['payment_method']) }}
                    ({{ strtoupper((string) $deliveryNote['totals']['payment_status']) }})
                </div>
                @if (!empty($deliveryNote['courier_name']))
                    <div class="info-row"><span class="info-label">Courier / Rider:</span> {{ $deliveryNote['courier_name'] }}</div>
                @endif
                @if (!empty($deliveryNote['tracking_number']))
                    <div class="info-row"><span class="info-label">Tracking #:</span> {{ $deliveryNote['tracking_number'] }}</div>
                @endif

                <div class="collect-banner">
                    @if ($deliveryNote['totals']['is_paid'])
                        <span>PAYMENT STATUS</span>
                        <span>PAID IN FULL</span>
                    @else
                        <span>COLLECT ON DELIVERY</span>
                        <span>RS. {{ number_format((float) $deliveryNote['totals']['amount_to_collect'], 2) }}</span>
                    @endif
                </div>
            </div>
        </div>

        <div class="table-wrap">
            <table class="items-table">
                <thead>
                    <tr>
                        <th class="col-no">#</th>
                        <th class="col-item">ITEM DESCRIPTION</th>
                        <th class="col-qty">QTY</th>
                        <th class="col-price">UNIT PRICE (RS.)</th>
                        <th class="col-total">AMOUNT (RS.)</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($deliveryNote['items'] as $idx => $item)
                        <tr>
                            <td class="cell-no">{{ $idx + 1 }}</td>
                            <td class="cell-item">
                                {{ $item['product_name'] }}
                                @if (!empty($item['sku']))
                                    <span style="font-size: 10px; color: #555555;">(SKU: {{ $item['sku'] }})</span>
                                @endif
                            </td>
                            <td class="cell-qty">{{ $item['quantity'] }}</td>
                            <td class="cell-price">{{ number_format((float) $item['unit_price'], 2) }}</td>
                            <td class="cell-total">{{ number_format((float) $item['total_price'], 2) }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

            <div class="summary-section">
                <div class="notes-col">
                    <div>
                        <div style="font-weight: 700; text-transform: uppercase; margin-bottom: 4px;">Delivery Notes / Instructions</div>
                        <div style="color: #374151; white-space: pre-line;">
                            {{ !empty($deliveryNote['recipient']['notes']) ? $deliveryNote['recipient']['notes'] : 'Please verify package count and condition upon delivery.' }}
                        </div>
                    </div>
                    <div style="font-size: 10px; color: #4b5563;">
                        Please contact {{ $deliveryNote['sender']['dispatch_contact'] }} for any delivery inquiries.
                    </div>
                </div>

                <div class="totals-col">
                    <div class="totals-row">
                        <span>SUBTOTAL</span>
                        <span>Rs. {{ number_format((float) $deliveryNote['totals']['subtotal'], 2) }}</span>
                    </div>
                    @if ((float) $deliveryNote['totals']['discount'] > 0)
                        <div class="totals-row">
                            <span>DISCOUNT{{ !empty($deliveryNote['totals']['voucher_code']) ? ' (' . $deliveryNote['totals']['voucher_code'] . ')' : '' }}</span>
                            <span>- Rs. {{ number_format((float) $deliveryNote['totals']['discount'], 2) }}</span>
                        </div>
                    @endif
                    <div class="totals-row">
                        <span>DELIVERY CHARGE</span>
                        <span>{{ (float) $deliveryNote['totals']['shipping_fee'] > 0 ? 'Rs. ' . number_format((float) $deliveryNote['totals']['shipping_fee'], 2) : 'FREE' }}</span>
                    </div>
                    <div class="totals-row grand">
                        <span>ORDER TOTAL</span>
                        <span>Rs. {{ number_format((float) $deliveryNote['totals']['total'], 2) }}</span>
                    </div>
                    <div class="totals-row collect">
                        <span>AMOUNT TO COLLECT</span>
                        <span>{{ $deliveryNote['totals']['is_paid'] ? 'Rs. 0.00 (PAID)' : 'Rs. ' . number_format((float) $deliveryNote['totals']['amount_to_collect'], 2) }}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="signatures-grid">
            <div class="sig-box">
                <div class="sig-title">Dispatched By (Thyaga Mall)</div>
                <div class="sig-line">Signature &amp; Date</div>
            </div>
            <div class="sig-box">
                <div class="sig-title">Courier / Delivery Rider</div>
                <div class="sig-line">Name, Signature &amp; Date</div>
            </div>
            <div class="sig-box">
                <div class="sig-title">Received in Good Condition By</div>
                <div class="sig-line">Customer Name, Signature &amp; Date</div>
            </div>
        </div>

        <div class="footer">
            <div>{{ $deliveryNote['sender']['address'] }}</div>
            <div>{{ $deliveryNote['sender']['dispatch_contact'] }}</div>
        </div>
    </div>

</body>
</html>
