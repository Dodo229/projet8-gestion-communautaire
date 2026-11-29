<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class StatsController extends Controller
{
    // GET /api/admin/stats
    public function index(): JsonResponse
    {
        // Nombre de profils par statut
        $parStatut = DB::table('profils')
            ->select('statut', DB::raw('COUNT(*) as total'))
            ->groupBy('statut')
            ->pluck('total', 'statut');

        $statuts = [
            'en_attente' => (int) ($parStatut['en_attente'] ?? 0),
            'valide'     => (int) ($parStatut['valide'] ?? 0),
            'rejete'     => (int) ($parStatut['rejete'] ?? 0),
        ];

        return response()->json([
            'total_inscrits'   => array_sum($statuts),
            'par_statut'       => $statuts,
            'par_secteur'      => $this->repartition('secteur'),
            'par_niveau_etude' => $this->repartition('niveau_etude'),
        ]);
    }

    // Compte les profils regroupés par une colonne (secteur, niveau d'étude...)
    private function repartition(string $colonne): array
    {
        return DB::table('profils')
            ->select($colonne, DB::raw('COUNT(*) as total'))
            ->groupBy($colonne)
            ->orderByDesc('total')
            ->get()
            ->map(fn ($ligne) => [
                $colonne => $ligne->$colonne,
                'total'  => (int) $ligne->total,
            ])
            ->all();
    }
}