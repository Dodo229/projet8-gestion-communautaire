import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BullesFlottantes from "./BullesFlottantes";

// Les photos de la bannière (dans frontend/public/images).
// position = la partie de la photo à garder visible quand elle est recadrée.
export const PHOTOS = [
  { src: "/images/commercante.jpg", metier: "Commerçante en tissus", position: "50% 28%" },
  { src: "/images/menuisier.jpg", metier: "Menuisier", position: "50% 30%" },
  { src: "/images/bureau.jpg", metier: "Cadre administrative", position: "30% 40%" },
  { src: "/images/tisserand.jpg", metier: "Tisserand", position: "60% 35%" },
  { src: "/images/architecte.jpg", metier: "Architecte", position: "60% 30%" },
  { src: "/images/logistique.jpg", metier: "Chef d'entrepôt", position: "62% 40%" },
  { src: "/images/equipe.jpg", metier: "Jeunes entrepreneurs", position: "50% 40%" },
];

const DUREE = 5000; // temps d'affichage de chaque photo (ms)

export default function BanniereAccueil() {
  const [actuelle, setActuelle] = useState(0);

  // Passe à la photo suivante toutes les 5 secondes
  useEffect(() => {
    const id = setTimeout(() => setActuelle((i) => (i + 1) % PHOTOS.length), DUREE);
    return () => clearTimeout(id);
  }, [actuelle]);

  return (
    <section className="relative overflow-hidden bg-primaire-fonce text-white">
      {/* ---------- Photos en fond, floues, qui changent en fondu ---------- */}
      {PHOTOS.map((p, i) => (
        <img
          key={p.src}
          src={p.src}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover blur-sm scale-110 transition-opacity duration-[1500ms] ${
            i === actuelle ? "opacity-60" : "opacity-0"
          }`}
          style={{ objectPosition: p.position }}
        />
      ))}
      {/* Voile vert par-dessus pour que le texte reste lisible */}
      <div className="absolute inset-0 bg-gradient-to-r from-primaire-fonce via-primaire-fonce/85 to-primaire-fonce/40" />
      {/* Bulles qui flottent par-dessus l'image */}
      <BullesFlottantes className="opacity-80" />
      {/* Anneau décoratif qui tourne lentement */}
      <div className="hidden lg:block absolute -right-40 -top-40 w-[520px] h-[520px] rounded-full border-[40px] border-white/5 animate-tourne-lent" />

      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-[1.15fr_1fr] gap-12 items-center">
        {/* ---------- Texte ---------- */}
        <div>
          <p className="animate-apparition inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-semibold text-accent backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Plateforme de la Mairie
          </p>
          <h1
            className="animate-apparition mt-5 text-4xl md:text-6xl font-bold leading-[1.05]"
            style={{ color: "white", animationDelay: "120ms" }}
          >
            Les talents de notre commune,{" "}
            <span className="text-accent">réunis en un seul endroit.</span>
          </h1>
          <p
            className="animate-apparition mt-5 text-white/85 text-lg max-w-xl"
            style={{ animationDelay: "240ms" }}
          >
            Cadres, artisans, commerçants et entrepreneurs : trouvez la bonne personne,
            ou faites-vous connaître en créant votre profil.
          </p>
          <div
            className="animate-apparition mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: "360ms" }}
          >
            <Link
              to="/recherche"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold bg-accent text-texte shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
            >
              Rechercher un profil
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/inscription"
              className="inline-flex items-center px-6 py-3.5 rounded-full font-semibold border-2 border-white/70 text-white backdrop-blur transition hover:bg-white hover:text-primaire hover:-translate-y-0.5 active:scale-95"
            >
              Créer mon profil
            </Link>
          </div>
        </div>

        {/* ---------- Cadre photo qui change en fondu ---------- */}
        <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm animate-apparition" style={{ animationDelay: "200ms" }}>
          <div className="relative animate-flottement-doux">
          {/* Formes derrière le cadre */}
          <div className="absolute -inset-4 rounded-[2.5rem] bg-accent/90 rotate-3" />
          <div className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-white/10 backdrop-blur animate-flottement" style={{ animationDelay: "2s" }} />

          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl ring-4 ring-white/20 bg-primaire">
            {PHOTOS.map((p, i) => (
              <img
                key={p.src}
                src={p.src}
                alt={p.metier}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-out ${
                  i === actuelle
                    ? "opacity-100 blur-0 animate-zoom-lent"
                    : "opacity-0 blur-md scale-110"
                }`}
                style={{ objectPosition: p.position }}
              />
            ))}
            {/* Dégradé en bas pour l'étiquette */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
            {/* Étiquette du métier (réapparaît à chaque photo) */}
            <div key={actuelle} className="absolute left-4 bottom-4 animate-apparition">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/95 text-primaire px-4 py-2 text-sm font-semibold shadow-lg">
                <span className="w-2 h-2 rounded-full bg-accent" />
                {PHOTOS[actuelle].metier}
              </span>
            </div>
          </div>
          </div>

          {/* Barres de progression : on peut cliquer pour changer de photo */}
          <div className="relative mt-10 flex gap-2">
            {PHOTOS.map((p, i) => (
              <button
                key={p.src}
                onClick={() => setActuelle(i)}
                aria-label={`Voir : ${p.metier}`}
                className="h-1.5 flex-1 rounded-full bg-white/25 overflow-hidden"
              >
                <span
                  key={i === actuelle ? actuelle : "x"}
                  className={`block h-full rounded-full bg-accent ${
                    i === actuelle ? "animate-remplissage" : i < actuelle ? "w-full" : "w-0"
                  }`}
                  style={i === actuelle ? { animationDuration: `${DUREE}ms` } : undefined}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
