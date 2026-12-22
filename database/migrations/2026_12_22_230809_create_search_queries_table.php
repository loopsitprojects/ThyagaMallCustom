<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * What shoppers type in the search bar, for Admin → Search Insights.
     */
    public function up(): void
    {
        Schema::create('search_queries', function (Blueprint $table) {
            $table->id();
            $table->string('term', 100)->index();
            $table->unsignedInteger('results_count');
            // A keyed hash of the visitor's IP and browser, only to count one search per visitor; it can't be turned back into an IP.
            $table->string('visitor_hash', 64)->nullable();
            $table->timestamp('created_at')->index();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('search_queries');
    }
};
