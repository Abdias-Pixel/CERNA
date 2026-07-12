# Site CERNA — Next.js

## Démarrer en local
```
npm install
npm run dev
```
Puis ouvrez http://localhost:3000

## Construire pour la production
```
npm run build
npm run start
```

## Déployer
Le moyen le plus simple est Vercel (créateur de Next.js) : connectez ce dossier
à un dépôt GitHub puis importez-le sur vercel.com — déploiement automatique,
gratuit pour ce type de site. Netlify fonctionne aussi.

## Structure
- `app/` — chaque dossier = une page (App Router de Next.js)
  - `page.jsx` → accueil (/)
  - `a-propos/` → /a-propos
  - `recherche/` → /recherche
  - `publications/` → /publications (avec filtre par thème)
  - `adhesion/` → /adhesion (formulaire de candidature)
  - `partenaires/` → /partenaires
  - `contact/` → /contact (formulaire de contact)
- `components/` — Nav, Footer, formulaires, éléments réutilisables
- `app/globals.css` — tous les tokens de design (couleurs, typographie)

## Brancher les formulaires
Les formulaires (adhésion, contact) sont fonctionnels côté interface mais
n'envoient nulle part pour l'instant. Pour les connecter :
1. Créez une route API dans `app/api/adhesion/route.js` (ou un service comme
   Airtable, Google Sheets, Resend pour l'email)
2. Dans `components/MembershipForm.jsx` et `ContactForm.jsx`, remplacez le
   commentaire dans `handleSubmit` par un appel `fetch('/api/adhesion', ...)`
