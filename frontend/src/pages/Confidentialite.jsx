import Carte from '../components/Carte';

export default function Confidentialite() {
  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Confidentialité</h1>

      <Carte className="mb-4">
        <h2 className="font-semibold mb-2">Données collectées</h2>
        <ul className="list-disc pl-5">
          <li>Compte : nom, adresse e-mail, mot de passe (chiffré).</li>
          <li>Profil : secteur, métier, niveau d'étude, localisation, présentation, compétences, expériences, téléphone.</li>
          <li>Documents : CV, photo, documents légaux.</li>
          <li>Newsletter : adresse e-mail des abonnés.</li>
        </ul>
      </Carte>

      <Carte className="mb-4">
        <h2 className="font-semibold mb-2">Pourquoi ces données ?</h2>
        <p>
          Elles servent à référencer les cadres et opérateurs économiques de la commune, à
          permettre à la mairie de valider les profils, de publier des annonces et de produire
          des statistiques.
        </p>
      </Carte>

      <Carte>
        <h2 className="font-semibold mb-2">Vos droits</h2>
        <ul className="list-disc pl-5">
          <li>Télécharger vos données depuis la page « Mon compte ».</li>
          <li>Supprimer votre compte à tout moment depuis la page « Mon compte ».</li>
          <li>Les actions des administrateurs sont enregistrées dans un journal.</li>
        </ul>
      </Carte>
    </div>
  );
}