# CLAUDE.md — Kylqo (projet école ShopCraft)

## Le projet

Kylqo est une **boutique de sneakers fictive** réalisée dans le cadre du projet
scolaire « ShopCraft ». C'est un site vitrine avec panier, sans aucune vente réelle.

- Code du site : `site/` (Next.js App Router + TypeScript + Tailwind CSS).
- Catalogue : `site/data/products.ts` (10 sneakers inventées).
- Panier : `site/lib/cart.ts` (store `useSyncExternalStore` + `localStorage`),
  affiché par `site/components/CartView.tsx`.
- Pages : `/` (catalogue), `/produits/[slug]` (détail), `/panier` (panier).

## Règles à respecter

1. **Aucun vrai paiement.** Interdits : Stripe, PayPal, toute API de paiement,
   formulaire de carte bancaire. Le bouton « Commander » affiche uniquement :
   « Paiement indisponible : ceci est un projet pédagogique. »
2. **Pas de comptes, pas de connexion, pas de base de données.** Toutes les
   données sont statiques (`data/products.ts`) ; le panier vit dans le
   `localStorage` du navigateur.
3. **Produits inventés uniquement.** Aucune vraie marque, aucun nom de modèle
   existant, aucun logo.
4. **Images libres de droits** (Unsplash / Pexels) sans logo visible, copiées
   dans `site/public/images/`. Chaque
   image ajoutée doit être listée dans `CREDITS.md`.
5. **Mobile d'abord.** Styles Tailwind pensés pour petit écran, puis `sm:`,
   `md:`, `lg:` pour élargir.
6. **Zéro erreur dans la console** (pas d'erreur d'hydratation, pas de clé manquante).
7. **Secrets** : jamais de clé dans le code. Les variables vont dans `.env`
   (ignoré par git) ; `.env.example` liste les noms sans valeur.
8. `npm run build` doit passer dans `site/` avant chaque push.
9. Petits commits clairs, en français. Noter les étapes importantes dans `JOURNAL.md`.

## Commandes

```bash
cd site
npm install
npm run dev     # http://localhost:3000
npm run build   # vérification avant push
npm run lint
```
