# Portfolio — Yan Lekeumo

Portfolio professionnel de **Paul Yan Ruissel Lekeumo Kenfack**, ingénieur logiciel fullstack basé à Douala, Cameroun.

Site bilingue (FR / EN) présentant le profil, l'expertise, le parcours et les quatre plateformes en production.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4** (thème défini dans `src/app/globals.css`)
- **Framer Motion** — révélations au défilement, parallaxe, micro-interactions
- **next/font** — Instrument Serif (titres), Schibsted Grotesk (texte), JetBrains Mono (libellés)

## Démarrer

```bash
npm install
npm run dev
```

Le site est servi sur http://localhost:3000.

```bash
npm run build   # build de production
npm start       # servir le build
npm run lint    # vérification ESLint
```

## Structure

```
src/
  app/
    layout.tsx        Polices, métadonnées SEO/OpenGraph, provider de langue
    page.tsx          Assemblage des sections
    globals.css       Design system : couleurs, typographie, grain, animations
  components/
    Nav.tsx           Navigation fixe, bascule FR/EN, menu mobile
    Hero.tsx          Titre animé, carte-badge portrait, bandeau technos
    About.tsx         Chiffres clés, texte de présentation, trois piliers
    Projects.tsx      Les quatre projets, captures en cadre navigateur
    Skills.tsx        Compétences par domaine
    Journey.tsx       Formation et pratique
    Contact.tsx       E-mail, liens, téléchargement du CV
    Footer.tsx
    ui/               Reveal (animations), BrandIcons (GitHub, LinkedIn)
  lib/
    data.ts           Projets, compétences, parcours, contact — bilingue
    i18n.tsx          Dictionnaire FR/EN et contexte de langue
public/
  projects/           Captures des sites (gpi, sophonie, lovessi, insidechina)
  yan.jpeg            Portrait
  CV-...pdf           CV téléchargeable
```

## Modifier le contenu

Tout le contenu éditorial vit dans deux fichiers :

- `src/lib/data.ts` — projets, compétences, parcours, coordonnées
- `src/lib/i18n.tsx` — libellés et textes des sections, en français et en anglais

Chaque champ bilingue suit la forme `{ fr: "...", en: "..." }`.

## Mettre à jour une capture de projet

Remplacer le fichier correspondant dans `public/projects/` (format 16/10 recommandé, 2880 × 1800).

## Déploiement

Déployable tel quel sur Vercel : importer le dépôt, aucune variable d'environnement requise.

Avant la mise en ligne, remplacer `SITE` dans `src/app/layout.tsx` par le domaine définitif
pour que les métadonnées OpenGraph pointent vers la bonne URL.
