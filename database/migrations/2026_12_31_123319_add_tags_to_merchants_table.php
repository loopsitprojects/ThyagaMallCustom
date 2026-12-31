<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Merchants can carry several tags; each starts with its old single business type.
     */
    public function up(): void
    {
        Schema::table('merchants', function (Blueprint $table) {
            $table->json('tags')->nullable()->after('business_type');
        });

        DB::table('merchants')->whereNotNull('business_type')->where('business_type', '!=', '')->orderBy('id')
            ->each(function (object $merchant): void {
                DB::table('merchants')->where('id', $merchant->id)->update(['tags' => json_encode([$merchant->business_type])]);
            });
    }

    public function down(): void
    {
        Schema::table('merchants', function (Blueprint $table) {
            $table->dropColumn('tags');
        });
    }
};
