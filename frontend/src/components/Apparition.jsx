import { useEffect, useRef, useState } from "react";

// Renvoie true quand l'élément devient visible à l'écran (une seule fois).
export function useVisible(seuil = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: seuil },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [seuil]);

  return [ref, visible];
}

// Fait apparaître son contenu (fondu + montée) quand on arrive dessus en défilant.
// <Apparition delai={150}>...</Apparition>
export default function Apparition({ children, delai = 0, className = "" }) {
  const [ref, visible] = useVisible();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delai}ms` }}
    >
      {children}
    </div>
  );
}

// Un nombre qui compte de 0 jusqu'à sa valeur quand il apparaît.
export function Compteur({ valeur, suffixe = "" }) {
  const [ref, visible] = useVisible(0.5);
  const [affiche, setAffiche] = useState(0);

  useEffect(() => {
    if (!visible || typeof valeur !== "number") return;
    const duree = 1400;
    const debut = performance.now();
    let id;
    const etape = (t) => {
      const p = Math.min((t - debut) / duree, 1);
      const doux = 1 - Math.pow(1 - p, 3); // ralentit à la fin
      setAffiche(Math.round(valeur * doux));
      if (p < 1) id = requestAnimationFrame(etape);
    };
    id = requestAnimationFrame(etape);
    return () => cancelAnimationFrame(id);
  }, [visible, valeur]);

  return (
    <span ref={ref}>
      {typeof valeur === "number" ? affiche : "…"}
      {suffixe}
    </span>
  );
}
