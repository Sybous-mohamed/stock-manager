<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('nom_categorie'); // مثلاً: Conserves, Crèmerie, Stylos
            
            // الربط مع جدول familles
            $table->foreignId('famille_id')
                    ->constrained('familles')
                  ->onDelete('cascade'); // يلا تمسحات العائلة كتمسح الأصناف ديالها تلقائياً
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};