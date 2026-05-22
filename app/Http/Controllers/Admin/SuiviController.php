<?php

namespace App\Http\Controllers\Admin;

use App\Models\Admin\Stock;
use App\Models\Admin\Magasins;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class SuiviController extends Controller
{
    public function getSuiviData()
    {
        $alertes = Stock::with(['article', 'magasin'])
            ->join('articles', 'stocks.article_id', '=', 'articles.id')
            ->whereColumn('stocks.quantite_disponible', '<=', 'articles.seuil_alerte')
            ->select('stocks.*')
            ->get();
        $magasins = Magasins::with(['stocks.article'])->get();

        return response()->json([
            'alertes' => $alertes,
            'magasins' => $magasins
        ]);
    }
}