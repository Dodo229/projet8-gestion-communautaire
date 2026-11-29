export default function Confidentialite() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Politique de confidentialité</h1>

      <h2 className="text-xl font-semibold">Données collectées</h2>
      <p>
        Nom, e-mail, mot de passe (chiffré), informations de profil (catégorie,
        secteur, métier, niveau d'étude, localisation, téléphone, bio,
        compétences, expériences) et documents déposés (CV, photo, pièces légales).
      </p>

      <h2 className="text-xl font-semibold">Pourquoi ces données</h2>
      <p>
        Pour constituer l'annuaire en ligne des cadres, experts, entrepreneurs,
        artisans et commerçants de la commune, et permettre à la mairie de les
        contacter.
      </p>

      <h2 className="text-xl font-semibold">Qui voit vos données</h2>
      <p>
        Les profils validés sont visibles dans l'annuaire. L'administration de la
        mairie a accès à l'ensemble des données pour valider les profils et
        produire des statistiques.
      </p>

      <h2 className="text-xl font-semibold">Durée de conservation</h2>
      <p>
        Vos données sont conservées tant que votre compte existe, et supprimées
        lorsque vous supprimez votre compte.
      </p>

      <h2 className="text-xl font-semibold">Vos droits</h2>
      <p>
        Vous pouvez télécharger toutes vos données depuis la page « Mon compte »
        et supprimer votre compte à tout moment.
      </p>
    </div>
  );
}