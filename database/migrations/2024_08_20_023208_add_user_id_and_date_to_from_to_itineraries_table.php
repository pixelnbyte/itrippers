<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('itineraries', function (Blueprint $table) {
            $table->dropColumn('date');
            $table->date('date_from');
            $table->date('date_to');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('itineraries', function (Blueprint $table) {
            $table->date('date');
            $table->dropColumn('date_from');
            $table->dropColumn('date_to');
            $table->dropForeign(['user_id']);
            $table->dropColumn('user_id');
        });
    }
};
