<?php

use App\Services\OrderNumberSettings;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Enable simple sequential order numbers (THY-0001, THY-0002...) by default
     * when no custom Admin sequence has already been configured.
     */
    public function up(): void
    {
        $row = DB::table('site_settings')->where('key', OrderNumberSettings::KEY)->first();
        $defaultPayload = json_encode([
            'enabled' => true,
            'prefix' => 'THY-',
            'digits' => 4,
            'next_number' => 1,
        ]);

        if (! $row) {
            DB::table('site_settings')->insert([
                'key' => OrderNumberSettings::KEY,
                'value' => $defaultPayload,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            return;
        }

        $decoded = json_decode((string) $row->value, true);
        if (
            is_array($decoded)
            && ($decoded['enabled'] ?? false) === false
            && ($decoded['prefix'] ?? '') === ''
            && (int) ($decoded['digits'] ?? 1) === 1
            && (int) ($decoded['next_number'] ?? 1) === 1
        ) {
            DB::table('site_settings')
                ->where('key', OrderNumberSettings::KEY)
                ->update([
                    'value' => $defaultPayload,
                    'updated_at' => now(),
                ]);
        }
    }

    /**
     * Reverse the migration.
     */
    public function down(): void
    {
        // Leave site_settings intact so live order numbering is not disrupted on rollback.
    }
};
