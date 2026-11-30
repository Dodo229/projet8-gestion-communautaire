<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| ROUTES DE L'API — FICHIER PARTAGÉ PAR LES 8 MEMBRES
|--------------------------------------------------------------------------
| Règle : chacun écrit UNIQUEMENT dans SA section, entre ses deux lignes ====.
| Laravel ajoute /api devant automatiquement : Route::get('/profils') = /api/profils
|
| 3 types de routes :
|   - publique (tout le monde) :  Route::get('/adresse', ...);
|   - usager connecté :           Route::get('/adresse', ...)->middleware('auth:sanctum');
|   - admin seulement :           Route::get('/admin/adresse', ...)->middleware(['auth:sanctum', 'admin']);
|
| Les lignes "use App\Http\Controllers\MonController;" se mettent
| au début de SA section, avant ses routes.
*/


// ==================== RÔLE 2 — Oremus : inscription et connexion ====================
use App\Http\Controllers\AuthController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
});
Route::post('/forgot-password', [AuthController::class, 'forgotPassword'])->middleware('throttle:5,1');
Route::post('/reset-password', [AuthController::class, 'resetPassword']);
// ==================== FIN RÔLE 2 ====================


// ==================== RÔLE 3 — Eckson : profils ====================
use App\Http\Controllers\ProfilController;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/mon-profil', [ProfilController::class, 'showMine']);
    Route::post('/mon-profil', [ProfilController::class, 'store']);
    Route::put('/mon-profil', [ProfilController::class, 'update']);
    Route::post('/mon-profil/documents', [ProfilController::class, 'uploadDocument']);

    // Le contrôleur vérifie aussi le rôle admin (en attendant l'alias 'admin' du Rôle 2)
    Route::prefix('admin')->group(function () {
        Route::get('/profils', [ProfilController::class, 'adminIndex']);
        Route::patch('/profils/{id}/valider', [ProfilController::class, 'valider']);
        Route::patch('/profils/{id}/rejeter', [ProfilController::class, 'rejeter']);
    });
});

// ==================== FIN RÔLE 3 ====================


// ==================== RÔLE 4 — Jean-Pierre : recherche et consultation ====================
use App\Http\Controllers\RechercheController;

Route::get('/profils', [RechercheController::class, 'index']);
Route::get('/profils/filtres', [RechercheController::class, 'filtres']);
Route::get('/profils/{id}', [RechercheController::class, 'show'])->whereNumber('id');

// ==================== FIN RÔLE 4 ====================


// ==================== RÔLE 5 — Mia : annuaire et catégories ====================
use App\Http\Controllers\CategorieController;

Route::get('/categories', [CategorieController::class, 'index']);
Route::get('/categories/{categorie}/profils', [CategorieController::class, 'profils']);
Route::post('/admin/categories', [CategorieController::class, 'store'])->middleware(['auth:sanctum', 'admin']);
Route::put('/admin/categories/{categorie}', [CategorieController::class, 'update'])->middleware(['auth:sanctum', 'admin']);
Route::delete('/admin/categories/{categorie}', [CategorieController::class, 'destroy'])->middleware(['auth:sanctum', 'admin']);
// ==================== FIN RÔLE 5 ====================


// ==================== RÔLE 6 — Casimir : tableau de bord et statistiques ====================
use App\Http\Controllers\StatsController;

Route::get('/admin/stats', [StatsController::class, 'index'])->middleware(['auth:sanctum', 'admin']);

// ==================== FIN RÔLE 6 ====================


// ==================== RÔLE 7 — Vernon : communication ====================
use App\Http\Controllers\AnnonceController;
use App\Http\Controllers\NewsletterController;

Route::get('/annonces', [AnnonceController::class, 'index']);
Route::post('/newsletter', [NewsletterController::class, 'store'])
    ->middleware('throttle:5,1');

Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::post('/annonces', [AnnonceController::class, 'store']);
    Route::put('/annonces/{annonce}', [AnnonceController::class, 'update']);
    Route::delete('/annonces/{annonce}', [AnnonceController::class, 'destroy']);

    // Newsletter côté admin
    Route::get('/newsletter', [NewsletterController::class, 'index']);
    Route::post('/newsletter/envoyer', [NewsletterController::class, 'envoyer']);
    Route::delete('/newsletter/{abonne}', [NewsletterController::class, 'destroy']);
});

// ==================== FIN RÔLE 7 ====================


// ==================== RÔLE 8 — Eustache : comptes et protection des données ====================
use App\Http\Controllers\JournalController;
use App\Http\Controllers\UserAdminController;


Route::get('/admin/journal', [JournalController::class, 'index'])
    ->middleware(['auth:sanctum', 'admin']);

Route::get('/admin/users', [UserAdminController::class, 'index'])
    ->middleware(['auth:sanctum', 'admin']);

Route::patch('/admin/users/{id}', [UserAdminController::class, 'update'])
    ->middleware(['auth:sanctum', 'admin']);

    use App\Http\Controllers\MonCompteController;

Route::get('/mon-compte/donnees', [MonCompteController::class, 'donnees'])
    ->middleware('auth:sanctum');

Route::delete('/mon-compte', [MonCompteController::class, 'destroy'])
    ->middleware('auth:sanctum');

// ==================== FIN RÔLE 8 ====================
// ===== RÔLE 9 — Arthur : exports et données =====
Route::get('/admin/export/excel', [\App\Http\Controllers\ExportController::class, 'excel'])->middleware(['auth:sanctum', 'admin']);
Route::get('/admin/export/pdf', [\App\Http\Controllers\ExportController::class, 'pdf'])->middleware(['auth:sanctum', 'admin']);
Route::get('/mon-compte/donnees', [\App\Http\Controllers\ExportController::class, 'mesDonnees'])->middleware('auth:sanctum');
// ===== FIN RÔLE 9 =====
