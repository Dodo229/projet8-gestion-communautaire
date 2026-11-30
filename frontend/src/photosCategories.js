// Une photo pour illustrer chaque catégorie (selon son nom).
// Les photos sont dans frontend/public/images.
const PHOTOS_CATEGORIES = {
  "Artisans": "/images/menuisier.jpg",
  "Commerçants": "/images/commercante.jpg",
  "Cadres administratifs": "/images/bureau.jpg",
  "Cadres techniques": "/images/architecte.jpg",
  "Chefs d'entreprise": "/images/logistique.jpg",
  "Jeunes entrepreneurs": "/images/equipe.jpg",
  "Investisseurs / partenaires": "/images/equipe.jpg",
};

// Renvoie la photo d'une catégorie, ou une photo par défaut
export default function photoCategorie(nom) {
  return PHOTOS_CATEGORIES[nom] || "/images/equipe.jpg";
}
