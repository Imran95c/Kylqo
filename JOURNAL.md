# Journal de bord — Kylqo (projet ShopCraft)

## 20/12/2026 — Mise en place du projet

- **Base du dépôt** : `.gitignore` (dont `.env`), `.env.example` avec
  `ELEVENLABS_API_KEY=` vide, et `CLAUDE.md` qui fixe les règles (pas de
  paiement, pas de comptes, pas de base de données, produits inventés, mobile d'abord).
- **Site** : création de l'application Next.js + Tailwind CSS dans `site/`.
- **Catalogue** : 10 sneakers inventées dans `site/data/products.ts`
  (slug, nom, prix en euros, image, description courte). Prix formatés à la
  main (`89,00 €`) pour avoir le même rendu côté serveur et navigateur.
- **Panier** : logique dans `site/lib/cart.ts`. Le panier est enregistré dans le
  `localStorage` et lu avec `useSyncExternalStore`, ce qui évite les erreurs
  d'hydratation et synchronise aussi les onglets ouverts.
- **Pages** : catalogue (`/`), détail (`/produits/[slug]`, générées à la
  construction) et panier (`/panier`) avec quantités (1 à 10), suppression,
  total automatique et bouton « Commander » qui affiche le message pédagogique.
- **Compteur** d'articles dans l'en-tête, visible sur toutes les pages (en-tête collant).
- **Images** : beaucoup de photos de sneakers libres de droits montrent un logo.
  Environ 140 photos Unsplash/Pexels ont été examinées ; 7 sans aucun logo
  visible ont été retenues. Trois d'entre elles contiennent deux chaussures : elles
  ont été recadrées et recolorées pour obtenir les 10 visuels. Sources dans `CREDITS.md`.
- **Problème rencontré** : l'option `dynamicParams` n'est pas compatible avec
  `cacheComponents` dans Next.js 16 → supprimée, `generateStaticParams` suffit.
- **Vérifications** : `npm run build` et `npm run lint` passent ; test
  automatique sur un iPhone simulé (ajouts depuis la liste et la page détail,
  quantités, suppression, total, message « Commander », panier conservé après
  fermeture de l'onglet) : aucune erreur dans la console.

## À faire

- Déployer sur Vercel (Root Directory : `site`) et coller le lien dans le README.
- Compléter le nom des photographes dans `CREDITS.md`.
