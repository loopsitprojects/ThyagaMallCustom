<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Reset Your Password — {{ config('app.name') }}</title>
</head>
<body style="margin:0;padding:0;background:#f4f2f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1f1f1f;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f2f7;padding:24px 12px;">
    <tr>
        <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;">
                <tr>
                    <td style="padding:28px 32px 12px;">
                        <img src="{{ file_exists($logoPath) ? $message->embed($logoPath) : $logoUrl }}" alt="{{ config('app.name') }}" width="120" style="display:block;width:120px;height:auto;border:0;">
                    </td>
                </tr>
                <tr>
                    <td style="padding:12px 32px 28px;">
                        <h1 style="margin:0 0 12px;font-size:22px;line-height:1.25;font-weight:800;color:#1f1f1f;">
                            Reset your password
                        </h1>
                        <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#4b5563;">
                            Hi {{ $user->name }}, we received a request to reset the password for your {{ config('app.name') }} account.
                        </p>
                        <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#4b5563;">
                            Click the button below to choose a new password. This link will expire in <strong>{{ $expiresMinutes }} minutes</strong>.
                        </p>

                        <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                            <tr>
                                <td style="border-radius:10px;background:#36135d;">
                                    <a href="{{ $resetUrl }}" style="display:inline-block;padding:13px 28px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                                        Reset Password
                                    </a>
                                </td>
                            </tr>
                        </table>

                        <p style="margin:0 0 8px;font-size:12px;color:#6b7280;">
                            If the button above doesn&apos;t work, copy and paste this link into your browser:
                        </p>
                        <p style="margin:0 0 20px;font-size:11px;word-break:break-all;color:#6d28d9;">
                            <a href="{{ $resetUrl }}" style="color:#6d28d9;">{{ $resetUrl }}</a>
                        </p>

                        <div style="border-top:1px solid #e5e7eb;padding-top:14px;font-size:12px;color:#6b7280;line-height:1.5;">
                            If you didn&apos;t request a password reset, you can safely ignore this email &mdash; your password will remain unchanged.
                        </div>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
</body>
</html>
