// Catalogue de la boutique fictive Kylqo.
// Toutes les sneakers sont INVENTÉES : aucun nom de marque ou de modèle réel.
// Les crédits des photos sont listés dans CREDITS.md à la racine du dépôt.

export type Product = {
  slug: string;
  name: string;
  /** Prix en euros, TTC. */
  price: number;
  /** Chemin de l'image dans site/public. */
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    slug: "brumeo-runner",
    name: "Brumeo Runner",
    price: 89,
    image: "/images/brumeo-runner.jpg",
    description:
      "Une runner légère au mesh respirant, pensée pour les longues journées en ville.",
  },
  {
    slug: "kylqo-origin",
    name: "Kylqo Origin",
    price: 119,
    image: "/images/kylqo-origin.jpg",
    description:
      "Le modèle signature de la maison : cuir lisse, semelle crantée et lignes épurées.",
  },
  {
    slug: "nimbalo-low",
    name: "Nimbalo Low",
    price: 74,
    image: "/images/nimbalo-low.jpg",
    description:
      "Une basse en daim perforé, facile à porter, qui va avec tout du lundi au dimanche.",
  },
  {
    slug: "vortaq-high",
    name: "Vortaq High",
    price: 135,
    image: "/images/vortaq-high.jpg",
    description:
      "Une montante au maintien ferme, avec col rembourré pour la cheville.",
  },
  {
    slug: "solvine-glide",
    name: "Solvine Glide",
    price: 99,
    image: "/images/solvine-glide.jpg",
    description:
      "Une semelle en mousse souple qui amortit chaque pas, du matin jusqu'au soir.",
  },
  {
    slug: "orrik-trail",
    name: "Orrik Trail",
    price: 142,
    image: "/images/orrik-trail.jpg",
    description:
      "Accroche renforcée et tige résistante pour sortir des sentiers battus.",
  },
  {
    slug: "pastelle-court",
    name: "Pastelle Court",
    price: 82,
    image: "/images/pastelle-court.jpg",
    description:
      "Un esprit tennis rétro, aux tons doux, pour une silhouette lumineuse.",
  },
  {
    slug: "zephyrine-knit",
    name: "Zephyrine Knit",
    price: 109,
    image: "/images/zephyrine-knit.jpg",
    description:
      "Une tige tricotée d'une seule pièce qui épouse le pied comme une chaussette.",
  },
  {
    slug: "ombrel-classic",
    name: "Ombrel Classic",
    price: 69,
    image: "/images/ombrel-classic.jpg",
    description:
      "L'indispensable à petit prix : simple, robuste et toujours dans le ton.",
  },
  {
    slug: "astrid-volt",
    name: "Astrid Volt",
    price: 155,
    image: "/images/astrid-volt.jpg",
    description:
      "Notre modèle le plus audacieux, avec des empiècements contrastés et une semelle épaisse.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

// Formatage manuel (et non Intl) pour obtenir exactement le même texte
// côté serveur et côté navigateur : évite les erreurs d'hydratation.
export function formatPrice(price: number): string {
  const [int, dec] = price.toFixed(2).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  return `${grouped},${dec}\u00a0€`;
}
