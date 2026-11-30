# Adtatis — Plateforme de gestion communautaire

> Projet 8 · IFRI — Développement web (Laravel + API + React)

**Adtatis** est l'annuaire en ligne des cadres, artisans, commerçants et entrepreneurs d'une commune.
Les habitants créent leur profil professionnel, la mairie le vérifie et le valide, puis il devient
visible de tous dans l'annuaire. La mairie dispose d'un espace d'administration pour gérer les profils,
les catégories, les annonces, la newsletter et les comptes.

---

## Sommaire

1. [Fonctionnalités](#fonctionnalités)
2. [Technologies](#technologies)
3. [Prérequis](#prérequis)
4. [Installation](#installation)
5. [Lancer le projet](#lancer-le-projet)
6. [Comptes de démonstration](#comptes-de-démonstration)
7. [Tests](#tests)
8. [Organisation du code](#organisation-du-code)
9. [API](#api)
10. [Problèmes fréquents](#problèmes-fréquents)
11. [Équipe](#équipe)

---

## Fonctionnalités

### Pour les visiteurs
- **Page d'accueil** avec bannière animée, chiffres clés et catégories principales
- **Annuaire** par catégorie (artisans, commerçants, cadres, entrepreneurs…)
- **Recherche** par nom, métier ou compétence, avec filtres (catégorie, secteur, niveau d'étude, localisation), tri et pagination
- **Fiche profil** détaillée avec contact (appel, WhatsApp, copie du numéro)
- **Actualités et annonces** publiées par la mairie
- **Inscription à la newsletter**
- **Page Confidentialité**

### Pour les usagers (connectés)
- Inscription, connexion, déconnexion, mot de passe oublié
- **Mon profil** : création et modification du profil professionnel, jauge de complétion
- Dépôt de documents : **CV** (PDF), **photo** (JPG/PNG), **justificatif** (PDF/JPG/PNG)
- Suivi du statut : en attente, validé ou rejeté (e-mail envoyé à la validation)
- Téléchargement de ses données personnelles et suppression du compte

### Pour l'administration (mairie)
- **Tableau de bord** : statistiques et graphiques (par statut, secteur, niveau d'étude)
- **Profils** : validation ou rejet des profils, consultation des justificatifs
- **Catégories** : ajout, renommage, suppression
- **Annonces** : publication, modification, suppression
- **Newsletter** : liste des abonnés, envoi d'un e-mail à tous les abonnés
- **Exports** de l'annuaire en **Excel** et en **PDF**
- **Journal** des actions d'administration

---

## Technologies

| Partie | Outils |
|---|---|
| Back-end (API) | PHP 8.3, **Laravel 13**, Laravel Sanctum (jetons d'authentification) |
| Base de données | MySQL (via Laragon) |
| Exports | maatwebsite/excel (Excel), barryvdh/laravel-dompdf (PDF) |
| Front-end | **React 19**, Vite, React Router, Axios |
| Style | Tailwind CSS 4, polices Sora et Source Sans 3 |
| Graphiques | Recharts |

Le back-end et le front-end sont deux applications séparées qui communiquent par une **API REST** en JSON.

---

## Prérequis

- **PHP 8.3 ou plus**, avec les extensions `zip`, `gd`, `pdo_mysql`, `mbstring`, `fileinfo`
- **Composer**
- **Node.js 20 ou plus** (avec npm)
- **MySQL**

Sous Windows, le plus simple est d'installer **[Laragon](https://laragon.org/)**, qui fournit PHP, MySQL, Composer et Node.js.

---

## Installation

### 1. Récupérer le projet

```bash
git clone https://github.com/Dodo229/projet8-gestion-communautaire.git
cd projet8-gestion-communautaire
```

### 2. Back-end (Laravel)

```bash
cd backend
composer install
cp .env.example .env          # sous Windows (cmd) : copy .env.example .env
php artisan key:generate
```

Créez une base de données MySQL vide (par exemple `adtatis`), puis modifiez ces lignes du fichier `backend/.env` :

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=adtatis
DB_USERNAME=root
DB_PASSWORD=
```

Créez ensuite les tables, les données de démonstration et le lien vers les fichiers déposés :

```bash
php artisan migrate:fresh --seed
php artisan storage:link
```

### 3. Front-end (React)

```bash
cd ../frontend
npm install
```

---

## Lancer le projet

Il faut **deux terminaux ouverts en même temps** (et MySQL démarré, par exemple avec « Démarrer tout » dans Laragon).

**Terminal 1 — l'API Laravel :**
```bash
cd backend
php artisan serve
```
→ l'API répond sur `http://localhost:8000/api`

**Terminal 2 — le site React :**
```bash
cd frontend
npm run dev
```
→ ouvrir **http://localhost:5173** dans le navigateur

---

## Comptes de démonstration

Créés automatiquement par `php artisan migrate:fresh --seed` :

| Rôle | E-mail | Mot de passe |
|---|---|---|
| Administrateur (mairie) | `admin@mairie.bj` | `Admin@2026` |
| Usagers (30 comptes) | `profil1@exemple.bj` … `profil30@exemple.bj` | `password` |

Les 30 profils de démonstration sont répartis entre les 7 catégories, avec des statuts variés
(la majorité validés, quelques-uns en attente ou rejetés) pour pouvoir tester la validation.

> **E-mails en local** : le fichier `.env` utilise `MAIL_MAILER=log`. Les e-mails (profil validé,
> mot de passe oublié, newsletter) ne partent pas vraiment : ils sont écrits à la fin du fichier
> `backend/storage/logs/laravel.log`.

---

## Tests

```bash
cd backend
php artisan test
```

Les tests automatiques vérifient notamment : la création d'un profil, le dépôt de documents,
la validation par l'admin (avec envoi d'e-mail et journal), la protection des routes admin
et l'envoi de la newsletter.

---

## Organisation du code

```
projet8-gestion-communautaire/
├── backend/                     ← API Laravel
│   ├── app/Http/Controllers/    ← la logique de chaque fonctionnalité
│   ├── app/Http/Middleware/     ← AdminMiddleware : réserve des routes aux admins
│   ├── app/Models/              ← les tables (User, Profil, Categorie, Annonce…)
│   ├── app/Mail/                ← les e-mails envoyés
│   ├── app/Support/Journal.php  ← enregistre les actions admin dans le journal
│   ├── database/migrations/     ← la structure de la base de données
│   ├── database/seeders/        ← les données de démonstration
│   ├── routes/api.php           ← toutes les adresses de l'API (une section par rôle)
│   └── tests/Feature/           ← les tests automatiques
│
└── frontend/                    ← site React
    ├── public/images/           ← photos du site
    └── src/
        ├── api.js               ← connexion à l'API (ajoute le jeton automatiquement)
        ├── App.jsx              ← la liste des pages (routes)
        ├── index.css            ← charte graphique (couleurs, polices, animations)
        ├── components/          ← éléments réutilisables (menu, bannières, cartes…)
        └── pages/               ← une page par fichier (pages/admin : espace admin)
```

### Charte graphique

| Couleur | Code | Usage |
|---|---|---|
| Vert principal | `#0f6b4f` | titres, boutons, bandeaux |
| Vert foncé | `#0a4f3a` | fonds sombres |
| Jaune accent | `#e8b004` | mises en avant, étiquettes |
| Fond | `#faf7f0` | fond des pages |
| Rouge | `#c0392b` | erreurs, suppression |

---

## API

Toutes les adresses commencent par `/api`. Les routes « connecté » demandent l'en-tête
`Authorization: Bearer <jeton>` (obtenu à la connexion). Les routes « admin » demandent en plus
un compte administrateur (sinon : `403`).

| Accès | Exemples |
|---|---|
| Public | `POST /register`, `POST /login`, `POST /forgot-password`, `GET /categories`, `GET /profils`, `GET /profils/{id}`, `GET /annonces`, `POST /newsletter` |
| Connecté | `POST /logout`, `GET/POST/PUT /mon-profil`, `POST /mon-profil/documents`, `GET /mon-compte/donnees`, `DELETE /mon-compte` |
| Admin | `GET /admin/stats`, `GET /admin/profils`, `PATCH /admin/profils/{id}/valider`, `POST /admin/categories`, `POST /admin/annonces`, `GET /admin/newsletter`, `POST /admin/newsletter/envoyer`, `GET /admin/export/excel`, `GET /admin/export/pdf`, `GET /admin/users`, `GET /admin/journal` |

Liste complète : `php artisan route:list --path=api`

---

## Problèmes fréquents

| Problème | Solution |
|---|---|
| `composer install` : *requires ext-zip* | Activer l'extension zip : dans Laragon, **Menu → PHP → Extensions → zip** (ou retirer le `;` devant `extension=zip` dans `php.ini`), puis rouvrir le terminal. Si besoin ensuite : `composer dump-autoload`. |
| Le site affiche « Impossible de charger… » | Le serveur Laravel n'est pas lancé : `php artisan serve` dans `backend`. |
| Erreur de connexion à la base | Vérifier que MySQL est démarré et que les lignes `DB_…` du `.env` sont correctes. |
| Les photos ou CV déposés ne s'affichent pas | Lancer `php artisan storage:link` dans `backend`. |
| Le tableau de bord admin ne s'affiche pas | Lancer `npm install` dans `frontend` (librairie des graphiques). |
| Antivirus (Avast…) qui bloque Composer | Désactiver l'analyse HTTPS ou ajouter une exception pour `C:\laragon\*`. |

---

## Équipe

Projet réalisé en groupe à l'IFRI. Chaque membre était responsable d'une partie :

| Rôle | Partie |
|---|---|
| 1 | Doriane : chef de projet — base de données, structure, intégration, design |
| 2 | Oremus : inscription, connexion, mot de passe oublié |
| 3 | Eckson : profils professionnels, documents, validation admin |
| 4 | Jean-Pierre : recherche et fiche profil |
| 5 | Mia : catégories et annuaire |
| 6 | Casimir : tableau de bord et statistiques |
| 7 | Vernon : charte graphique, annonces, newsletter |
| 8 | Eustache : comptes, journal, protection des données |
| 9 | Arthur : exports Excel/PDF et confidentialité |
