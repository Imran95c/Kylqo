# Kylqo

**Kylqo** est une boutique de sneakers **fictive** réalisée pour le projet école
**ShopCraft**. Les 10 modèles sont inventés, aucune marque réelle n'est utilisée
et aucun paiement n'est possible.

🔗 Site en ligne : **https://_____.vercel.app** _(lien Vercel à compléter)_

## Fonctionnalités

- Catalogue de 10 sneakers inventées (`site/data/products.ts`).
- Page détail pour chaque modèle : `/produits/[slug]`.
- Panier : ajout depuis le catalogue ou la page détail, changement de
  quantité, suppression, total recalculé automatiquement, compteur visible
  dans l'en-tête, sauvegarde dans le `localStorage` (le panier survit à la
  fermeture de l'onglet).
- Bouton « Commander » qui affiche : « Paiement indisponible : ceci est un
  projet pédagogique. »
- Conçu d'abord pour le mobile.

Volontairement absents : paiement, Stripe, PayPal, comptes, connexion, base de données.

## Lancer le site sur un autre ordinateur

Prérequis : [Node.js](https://nodejs.org) 20 ou plus récent (npm est inclus) et Git.

```bash
# 1. Récupérer le projet
git clone https://github.com/Imran95c/Kylqo.git
cd Kylqo

# 2. (Facultatif) créer le fichier des variables d'environnement
cp .env.example .env      # puis compléter les valeurs si besoin

# 3. Installer et lancer le site
cd site
npm install
npm run dev
```

Ouvrir ensuite <http://localhost:3000> dans le navigateur.

Pour tester la version de production :

```bash
npm run build
npm start
```

## Déployer sur Vercel

Importer le dépôt sur [vercel.com](https://vercel.com), puis dans les réglages
du projet choisir **Root Directory : `site`**. Coller ensuite l'URL obtenue en
haut de ce README.

## Organisation du dépôt

| Fichier / dossier | Rôle |
| --- | --- |
| `site/` | Application Next.js + Tailwind CSS |
| `CLAUDE.md` | Description du projet et règles à respecter |
| `JOURNAL.md` | Journal de bord du projet |
| `CREDITS.md` | Sources des images |
| `.env.example` | Variables d'environnement attendues (sans valeur) |
