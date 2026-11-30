<?php

namespace App\Http\Controllers;

use App\Mail\NewsletterMail;
use App\Models\AbonneNewsletter;
use App\Support\Journal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class NewsletterController extends Controller
{
    // POST /api/newsletter  (public)
    public function store(Request $request)
    {
        $donnees = $request->validate([
            // unique: refuse un e-mail déjà inscrit
            'email' => 'required|email|max:255|unique:abonnes_newsletter,email',
        ]);

        AbonneNewsletter::create($donnees);

        return response()->json(['message' => 'Merci, vous êtes abonné !'], 201);
    }

    // GET /api/admin/newsletter  (admin) : la liste des abonnés, du plus récent au plus ancien
    public function index()
    {
        $abonnes = AbonneNewsletter::orderByDesc('created_at')->get(['id', 'email', 'created_at']);

        return response()->json([
            'total'   => $abonnes->count(),
            'abonnes' => $abonnes,
        ]);
    }

    // DELETE /api/admin/newsletter/{abonne}  (admin) : retirer un abonné
    public function destroy(AbonneNewsletter $abonne)
    {
        $abonne->delete();

        Journal::journaliser('Désinscription newsletter', $abonne->email);

        return response()->json(['message' => 'Abonné retiré de la newsletter.']);
    }

    // POST /api/admin/newsletter/envoyer  (admin) : envoie un e-mail à tous les abonnés
    public function envoyer(Request $request)
    {
        $donnees = $request->validate([
            'sujet'   => 'required|string|max:150',
            'message' => 'required|string|max:5000',
        ], [
            'sujet.required'   => "L'objet de l'e-mail est obligatoire.",
            'message.required' => 'Le message est obligatoire.',
        ]);

        $abonnes = AbonneNewsletter::pluck('email');

        if ($abonnes->isEmpty()) {
            return response()->json(['message' => "Il n'y a aucun abonné pour le moment."], 422);
        }

        // Un e-mail par abonné : personne ne voit l'adresse des autres
        foreach ($abonnes as $email) {
            Mail::to($email)->send(new NewsletterMail($donnees['sujet'], $donnees['message']));
        }

        Journal::journaliser('Envoi de la newsletter', $donnees['sujet'] . ' (' . $abonnes->count() . ' abonnés)');

        return response()->json([
            'message' => 'Newsletter envoyée à ' . $abonnes->count() . ' abonné(s).',
            'envoyes' => $abonnes->count(),
        ]);
    }
}
