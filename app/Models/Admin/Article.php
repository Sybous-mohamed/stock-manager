<?php
namespace App\Models\Admin;

use Illuminate\Database\Eloquent\Model;
use App\Models\Admin\LigneCommande;
use App\Models\Admin\Magasins;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Article extends Model
{
    protected $fillable = [
        'code_barre', 'designation', 'description', 
        'unite_mesure', 'image_url', 'seuil_alerte', 'statut','categorie_id'
    ];

    // المادة الواحدة تقدر تكون ف شحال من سطر ديال الطلبيات
    public function lignesCommande(): HasMany
    {
        return $this->hasMany(LigneCommande::class);
    }

    public function magasins() {
        return $this->belongsToMany(Magasins::class, 'article_magasin');
    }
}