<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Services\SnowEffectSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Admin → Christmas Effects: switch the storefront's falling snow, the Santa hat on the logo and Santa's sleigh on or off.
 */
class AdminSnowEffectController extends Controller
{
    public function __construct(private SnowEffectSettings $settings) {}

    public function show(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $this->settings->get(),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'enabled' => 'required_without_all:logo_hat,santa_sleigh|boolean',
            'logo_hat' => 'required_without_all:enabled,santa_sleigh|boolean',
            'santa_sleigh' => 'required_without_all:enabled,logo_hat|boolean',
        ]);

        $snow = $this->settings->update(array_map(fn ($value) => (bool) $value, $validated));

        ActivityLog::record(
            'UPDATE_SNOW_EFFECT',
            sprintf(
                'Christmas effects: snow %s, logo hat %s, Santa\'s sleigh %s',
                $snow['enabled'] ? 'on' : 'off',
                $snow['logo_hat'] ? 'on' : 'off',
                $snow['santa_sleigh'] ? 'on' : 'off',
            ),
            'SiteSetting',
            null,
            $request->user(),
            $request,
        );

        return response()->json([
            'success' => true,
            'message' => sprintf(
                'Saved: snow is %s, the logo hat is %s and Santa\'s sleigh is %s',
                $snow['enabled'] ? 'on' : 'off',
                $snow['logo_hat'] ? 'on' : 'off',
                $snow['santa_sleigh'] ? 'on' : 'off',
            ),
            'data' => $snow,
        ]);
    }
}
