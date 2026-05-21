<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void{
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->string('code_barre')->unique();
            $table->string('designation');
            $table->text('description')->nullable();
            $table->string('unite_mesure'); // e.g., Pièce, Kg
            $table->string('image_url')->nullable();
            $table->integer('seuil_alerte')->default(5);
            $table->enum('statut', ['actif', 'inactif'])->default('actif');
            $table->foreignId('categorie_id')->constrained('categories')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
