<?php

namespace Tests\Feature;

use App\Mail\NewsletterMail;
use App\Models\AbonneNewsletter;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class NewsletterTest extends TestCase
{
    use RefreshDatabase;

    private function creerAdmin(): User
    {
        $admin = User::factory()->create(['email' => 'admin@mairie.bj']);
        $admin->forceFill(['role' => 'admin', 'actif' => true])->save();

        return $admin;
    }

    public function test_un_visiteur_peut_s_abonner_une_seule_fois(): void
    {
        $this->postJson('/api/newsletter', ['email' => 'a@exemple.bj'])->assertCreated();
        $this->postJson('/api/newsletter', ['email' => 'a@exemple.bj'])->assertStatus(422);
    }

    public function test_seul_un_admin_voit_les_abonnes(): void
    {
        AbonneNewsletter::create(['email' => 'a@exemple.bj']);

        $this->getJson('/api/admin/newsletter')->assertUnauthorized();

        $usager = User::factory()->create();
        $this->actingAs($usager)->getJson('/api/admin/newsletter')->assertForbidden();

        $this->actingAs($this->creerAdmin())
            ->getJson('/api/admin/newsletter')
            ->assertOk()
            ->assertJsonPath('total', 1);
    }

    public function test_l_admin_envoie_la_newsletter_a_tous_les_abonnes(): void
    {
        Mail::fake();
        AbonneNewsletter::create(['email' => 'a@exemple.bj']);
        AbonneNewsletter::create(['email' => 'b@exemple.bj']);

        $this->actingAs($this->creerAdmin())
            ->postJson('/api/admin/newsletter/envoyer', ['sujet' => 'Forum', 'message' => 'Bonjour'])
            ->assertOk()
            ->assertJsonPath('envoyes', 2);

        Mail::assertSent(NewsletterMail::class, 2);
        $this->assertDatabaseHas('journal_admin', ['action' => 'Envoi de la newsletter']);
    }
}
