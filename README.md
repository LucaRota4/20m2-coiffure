# 20m² Coiffure — site vitrine

Site statique : HTML, CSS et un peu de JavaScript (rendu des prestations, lightbox, apparitions au scroll). Aucun framework, aucun build, aucun suivi, aucun cookie, aucun script tiers.

## Lancer en local
- Double-clic sur `index.html` (tout fonctionne en `file://`), ou
- `python -m http.server 8503` dans ce dossier, puis http://localhost:8503

## Structure
```
index.html, mentions-legales.html, robots.txt, sitemap.xml, favicon.ico
css/style.css      styles (palette en variables :root)
js/main.js         rendu prestations/galerie, lightbox, animations
data/prestations.js  ← prestations et prix
data/galerie.js      ← liste des photos
fonts/             Jost (titres) + Inter (texte), en local
assets/            logo, favicon, og-image, galerie/
```

## Modifier les prestations et les prix
Éditer `data/prestations.js` (catégories, noms, détails, prix). Quand les vrais tarifs sont saisis, mettre `fictif: false` : le bandeau « exemples fictifs » disparaît. « CHF » est ajouté automatiquement aux prix numériques.

## Ajouter des photos
Pour chaque photo, déposer dans `assets/galerie/` quatre fichiers : `nom-400.webp`, `nom-400.jpg` (vignette, ~400 px de large) et `nom-800.webp`, `nom-800.jpg` (agrandissement, ~800 px). Puis ajouter `{ base: "nom", alt: "description" }` dans `data/galerie.js` et retirer les placeholders. Le portrait de la page « À propos » se remplace dans `index.html` (bloc `.cadre`).

## Changer les couleurs
Variables CSS au début de `css/style.css` (`--creme`, `--beige`, `--taupe`, `--chocolat`, `--noir`). Le taupe n'est jamais utilisé pour du texte (contraste insuffisant).

## Remplacer le logo
Remplacer `assets/logo.jpg`. Le logo est un JPG sur fond blanc : `mix-blend-mode: multiply` fait disparaître le blanc sur le beige. Un SVG ou un PNG transparent améliorerait la netteté (et le cadre blanc du pied de page pourrait être supprimé). Régénérer ensuite favicon et `og-image.jpg`.

## Mise en ligne
Hébergement statique au choix (Infomaniak, Netlify, GitHub Pages…) : envoyer le contenu du dossier tel quel. Réserver un nom de domaine en `.ch`. Une fois le domaine connu :
1. remplacer `[DOMAINE]` dans `sitemap.xml` et `robots.txt` ;
2. mettre des URL absolues pour `og:image` (et ajouter `og:url`) dans `index.html` : l'image de partage est la vignette affichée quand le lien est envoyé par WhatsApp, iMessage, etc., et ces services exigent une URL complète ;
3. même chose pour `image` dans le JSON-LD ;
4. compléter les mentions légales (responsable, hébergeur).

## À compléter (placeholders visibles)
`[HORAIRES]`, `[À COMPLÉTER]` (présentation et philosophie), portrait, photos de la galerie, prix (fictifs jusqu'en février 2027), mentions légales (`[NOM DE LA RESPONSABLE]`, `[HÉBERGEUR]`), `[DOMAINE]`. E-mail : non fourni, donc aucune ligne ni formulaire ; si fourni, l'ajouter dans Contact et dans le JSON-LD (`email`).

## Choix faits
- Données en fichiers `.js` (et non `.json`) pour que le site fonctionne aussi en ouvrant `index.html` directement, sans serveur.
- Sans JavaScript, les prestations n'apparaissent pas : un message renvoie vers le téléphone.
- Pas de carte intégrée : simple lien « Itinéraire » vers OpenStreetMap (pas de cookies tiers).
- Lightbox basée sur `<dialog>` (clavier : Échap, flèches ; focus géré par le navigateur).
- Animations discrètes, désactivées avec `prefers-reduced-motion`.
- Mentions légales en `noindex`.
- Vérifié : rendu à 360 px et sur ordinateur, aucune erreur de console. Score Lighthouse non mesuré (Node absent de la machine) : à lancer depuis Chrome (DevTools > Lighthouse) une fois en ligne.
