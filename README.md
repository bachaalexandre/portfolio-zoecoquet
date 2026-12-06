# La Gazette, portfolio de Zoé Coquet

Le portfolio reprend son portfolio PDF : une gazette en noir et blanc, avec ses rubriques
(présentation, à la une, expériences associatives, stages, photographie, coordonnées).

## Lancer le site

```
npm install
npm run dev
```

## Modifier les contenus

Tout est dans `src/data/` : `articles.ts`, `videos.ts`, `photos.ts`, `projet.ts`, `cv.ts`, `site.ts`.
Les images sont dans `public/images`, le magazine dans `public/mag`, le CV dans `public/cv`.

## Couleurs et polices

En haut de `src/styles/main.css` (`:root`). Polices auto-hébergées : UnifrakturMaguntia (le titre), Playfair Display et Source Serif 4.

## Mouvement

`src/scripts/main.ts` : défilement doux (Lenis), journal qui arrive en tournoyant, barre de menu compacte, photos qui prennent leurs couleurs, bandeau « Édition spéciale » (GSAP).
