<?php
namespace App\Http\Controllers;

use App\Exports\ProfilsExport;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Facades\Excel;

class ExportController extends Controller
{
    public function excel()
    {
        return Excel::download(new ProfilsExport, 'profils.xlsx');
    }

    public function pdf()
    {
        $pdf = Pdf::loadView('exports.profils', [
            'profils' => ProfilsExport::donnees(),
            'date' => now()->format('d/m/Y'),
        ]);
        return $pdf->download('profils.pdf');
    }

    public function mesDonnees(Request $request)
    {
        $user = $request->user();
        $profil = DB::table('profils')->where('user_id', $user->id)->first();
        $documents = $profil
            ? DB::table('documents')->where('profil_id', $profil->id)->get()
            : [];

        $data = [
            'compte' => $user->only(['id', 'name', 'email', 'role', 'created_at']),
            'profil' => $profil,
            'documents' => $documents,
        ];

        return response(json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), 200, [
            'Content-Type' => 'application/json',
            'Content-Disposition' => 'attachment; filename="mes-donnees.json"',
        ]);
    }
}