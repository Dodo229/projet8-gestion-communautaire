<?php
namespace App\Exports;

use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class ProfilsExport implements FromCollection, WithHeadings, WithMapping
{
    public static function donnees()
    {
        return DB::table('profils')
            ->join('users', 'users.id', '=', 'profils.user_id')
            ->leftJoin('categories', 'categories.id', '=', 'profils.categorie_id')
            ->where('profils.statut', 'valide')
            ->select('users.name', 'users.email', 'categories.nom as categorie',
                'profils.secteur', 'profils.metier', 'profils.niveau_etude',
                'profils.localisation', 'profils.telephone')
            ->get();
    }

    public function collection(): \Illuminate\Support\Enumerable { return self::donnees(); }

    public function headings(): array
    {
        return ['Nom', 'E-mail', 'Catégorie', 'Secteur', 'Métier',
                "Niveau d'étude", 'Localisation', 'Téléphone'];
    }

    public function map($p): array
    {
        return [$p->name, $p->email, $p->categorie, $p->secteur, $p->metier,
                $p->niveau_etude, $p->localisation, $p->telephone];
    }
}
