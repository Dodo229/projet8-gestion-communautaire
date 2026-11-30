// Bulles décoratives qui dérivent doucement, à poser dans un parent "relative overflow-hidden".
// Chaque bulle a sa taille, sa couleur, sa vitesse et son décalage pour un mouvement naturel.
// Les bulles « verre » laissent voir l'image floue derrière (effet verre dépoli).
const BULLES = [
  { taille: 220, haut: "-8%", gauche: "68%", style: "verre", duree: 16, delai: 0 },
  { taille: 150, haut: "62%", gauche: "-6%", style: "jaune", duree: 13, delai: -4 },
  { taille: 90, haut: "40%", gauche: "78%", style: "vert", duree: 11, delai: -2 },
  { taille: 26, haut: "48%", gauche: "88%", style: "point", duree: 9, delai: -1 },
  { taille: 60, haut: "12%", gauche: "8%", style: "verre", duree: 12, delai: -6 },
  { taille: 16, haut: "80%", gauche: "55%", style: "point", duree: 8, delai: -3 },
  { taille: 110, haut: "78%", gauche: "70%", style: "anneau", duree: 18, delai: -8 },
];

const STYLES = {
  verre: "bg-white/10 border border-white/25 backdrop-blur-md shadow-lg",
  jaune: "bg-accent/35 backdrop-blur-sm",
  vert: "bg-primaire-clair/25 backdrop-blur-sm",
  point: "bg-accent shadow-md",
  anneau: "border-[10px] border-white/15",
};

export default function BullesFlottantes({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {BULLES.map((b, i) => (
        <span
          key={i}
          className={`absolute rounded-full animate-derive ${STYLES[b.style]}`}
          style={{
            width: b.taille,
            height: b.taille,
            top: b.haut,
            left: b.gauche,
            animationDuration: `${b.duree}s`,
            animationDelay: `${b.delai}s`,
          }}
        />
      ))}
    </div>
  );
}
