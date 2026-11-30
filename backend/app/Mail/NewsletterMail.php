<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

// L'e-mail de la newsletter, envoyé par l'admin à tous les abonnés.
class NewsletterMail extends Mailable
{
    public function __construct(public string $sujet, public string $contenu)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(subject: $this->sujet);
    }

    public function content(): Content
    {
        // Utilise le fichier resources/views/emails/newsletter.blade.php
        return new Content(view: 'emails.newsletter');
    }
}
