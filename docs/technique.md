# Technique et publication

Comment le site est construit et publié, et les automatismes à connaître, en résumé. Index : [`CLAUDE.md`](../CLAUDE.md) (le lancement et les vérifications y sont, §2). La description détaillée (architecture, gabarits, données, scripts, intégration continue, procédures, dépannage) est dans [`specifications-techniques.md`](specifications-techniques.md). Le `README.md` fait foi pour les commandes, la structure, les conventions CSS, l'ajout d'un article, le visualiseur de photos et le référencement.

## Jekyll

- Jekyll 4.4 (`Gemfile`), sans thème gem : layouts dans `_layouts/` (`default`, `page`, `article`, `profile`), morceaux partagés dans `_includes/`, styles Sass dans `_sass/` compilés en `/assets/css/styles.css`, scripts dans `assets/js/`.
- Le contenu des pages et des articles est du HTML écrit à la main, sans CMS. Les articles sont des pages ordinaires (`layout: article`) dans `articles/`, pas des posts Jekyll.
- Données : `_config.yml` (e-mail, Instagram, informations de l'entreprise sous `business`), `_data/navigation.yml` (menu, une liste par langue), `_data/translations.yml` (textes d'interface par langue), `_data/offres.yml` (prix, voir [`offre.md`](offre.md)), `_data/etapes.yml` (déroulé « Comment ça se passe ? »).
- Jekyll copie dans le site publié les fichiers `.md` placés à la racine, sauf s'ils sont listés dans `exclude` de `_config.yml`. `CLAUDE.md`, `PASSATION.md` et le dossier `docs/` (cette mémoire) y sont listés : faire de même pour tout nouveau document interne.

## Publication

- Dépôt : `lucathis67/lucathis67.github.io`.
- Déploiement : `.github/workflows/pages.yml` construit les pushes sur `main` et les pull requests vers `main` **et vers `dev`** (construction, html-proofer, refus de `127.0.0.1`), et ne déploie que les pushes sur `main` (vérifié le 15 décembre 2026).
- Flux de branches (depuis le 3 décembre 2026) : travail sur une branche `features/…` créée par Lucas, puis PR `features/…` → `dev`, puis `dev` → `main` (règles détaillées dans [`CLAUDE.md`](../CLAUDE.md), §1).

## Version anglaise

