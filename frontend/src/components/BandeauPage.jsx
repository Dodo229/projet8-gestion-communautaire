import BullesFlottantes from "./BullesFlottantes";

// Bandeau vert en haut d'une page : photo floue derrière un verre vert, bulles qui flottent.
// <BandeauPage photo="/images/equipe.jpg" surtitre="Annuaire" titre="..." texte="...">(contenu en plus)</BandeauPage>
export default function BandeauPage({ photo = "/images/equipe.jpg", surtitre, titre, texte, children }) {
  return (
    <section className="relative overflow-hidden bg-primaire-fonce text-white">
      <img
        src={photo}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[2px] scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primaire-fonce via-primaire-fonce/90 to-primaire/70" />
      <BullesFlottantes className="opacity-70" />

      <div className="relative max-w-6xl mx-auto px-4 py-14 md:py-20">
        {surtitre && (
          <p className="animate-apparition inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-semibold text-accent backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            {surtitre}
          </p>
        )}
        {/* style={{ color: "white" }} : la charte met les titres en vert, on force le blanc sur le fond vert */}
        <h1
          className="animate-apparition mt-4 text-3xl sm:text-5xl font-bold leading-tight max-w-3xl"
          style={{ color: "white", animationDelay: "100ms" }}
        >
          {titre}
        </h1>
        {texte && (
          <p className="animate-apparition mt-3 text-white/80 text-lg max-w-2xl" style={{ animationDelay: "200ms" }}>
            {texte}
          </p>
        )}
        {children && (
          <div className="animate-apparition mt-6" style={{ animationDelay: "300ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