- Anglais britannique (`en_GB`). Pages dans `en/` (`/en/`, `portfolio`, `services`, `about`, `contact`, `legal-notice`, `articles/…` avec des noms anglais), `lang: en` déduit du dossier (`defaults` de `_config.yml`).
- Chaque page anglaise porte le même `ref` que sa version française : le sélecteur FR / EN (`_includes/language-switch.html`, après le bouton Contact sur ordinateur, dans la bande de lin du menu mobile) et les liens `hreflang` (`head.html`, `sitemap.xml`) s'en servent.
- Textes d'interface et menu sous `fr` et `en` dans `_data/translations.yml` et `_data/navigation.yml`, avec les mêmes clés.
- Un nouvel article demande sa traduction (même `ref`, `date`, `publication_order`, champs d'album).
- Les mentions légales anglaises renvoient au texte français, qui fait foi. Voir la section « English version » du README.

## Plugins de construction

- `_plugins/typographie.rb` : typographie fine à la construction (voir [`ton.md`](ton.md)).
- `_plugins/images-webp.rb` : ajoute `srcset` et `sizes` à chaque `<img>` (voir « Images »).
- Redémarrer `jekyll serve` après une modification d'un plugin.

## Images (27 novembre 2026)

- Chaque JPEG de `images/` a ses versions WebP (`photo-800.webp`, `-1600`, `-2400`), faites par `scripts/vignettes.sh` (à lancer pour tout nouvel article ; nécessite `brew install webp`).
- `_plugins/images-webp.rb` ajoute à la construction `srcset` et `sizes` à chaque `<img>` : on continue d'écrire `src="…jpg"`. Le JPEG reste la version de secours et l'image Open Graph.
- Le `src` des pages publiées pointe vers le JPEG d'origine, en pleine taille (vérifié le 9 décembre 2026). Pour que Google Images et Discover montrent les photos en grand, et non en vignette floue, `_includes/head.html` écrit `<meta name="robots" content="max-image-preview:large">` sur toutes les pages, sauf celles qui ont leur propre `robots` (`noindex`). Google recommande des images d'au moins 1200 px de large : 22 JPEG d'origine ne font que 800 px de large (photos verticales surtout) et sont à remplacer par des exports plus grands.
- La visionneuse ouvre le JPEG d'origine en pleine taille (pas de seconde compression pour le grand tirage) et précharge les photos voisines pour que le passage de l'une à l'autre soit immédiat.
- **Qualité de compression WebP : jamais en dessous de 80** (règle de Lucas, 27 novembre 2026 ; voir l'essai écarté dans [`histoire.md`](histoire.md)).
- Première photo de chaque page en `fetchpriority="high"`.
- Versions WebP et `srcset` sur toutes les pages depuis le 27 novembre 2026 (environ 75 % de poids d'images en moins). Au 15 décembre 2026, `images/` pèse environ 100 Mo pour 75 JPEG (dont 54 Mo pour le Schauenberg).

## Données structurées (27 novembre 2026)

- `_includes/schema.html` (appelé par `head.html`) produit le JSON-LD de chaque page : site, entreprise (`ProfessionalService` à zone desservie, sans adresse publiée), Lucas (`Person`), reportage (`BlogPosting`) sur les articles, fil d'Ariane hors accueil et pages `noindex`.
- Les informations de l'entreprise (nom, zones, tarifs) sont sous `business` dans `_config.yml` : les garder identiques à la future fiche Google Business Profile. Le Haut-Rhin a été ajouté aux zones le 10 décembre 2026 (reportages à Pfaffenheim et Illzach), retiré par mégarde le même jour (commit `d5e11d7`) et rétabli le 15 décembre 2026 (Lucas : un reportage à venir citera Mulhouse).
- Langues : Lucas parle français et anglais avec ses clients (décidé le 15 décembre 2026) : `business.languages` (`[fr, en]`) donne `knowsLanguage` de l'entreprise et de Lucas ; `WebSite.inLanguage` liste les langues du site (`fr-FR`, `en-GB`, d'après `_data/translations.yml`).
- Profils (`sameAs`) : Instagram et Pinterest pour l'entreprise et Lucas (Pinterest ajouté le 15 décembre 2026), plus la fiche Google pour l'entreprise.
- Chaque article porte `date:` (AAAA-MM-JJ, date de son premier commit ; plus affichée sur la page depuis le 12 décembre 2026, voir [`charte-graphique.md`](charte-graphique.md), « Étiquettes ») et peut recevoir `last_modified_at:` : repris dans le JSON-LD et en `<lastmod>` dans `sitemap.xml`. À renseigner pour tout nouvel article.
- Page `404.html` en français (`noindex`).

## Avis (14 décembre 2026)

- Les avis de couples sont dans `_data/avis.yml` (texte entier mot pour mot, passage cité, nom affiché, description, année, date de l'accord) et s'affichent sur l'accueil par `_includes/home-review.html` (mise en page : [`charte-graphique.md`](charte-graphique.md), « Accueil »). Un avis ne s'affiche en ligne qu'avec `accord` rempli ; en local (`jekyll serve`), tous s'affichent.
- **Pas de balisage `Review` ni `AggregateRating`** : Google refuse les étoiles aux avis qu'une entreprise affiche sur elle-même (`LocalBusiness`, `Organization`) et interdit de reprendre des avis publiés ailleurs ([règles des extraits d'avis](https://developers.google.com/search/docs/advanced/structured-data/review-snippet)). Seul le lien de la fiche Google (`fiche_google`) est ajouté au `sameAs` de l'entreprise. Les étoiles restent celles de la fiche, dans Google et Maps.
- Ne jamais offrir de contrepartie contre un avis (règles des contenus de Google Maps, voir [`offre.md`](offre.md)).

## Favicon (27 novembre 2026)

« L » ivoire sur charbon en Cormorant Garamond (`favicon.ico`, `apple-touch-icon.png`, `site.webmanifest` à la racine, autres tailles dans `assets/icons/`, liens dans `head.html`).

## Polices

Polices auto-hébergées en WOFF2 variables, réduites aux caractères latins (`assets/css/fonts.css`, depuis le 27 novembre 2026) ; les TTF d'origine restent à côté, non chargés. EB Garamond et Source Sans 3 sont préchargées dans `head.html` ; Cormorant Garamond est déclarée mais plus affichée depuis le 14 décembre 2026.

## Points de synchronisation CSS / JavaScript

- La limite mobile de 800 px (`_sass/_breakpoints.scss`) doit rester alignée avec `assets/js/photo-viewer.js`.
- Celle de 1200 px (menu à bouton) avec `NAV_HAMBURGER_QUERY` dans `assets/js/script.js`.
