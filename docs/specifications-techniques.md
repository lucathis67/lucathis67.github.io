# Spécifications techniques du site lucathis.art

Document de référence pour intervenir seul sur le site : architecture, chaîne de construction, gabarits, données, version anglaise, styles, scripts, images, référencement, intégration continue, Git, procédures courantes et dépannage. Rédigé le 15 décembre 2026 d'après le code de `dev` (commit `01e5b4b`, qui contient en plus de `main` les avis de couples).

Ce document décrit **comment le site fonctionne**. Il renvoie, sans les recopier, aux autres documents :

| Sujet | Document qui fait foi |
|---|---|
| Règles de travail, priorités, questions ouvertes | [`CLAUDE.md`](../CLAUDE.md) |
| Commandes pas à pas, tableau des champs d'un article, conventions CSS (en anglais) | [`README.md`](../README.md) |
| Valeurs de design (couleurs, polices, grille, page par page) | [`charte-graphique.md`](charte-graphique.md) |
| Prix, formules, faits sur les prestations | [`offre.md`](offre.md) |
| Voix, typographie française, traduction | [`ton.md`](ton.md) |
| Choix passés, code supprimé, pistes écartées | [`histoire.md`](histoire.md) |
| Résumé court des automatismes (images, données structurées, polices) | [`technique.md`](technique.md) |

En cas de désaccord entre ce document et le code, **le code a raison** : corriger le document. Les écarts relevés en le rédigeant sont listés à la fin (§ 18).

---

## 1. Vue d'ensemble

- **Site statique** généré par **Jekyll 4.4**, hébergé sur **GitHub Pages**, publié par **GitHub Actions**, domaine `www.lucathis.art` (fichier `CNAME`).
- **Aucun serveur, aucune base de données, aucun CMS, aucun npm, aucun framework JavaScript.** Pas de thème gem : layouts, includes, Sass et JavaScript sont dans le dépôt.
- Le contenu des pages et des reportages est du **HTML écrit à la main** dans des fichiers Jekyll (front matter YAML + corps HTML/Liquid). Les reportages sont des **pages** (`layout: article`), pas des posts Jekyll (`_posts/` n'existe pas).
- Les **réglages éditoriaux** (reportages mis en avant, ordre du portfolio, prix, déroulé, textes d'interface, avis) sont dans `_data/*.yml` : on les change sans toucher au HTML.
- Deux **plugins Ruby maison** (`_plugins/`) retouchent le HTML produit : typographie française et `srcset` WebP.
- **Bilingue** : français à la racine, anglais britannique dans `en/`, appariés par la clé `ref` du front matter.

Chaîne complète :

```
sources (HTML + Liquid, _data/*.yml, _sass/*.scss, images/)
   │  jekyll build
   ├─ Liquid : pages → layout → default.html (+ includes)
   ├─ Sass : assets/css/styles.scss → /assets/css/styles.css
   ├─ hooks post_render : images-webp.rb (srcset/sizes) puis typographie.rb
   └─ copie des fichiers statiques (images, polices, JS, icônes)
_site/  ──►  GitHub Actions (build + html-proofer)  ──►  GitHub Pages (main uniquement)
```

## 2. Environnement et outillage

| Outil | Version / remarque |
|---|---|
| Ruby | CI : 3.3 (`ruby/setup-ruby`). En local : Ruby récent (4.0 vérifié sur le Mac ; 3.3 fonctionne aussi). |
| Bundler | `Gemfile.lock` généré par Bundler 4.0.x. Gems installées dans `vendor/bundle` (ignoré par Git). |
| Gems directes | `jekyll ~> 4.4`, `webrick ~> 1.9` (serveur local, retiré de Ruby standard). Sass via `jekyll-sass-converter` (dépendance de Jekyll, Dart Sass embarqué via `sass-embedded`/`google-protobuf`). |
| `cwebp` | Création des WebP (`brew install webp`). |
| `sips` | Lecture de la largeur des JPEG dans `scripts/vignettes.sh`. **Fourni par macOS seulement** : le script ne tourne pas tel quel sous Linux. |

Installation, aperçu, aperçu sur téléphone, `--baseurl` : voir le README, « Setup » et « Preview and build ». À retenir :

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --livereload            # http://127.0.0.1:4000
JEKYLL_ENV=production bundle exec jekyll build   # comme la CI
```

`jekyll serve` tourne en environnement `development` : cela change l'affichage des avis (§ 7.8). Redémarrer le serveur après une modification de `_config.yml` ou de `_plugins/` ; les `_data/*.yml`, layouts, includes et Sass sont relus à chaud.

## 3. Arborescence

```
.
├── _config.yml              Configuration Jekyll + données de l'entreprise (§ 4)
├── Gemfile, Gemfile.lock    Dépendances Ruby
├── CNAME                    www.lucathis.art (copié dans _site)
├── .github/workflows/pages.yml   Build, contrôles et déploiement (§ 14)
├── .claude/skills/relecture-lucathis/   Skill de relecture (outillage Claude, hors site)
├── CLAUDE.md, README.md, PASSATION.md, docs/   Documentation (exclue du site)
├── _design/palettes.json    Variantes de palette sauvegardées (non publié : dossier à underscore)
├── _data/                   Données éditoriales (§ 7)
│   ├── accueil.yml          Reportages de l'accueil
│   ├── portfolio.yml        Présentation et sélection du Portfolio
│   ├── navigation.yml       Menu (fr, en)
│   ├── translations.yml     Textes d'interface (fr, en)
│   ├── offres.yml           Formules et prix (fr, en)
│   ├── etapes.yml           Déroulé en quatre étapes (fr, en)
│   └── avis.yml             Avis de couples
├── _layouts/                default, page, article, profile (§ 6.1)
├── _includes/               Morceaux réutilisables (§ 6.2)
├── _plugins/                images-webp.rb, typographie.rb (§ 5)
├── _sass/                   Modules Sass (§ 9)
├── assets/
│   ├── css/styles.scss      Point d'entrée Sass ; fonts.css (@font-face)
│   ├── js/script.js         Scripts de toutes les pages (§ 10.1)
│   ├── js/photo-viewer.js   Visionneuse, articles seulement (§ 10.2)
│   ├── fonts/               EB Garamond, Source Sans 3, Cormorant Garamond (WOFF2 + TTF d'origine + OFL)
│   ├── icons/               favicon SVG/PNG, icônes du manifeste
│   └── textures/            Lin (AVIF/WebP), papier (SVG)
├── images/<reportage>/      JPEG d'origine + versions WebP (§ 11)
├── index.html, portfolio.html, prestations.html, a-propos.html, contact.html, mentions-legales.html
├── articles/*.html          Reportages français
├── en/                      Version anglaise (même structure, noms anglais)
├── articles.html, archives.html   Redirections d'anciennes adresses (noindex)
├── 404.html                 Page d'erreur (noindex)
├── sitemap.xml, robots.txt  Générés par Liquid (§ 12)
├── favicon.ico, apple-touch-icon.png, site.webmanifest
├── templates/article.html   Modèle de reportage (exclu du site)
├── scripts/vignettes.sh     Génération des WebP (exclu du site)
└── _site/, .jekyll-cache/, vendor/, .bundle/   Générés ou locaux, ignorés par Git
```

## 4. Configuration (`_config.yml`)

| Clé | Rôle | Lue par |
|---|---|---|
| `title` | Nom du site (« Lucas Mathis Art ») | `<title>` par défaut, `og:site_name`, JSON-LD, visionneuse |
| `og_image` | Image de partage par défaut | `head.html`, `schema.html` |
| `url`, `baseurl` | `https://www.lucathis.art`, vide | `absolute_url` / `relative_url` partout |
| `lang` | `fr`, langue par défaut et `x-default` | partout |
| `email`, `instagram_url`, `instagram_handle`, `pinterest_url` | Coordonnées | en-tête (menu mobile), pied de page, Contact, JSON-LD |
| `business.*` | Entreprise pour le JSON-LD : `name`, `founder`, `job_title`, `portrait`, `price_range`, `area_served[]` (`type` City / AdministrativeArea, `name`), `offers[]` (`name`, `price`, `url`) | `schema.html` |
| `exclude` | Fichiers non publiés : Gemfile*, vendor, README, CLAUDE, PASSATION, docs, work, scripts, templates, .bundle | Jekyll |
| `defaults` | `lang: fr` partout, `lang: en` sous `en/` | Jekyll |

Règles :

- `business` doit rester **identique à la fiche Google Business Profile** (nom, e-mail, zones).
- `business.offers` répète les prix de `_data/offres.yml` : les deux sont à changer ensemble (§ 16.6).
- Tout nouveau document interne à la racine (`.md`, dossier de travail) doit être ajouté à `exclude`, sinon Jekyll le publie.
- Les fichiers et dossiers commençant par `_` ou `.` ne sont pas publiés (convention Jekyll).

## 5. Construction et plugins

### 5.1 Ordre de rendu

1. Jekyll lit `_config.yml`, `_data/`, les pages (tout fichier avec front matter hors dossiers exclus).
2. Chaque page est rendue en Liquid, puis enveloppée par son layout (chaîne `article` → `default`, etc.).
3. `assets/css/styles.scss` (front matter vide `---`) est compilé en `/assets/css/styles.css`.
4. Hooks `post_render` sur chaque page HTML, dans l'ordre de chargement des plugins (alphabétique) : `images-webp.rb`, puis `typographie.rb`.
5. Les fichiers sans front matter (images, polices, JS…) sont copiés tels quels.

### 5.2 `_plugins/typographie.rb`

Retouche le texte **après** rendu, sans toucher aux sources :

- partout : apostrophe droite entre deux lettres (`'`, `&#39;`, `&#x27;`, `&apos;`) → `’` ;
- pages françaises (`lang` commence par `fr`) : une espace déjà tapée avant `; ! ? »` devient une espace fine insécable (U+202F), après `«` aussi ; une espace avant `:` devient insécable (U+00A0). **Rien n'est ajouté là où il n'y a pas d'espace.**
- Ignorés : le contenu de `<script>`, `<style>`, `<pre>`, `<code>`, `<textarea>`, les commentaires HTML. Dans les balises, seuls `alt`, `title`, `aria-label`, `content`, `placeholder` sont traités.

Conséquence : écrire les guillemets « » et les capitales accentuées soi-même ; ne pas mettre de texte destiné à l'affichage dans un attribut non traité (`data-*`) en comptant sur le plugin — c'est pourquoi les libellés passés au JS par `data-*` viennent de `translations.yml` déjà typographiés.

### 5.3 `_plugins/images-webp.rb`

Pour chaque `<img>` dont le `src` est un JPEG sous `/images/` **sans** `srcset` :

1. cherche sur disque les fichiers `<nom>-<largeur>.webp` voisins (créés par `scripts/vignettes.sh`) ;
2. ajoute `srcset` (WebP triés par largeur) ;
3. ajoute `sizes` si absent, déduit de la **classe** de l'image ou de son ancêtre le plus proche qui figure dans la table `SIZES` (ex. `photo-row` à 2 images → `(max-width: 800px) 100vw, (max-width: 1200px) 50vw, 600px`). Défaut : `(max-width: 1200px) 100vw, 1200px`.

Le `src` reste le JPEG : secours, image Open Graph, et fichier ouvert en grand par la visionneuse. Une image qui a déjà un `srcset` (couverture de l'accueil en `<picture>`) n'est pas touchée. **Un nouveau bloc qui affiche des photos à une largeur particulière doit soit recevoir une entrée dans `SIZES`, soit porter son propre attribut `sizes`** (c'est ce que font `portfolio-card.html`, `portfolio-journal-story.html`, `portfolio-story.html`).

Le cache des variantes est vidé à chaque construction (`pre_render`) : de nouveaux WebP sont pris en compte sans redémarrer, mais un plugin modifié demande un redémarrage.

## 6. Gabarits

### 6.1 Layouts

| Layout | Hérite de | Contenu | Utilisé par |
|---|---|---|---|
| `default` | — | `<html lang>`, `head.html`, lien d'évitement, `header.html`, `<main id="contenu" class="{{ page.main_class }}">`, `footer.html`, `script.js` ; `photo-viewer.js` (defer) **seulement** si `layout: article` | accueil, Portfolio, Prestations (directement) |
| `page` | default | H1 `.page-title` depuis `heading`, puis le contenu | mentions légales, 404 |
| `profile` | default | Contenu seul (la page compose son ouverture) | À propos, Contact |
| `article` | default | Ouverture « page d'album » (si `opening_image`), H1, chapô, `.reportage-content`, ornement de fin, `article-navigation.html`, `contact-invitation.html`, `photo-viewer.html` | `articles/*`, `en/articles/*` |

Ouverture d'un article : horizontale par défaut (`.reportage-opening-wide`, image `.reportage-opening-image`) ; `opening_portrait: true` → `.album-opening` avec image `.album-portrait`. Sans `opening_image` : titre seul (`.reportage-heading`), sans numérotation des chapitres.

### 6.2 Includes

Les includes lisent la langue par `{% assign t = site.data.translations[page.lang] | default: site.data.translations[site.lang] %}`.

| Include | Paramètres | Rôle / appelé par |
|---|---|---|
| `head.html` | — | Méta, canonique, hreflang, icônes, préchargement des polices, CSS, Open Graph, Twitter, puis `schema.html` |
| `schema.html` | — | JSON-LD (§ 12.3) |
| `header.html` | — | En-tête fixe ; transmet au JS les libellés du menu par `data-menu-*` ; petit script en ligne qui mesure et fixe l'en-tête avant le premier affichage |
| `navigation.html` | — | Deux listes (`nav-start`, `nav-end` selon `side: end`), lien courant (`aria-current`), « Portfolio » actif sur les articles, sélecteur de langue en fin de liste |
| `language-switch.html` | — | Lien vers la page de même `ref` dans l'autre langue, sinon vers l'accueil de cette langue |
| `footer.html` | — | Marque, `t.footer_text`, e-mail, Instagram, Pinterest, mentions légales (année remplie par JS) |
| `home-cover.html` | `image`, `image_alt`, `image_width`, `image_height`, `image_mobile`, `caption`, `caption_url`, `lede`, `cta`, `more`, `more_url`, `text_side` | Couverture de l'accueil ; `<picture>` : WebP `-400`/`-800` de `image_mobile` sous 800 px |
| `article-card.html` | `image`, `alt`, `width`, `height`, `title`, `url`, `link`, `compact`, `standfirst`, `body`, `label`, `loading`, `fetchpriority` | Cartes de l'accueil (`compact=true`) |
| `portfolio-selection.html` | `lang` | **Logique** : calcule `portfolio_main`, `portfolio_side`, `portfolio_stories` (§ 7.2). Pas de HTML |
| `portfolio-journal-story.html` | `article`, `main`, `eager` | Portfolio `journal` |
| `portfolio-card.html` | `article`, `eager` | Portfolio `cartes` |
| `portfolio-story.html` | `article`, `wide`, `eager` | Portfolio `magazine` |
| `article-navigation.html` | — | Reportages précédent / suivant (ordre de la sélection, en boucle dès 3 reportages) + lien Portfolio |
| `contact-invitation.html` | — | Bloc « Faisons connaissance » (textes `t.invitation_*`) |
| `price-menu.html` | `home`, `part` (`mariage` / `seances`) | Tarifs « menu » depuis `offres.yml` |
| `price-launch.html` | — | Encart des tarifs de première saison (formules avec `launch_price`) |
| `steps.html` | — | Déroulé depuis `etapes.yml` (Prestations, Contact) |
| `photo-viewer.html` | — | `<dialog>` de la visionneuse, libellés en `data-label-*` |
| `gallery-arrow.html` | `direction` | Flèches SVG de la visionneuse |
| `ornament.html` | `type` | Double filet SVG de fin d'article |
| `image.html` | `src`, `alt`, `width`, `height`, `class`, `loading`, `fetchpriority`, `sizes`, `srcset` | Écrit un `<img>` (`loading="lazy"` par défaut) |
| `home-review.html` | — | Avis de couples sur l'accueil (§ 7.8) |

Piège Liquid : les variables assignées dans un include **restent définies** après lui (c'est voulu pour `portfolio-selection.html`, mais attention aux noms génériques comme `t`, `entry`, `story`).

### 6.3 Pages

| Page FR | Page EN | `ref` | Layout | `main_class` |
|---|---|---|---|---|
| `index.html` → `/` | `en/index.html` → `/en/` | `accueil` | default (`home_cover: true`) | `landing-page` |
| `portfolio.html` | `en/portfolio.html` | `portfolio` | default | — |
| `prestations.html` | `en/services.html` | `prestations` | default | `services-page` |
| `a-propos.html` | `en/about.html` | `a-propos` | profile | `album-page` |
| `contact.html` | `en/contact.html` | `contact` | profile | `contact-page` |
| `mentions-legales.html` | `en/legal-notice.html` | `mentions-legales` | page (`noindex`) | — |
| `articles/<slug>.html` | `en/articles/<english-slug>.html` | slug français | article | — |
| `404.html` | — | — | page (`noindex`) | — |
| `articles.html`, `archives.html` | — | — | `null` (redirections `meta refresh`, `noindex`) | — |

Le H1 de l'accueil est `t.subtitle` (« Photographe de mariage »), écrit par `home-cover.html`. Une page d'accueil **sans** `home_cover: true` retrouverait l'en-tête en grand format avec sous-titre (ancien comportement, encore géré par `header.html` et `script.js`).

## 7. Modèle de données

### 7.1 Front matter

Commun à toutes les pages :

| Champ | Rôle |
|---|---|
| `layout`, `permalink` | Gabarit, adresse publique (**ne jamais changer une adresse publiée**, sinon prévoir une redirection) |
| `ref` | Identifiant partagé FR/EN (sélecteur, hreflang, sitemap, sélection des reportages) |
| `title` | `<title>` (« … \| Lucas Mathis Art ») |
| `heading` | H1 visible (layouts `page`, `article`), nom dans le fil d'Ariane |
| `description` | Méta-description (sinon `t.description`) |
| `main_class` | Classe du `<main>` |
| `robots` | Ex. `noindex` : remplace `max-image-preview:large` et retire la page du sitemap et du fil d'Ariane |
| `og_title`, `og_description`, `og_image`, `og_image_alt`, `og_type` | Surcharges du partage |
| `home_cover` | `true` sur l'accueil : en-tête fin, classes `has-cover is-at-cover` |

Reportages (`layout: article`) — le tableau détaillé est dans le README, « Articles ». Chaînes de repli :

| Usage | Champ principal | Repli |
|---|---|---|
| Image de partage (OG, Twitter) | `og_image` | `cover_image` → `site.og_image` |
| Image du JSON-LD `BlogPosting` | `cover_image` | `og_image` → `site.og_image` |
| Carte verticale (accueil, Portfolio `cartes`) | `card_image`, `card_alt` | `cover_image`, `cover_alt` (Portfolio seulement ; l'accueil n'a pas de repli) |
| Carte horizontale (Portfolio `journal`) | `wide_image`, `wide_alt`, `wide_link` | `cover_image`, `cover_alt`, `t.portfolio_read` |
| Liens précédent / suivant | `cover_image` | pas d'image |
| Portfolio `magazine` | `cover_image` | pas d'image |
| Couverture de l'accueil | `home_cover_image` (+ `_alt`, `_width`, `_height`) | `cover_image`, 1600 × 1067 |
| Couverture, téléphone | `home_cover_image_mobile` | `card_image` |
| Lien de la couverture | `home_cover_link` | `t.home_cover_more` |
| Titre partout | `heading` | `title` |

Autres champs : `publication_order` (entier unique, plus grand = plus récent : tri quand les listes de `portfolio.yml` sont vides), `date` (AAAA-MM-JJ, JSON-LD `datePublished` et `<lastmod>`), `last_modified_at` (prioritaire pour `<lastmod>`, JSON-LD `dateModified`), `category` (JSON-LD `articleSection`), `location` (plus affiché depuis le 12 décembre 2026, conservé), `chapeau`, `opening_*`.

Dimensions codées en dur : les includes de cartes écrivent `width="800" height="1200"` (verticale) ou `width="1600" height="1067"` (horizontale) quel que soit le fichier ; le CSS recadre (`object-fit`). Ces attributs servent à réserver la place (pas de décalage de mise en page), pas à dimensionner.

### 7.2 `_data/portfolio.yml` et `_includes/portfolio-selection.html`

```yaml
presentation: journal        # journal | cartes | magazine
journal_une: [ref, …]        # grande colonne (journal) ; en tête ailleurs
journal_side: [ref, …]       # colonne étroite (journal) ; à la suite ailleurs
```

Algorithme : prendre les pages `layout: article` de la langue demandée, triées par `publication_order` décroissant ; si au moins une liste est remplie, garder **uniquement** les `ref` listés, dans l'ordre des listes (`journal_une` puis `journal_side`) ; sinon tous, les deux plus récents en `portfolio_main`. Un `ref` inconnu est ignoré silencieusement. La même sélection pilote les liens précédent / suivant des articles : **un reportage absent des listes n'a pas de voisins** (il n'apparaît dans aucune série et ses propres liens sont vides).

`magazine` : rythme une pleine largeur + deux demi-largeurs ; un reportage seul en fin de paire prend la pleine largeur.

### 7.3 `_data/accueil.yml`

```yaml
couverture: <ref>      # reportage de la couverture
cartes: [ref, ref, ref]  # cartes sous la couverture, dans l'ordre
```

Lu par `index.html` et `en/index.html` (filtre sur la langue de la page). Si le `ref` de la couverture n'existe pas dans la langue, la couverture sort vide (pas d'erreur de construction) : vérifier visuellement. Le texte d'introduction (`lede`) et le bouton (`cta`) sont écrits dans `index.html`, pas dans les données.

### 7.4 `_data/navigation.yml`

Une liste par langue : `title`, `url`, `side: end` (à droite du titre centré), `cta: true` (bouton). Le premier élément sert de premier maillon du fil d'Ariane JSON-LD.

### 7.5 `_data/translations.yml`

Une clé de premier niveau par langue (`fr`, `en`) ; **mêmes clés dans les deux**. Le nombre de langues pilote l'affichage du sélecteur (`site.data.translations.size > 1`) et la liste des langues du sélecteur. Familles de clés :

- identité : `locale` (`fr_FR`, `en_GB` → `og:locale`, `inLanguage`), `language_name`, `language_switch_*` ;
- textes par défaut : `description`, `og_image_alt`, `subtitle` (H1 de l'accueil) ;
- navigation et accessibilité : `nav_label`, `skip_link`, `new_tab`, `menu_*` ;
- adresses par langue : `legal_url`, `contact_url`, `portfolio_url` ;
- blocs : `footer_text` et `invitation_text` (HTML autorisé, non échappé), `invitation_*`, `story_*`, `portfolio_read`, `home_cover_more`, `reviews_*` ;
- visionneuse : `viewer_*` (`{n}` et `{total}` remplacés par le JS).

### 7.6 `_data/offres.yml`

Par langue : `collections[]` (`name`, `hours`, `price`, `launch_price` facultatif, `moments_text`, `included` facultatif, `covers`), séances (`session_name`, `session_price`, `session_line`, `session_details`), rubriques (`menu_wedding`, `menu_sessions`) et première saison (`launch_home`, `launch_at`, `launch_extra`, `launch_instead`). Les prix sont des **chaînes déjà formatées** (`"1 100 €"`, `"€1,100"`) : pas de calcul. Faits et décisions : [`offre.md`](offre.md).

### 7.7 `_data/etapes.yml`

Par langue, liste de `title` / `text` (HTML autorisé). Rendu par `steps.html` sur Prestations et Contact.

### 7.8 `_data/avis.yml`

`fiche_google` (URL, ajoutée au `sameAs` du JSON-LD) et `avis[]` : `couple.{fr,en}`, `prestation`, `reportage`, `description`, `annee`, `texte.{fr,en}` (mot pour mot), `extrait.{fr,en}` (facultatif), `accueil` (bool), `accord` (date). Règles de `home-review.html` :

- **en production, seuls les avis avec `accord` rempli s'affichent ; en développement (`jekyll serve`), tous** — un avis sans accord est donc visible en local et absent en ligne ;
- 0 avis : rien ; 1–2 : une citation (celle marquée `accueil: true`, sinon la première) ; 3 et plus : rangée des trois premiers ;
- **aucun balisage `Review` / `AggregateRating`** (règles Google, voir [`technique.md`](technique.md), « Avis »).

## 8. Version anglaise

Mécanique :

1. `defaults` de `_config.yml` : tout fichier sous `en/` reçoit `lang: en`, le reste `lang: fr`.
2. Chaque page anglaise porte le **même `ref`** que la française. Liens hreflang (`head.html`, `sitemap.xml`) : une entrée par page de même `ref`, plus `x-default` vers la française. Il faut au moins deux pages de même `ref` pour que les liens soient écrits.
3. Le sélecteur FR / EN cherche la page de même `ref` dans l'autre langue ; à défaut, il renvoie à l'accueil de cette langue (`/` ou `/en/`).
4. Accueil de la langue : `/` pour `site.lang`, `/<lang>/` sinon (en-tête, pied de page, sélecteur).
5. Textes d'interface et menu : `translations.yml`, `navigation.yml` ; contenus structurés : `offres.yml`, `etapes.yml`, `avis.yml` (sous-clés `fr`/`en`).
6. Listes de reportages (accueil, Portfolio, navigation d'article) filtrées sur la langue de la page.
7. Typographie française appliquée seulement aux pages `fr` ; apostrophe typographique partout.
8. Le JSON-LD `WebSite` déclare `inLanguage: fr-FR` sur toutes les pages ; `BlogPosting` prend la langue de la page.

Les pages anglaises répètent la structure HTML des françaises (pas de gabarit partagé pour les pages hors articles) : **toute modification de structure d'une page française se reporte à la main dans sa jumelle**. Les URL anglaises sont en anglais (`services.html`, `about.html`, `legal-notice.html`, slugs d'articles traduits). Les mentions légales anglaises renvoient au texte français, qui fait foi.

Ajouter une langue (non prévu à ce jour) : une clé dans `translations.yml`, `navigation.yml`, `offres.yml`, `etapes.yml`, un bloc `defaults` pour le dossier, les pages traduites ; `schema.html` (`inLanguage` du `WebSite`, `knowsLanguage`) est à revoir.

## 9. Styles

- Point d'entrée : `assets/css/styles.scss` (front matter vide obligatoire), qui `@use` les modules de `_sass/` **dans l'ordre de la cascade** : fondations (`fonts.css`, `tokens`, `base`), composants, puis surcharges (`motion`, `type-mobile`, `page-top`, `title-fonts`). Ajouter un module = un `@use` à la bonne place. Ne jamais créer de `styles.css` à côté.
- `fonts.css` : `@font-face` des polices locales en WOFF2 (sous-ensembles latins, variables), polices de repli métriques (`… fallback`, `size-adjust`) pour éviter les décalages au chargement. Préchargées dans `head.html` : Source Sans 3 et EB Garamond romain.
- `_tokens.scss` : propriétés personnalisées CSS (`--color-*`, `--font-*`, `--space-*`, `--type-*`, `--weight-*`, `--grid-gutter`, `--reading-width`, `--layout-max-width`), redéfinies sur téléphone et tablette. Taille racine 106,25 % (17 px). Valeurs et règles : [`charte-graphique.md`](charte-graphique.md).
- `_breakpoints.scss` : variables Sass `$mobile-max: 800px`, `$tablet-max: 1400px`, `$nav-hamburger-max: 1200px` et mixins `mobile`, `above-mobile`, `tablet-only`, `tablet-and-below`, `desktop`, `nav-hamburger`. Utiliser les mixins (`@include bp.mobile { … }`), jamais de valeurs brutes.
- Rôle de chaque module : README, « Styling system ».

### Contrats CSS ↔ JavaScript

Les seuils sont dupliqués (les media queries ne peuvent pas lire une variable Sass) :

| Valeur | Sass | JavaScript |
|---|---|---|
| 800 px (téléphone) | `$mobile-max` | `photo-viewer.js` : `matchMedia('(max-width: 800px)')` ; `images-webp.rb` : `SIZES` ; `home-cover.html` : `<source media>` |
| 1200 px (menu à bouton) | `$nav-hamburger-max` | `script.js` : `NAV_HAMBURGER_QUERY` |

Classes d'état posées par le JS (à ne pas renommer d'un seul côté) : en-tête `is-measuring`, `is-fixed`, `is-condensed`, `is-full`, `has-cover`, `is-at-cover`, `has-mobile-menu` ; menu `menu-open`, `is-closing`, `is-leaving`, `pointer-open` ; `<html>` `is-pointer` (anneaux de focus), `is-near-end` (rebond Safari) ; cartes du Portfolio `is-open` ; visionneuse `photo-viewer-open`, `photo-viewer-transition`, `photo-viewer-trigger`, `is-opening`, `is-closing`, `is-quiet`, `is-room`, `is-incoming`. Propriétés écrites par le JS : `--masthead-height`, `--masthead-thin-height`, `--masthead-title-gap-full`, `--menu-brand-offset`, `--menu-brand-size`, `--menu-heading-height`.

## 10. JavaScript

JavaScript « vanille », sans dépendance ni étape de construction, chargé tel quel. Le site reste lisible sans JS (menu en liens, FAQ en `<details>` natifs, photos sans visionneuse).

### 10.1 `assets/js/script.js` (toutes les pages)

Lancé au `DOMContentLoaded` (`initialize()`), dans cet ordre :

| Fonction | Rôle |
|---|---|
| `initializeFocusRings` | `is-pointer` sur `<html>` au toucher / clic, retiré à la première touche du clavier |
| `initializeFaq` | Ouverture et fermeture animées des `<details>` de la FAQ (natif si mouvement réduit) |
| `initializeSite` | Année du copyright ; construit le **menu mobile** (`<dialog>` créé en JS, libellés lus dans les `data-menu-*` de l'en-tête), déplace le sélecteur de langue dans la bande de lin, animation de sortie avant de suivre un lien, piège du focus |
| `initializeMasthead` | En-tête fixe ; mesure des hauteurs, version pleine ou fine selon le défilement (deux seuils pour éviter le battement) |
| `initializeHeaderRule` | Sur l'accueil à couverture : `is-at-cover` tant que la couverture n'a pas défilé, l'en-tête n'a pas de filet |
| `initializeOverscroll` | `is-near-end` passé la moitié de la page, pour que le rebond de Safari montre du lin |
| `initializePortfolioCards` | Présentation `cartes` : au toucher, un premier tap montre le chapô, le second ouvre |

`onScrollFrame(update)` limite les calculs de défilement à une fois par image. Le script en ligne de `header.html` fait une première mesure avant l'affichage (évite un saut de l'en-tête dans Firefox et Safari).

### 10.2 `assets/js/photo-viewer.js` (articles)

Chargé seulement par les pages `layout: article`. Fonctionnement :

- photos prises en compte : `img` de `.reportage-opening` et `.reportage-content`, sauf `[data-no-viewer]` et celles placées dans un lien ou un bouton ; ordre = ordre de lecture ;
- fichier ouvert : `data-viewer-src` s'il existe, sinon le `src` (le JPEG d'origine) ; les voisines sont préchargées ;
- commandes : flèches gauche / droite, Début / Fin, Échap, glissement au doigt, boutons ; compteur animé ; mode calme (commandes masquées quand la souris ne bouge pas) ;
- vue d'ensemble « mur » (ordinateur et tablette seulement) avec curseur de taille ; les tirages ne sont chargés qu'à la première ouverture du mur, en choisissant la version WebP adaptée ;
- sous 800 px : même visionneuse, sans le mur ;
- respect de `prefers-reduced-motion` ; libellés lus dans les `data-label-*` du `<dialog>`.

## 11. Images

- Rangement : `images/<dossier-du-reportage>/<nom>.jpg` (`infos/`, `contact/`, `signature/` pour les pages). Noms en minuscules, sans espaces ni accents.
- `sh scripts/vignettes.sh` (depuis la racine, sur le Mac) écrit à côté de chaque JPEG `-400`, `-800`, `-1600`, `-2400.webp` (seulement les largeurs que l'original atteint, plus sa propre largeur si elle tombe entre deux), en qualité 80, profil ICC gardé. Les WebP existants ne sont **pas** refaits : pour une photo retouchée, supprimer ses WebP puis relancer.
- Règles : **qualité WebP jamais sous 80** (Lucas) ; originaux d'au moins 1200 px de large (Google Images) et 2400 px pour une couverture d'accueil ; `width`, `height` et un `alt` précis sur chaque `<img>` ; première photo de la page en `loading="eager" fetchpriority="high"`, les autres en `lazy`.
- La photo verticale de la couverture sur téléphone (`home_cover_image_mobile`) **doit** avoir ses `-400.webp` et `-800.webp` : `home-cover.html` les cite en dur, sans vérification.
- Poids au 15 décembre 2026 : `images/` ≈ 100 Mo, 75 JPEG (dont 54 Mo pour le Schauenberg). Le dépôt Git grossit avec chaque photo : pas de photos inutiles, pas de doublons.
- Les JPEG restent l'image Open Graph : les réseaux sociaux attendent un JPEG.

## 12. Référencement et partage

### 12.1 `head.html`

`<title>` = `title` ; `description` ; `robots` = `page.robots` ou `max-image-preview:large` ; canonique = URL absolue de la page ; hreflang (§ 8) ; icônes et manifeste ; préchargements ; feuille de style ; Open Graph (`og:type` = `article` pour les reportages, sinon `website` ; surchargeable par `og_type`) et Twitter `summary_large_image` avec les replis du § 7.1.

### 12.2 `sitemap.xml` et `robots.txt`

Générés par Liquid. Le sitemap liste toutes les pages qui ont un layout (hors `null`) et pas `noindex`, avec leurs alternatives hreflang et `<lastmod>` (`last_modified_at`, sinon `date`). `robots.txt` autorise tout et cite le sitemap.

### 12.3 JSON-LD (`schema.html`)

Un `@graph` par page : `WebSite` (`#site`), `ProfessionalService` (`#entreprise` : zones desservies, offres avec prix minimum en EUR, Instagram et fiche Google (`avis.yml`) en `sameAs`, sans adresse publiée), `Person` (`#lucas`), `BlogPosting` (`#reportage`) sur les articles, `BreadcrumbList` hors accueil et pages `noindex` (Accueil › Portfolio › reportage, ou Accueil › page avec le nom du menu). Contrôler avec le [test des résultats enrichis](https://search.google.com/test/rich-results) après une modification.

### 12.4 Redirections et erreurs

GitHub Pages ne permet pas de redirections serveur : les anciennes adresses sont des pages `layout: null` avec `meta refresh`, `canonical` et `noindex` (`articles.html`, `archives.html`). `404.html` est servie par GitHub Pages pour toute adresse inconnue.

## 13. Accessibilité (contraintes techniques)

Lien d'évitement vers `#contenu` ; un seul H1 par page ; libellés ARIA et textes pour lecteurs d'écran dans `translations.yml` (dont `new_tab` sur les liens externes, marqués `↗`) ; anneaux de focus au clavier ; `prefers-reduced-motion` respecté par le CSS (`_motion.scss`) et le JS ; menu mobile et visionneuse en `<dialog>` avec focus piégé ; étiquettes en capitales d'au moins 0,72 rem ; couleur secondaire `--color-linen-ink` à 4,74:1 sur le papier.

## 14. Intégration continue et déploiement

`.github/workflows/pages.yml` (source GitHub Pages : « GitHub Actions ») :

| Déclencheur | Build + contrôles | Déploiement |
|---|---|---|
| push sur `main` | oui | **oui** |
| pull request vers `main` ou `dev` | oui | non |
| push sur une autre branche | non | non |

Étapes du job `build` : checkout, Ruby 3.3 avec cache Bundler, `JEKYLL_ENV=production bundle exec jekyll build --trace`, **html-proofer** sur `_site` (`--disable-external --no-enforce-https` : liens internes, images, ancres, attributs `alt`), refus de toute occurrence de `127.0.0.1`, puis envoi de l'artefact (push sur `main` seulement). Le job `deploy` publie via `actions/deploy-pages`. Il n'y a **pas d'environnement de recette** en ligne : la recette se fait en local (`jekyll serve`, téléphone sur le Wi-Fi) et par le build de la PR.

Pour reproduire le contrôle en local :

```sh
JEKYLL_ENV=production bundle exec jekyll build
gem install html-proofer --no-document
htmlproofer ./_site --disable-external --no-enforce-https
grep -rl '127\.0\.0\.1' _site
```

`data-proofer-ignore` exclut un élément du contrôle (utilisé sur l'image vide de la visionneuse).

## 15. Git

- `main` : production (tout ce qui y arrive est publié). `dev` : intégration. Branches de travail créées depuis `main` : `features/<nom>` (préfixes rencontrés : `article/…`, `edito/…` pour des retouches de contenu ; `claude/…` pour des sessions cloud sans accès au Mac).
- Flux : `features/…` → PR vers `dev` → PR `dev` → `main` (fusions par commit de fusion, pas de squash). Règles complètes, dont ce que Claude a le droit de faire : [`CLAUDE.md`](../CLAUDE.md), § 1.
- Messages de commit en français, à l'impératif ou nominaux, préfixés de la zone : « Accueil : … », « Portfolio : … », « Docs : … ». Les commits faits avec Claude portent les lignes `Co-Authored-By` et `Claude-Session`.
- Ne jamais commiter `_site/`, `.jekyll-cache/`, `vendor/`, `.bundle/` (ignorés), ni `.DS_Store`.
- Documentation : toute décision va dans le document de `docs/` concerné, avec sa date ; ce qui est abandonné va dans `histoire.md`.

## 16. Procédures courantes

### 16.1 Publier un nouveau reportage

1. Branche `features/reportage-<nom>` depuis `main`.
2. `cp templates/article.html articles/<slug>.html`, `mkdir images/<slug>`, y copier les JPEG (≥ 1200 px de large, 2400 px pour l'ouverture).
3. `sh scripts/vignettes.sh`.
4. Front matter (README, « Articles », et § 7.1) : **ajouter `ref`** (absent du modèle), `publication_order` = plus grand existant + 1, `date`, `title`, `heading`, `description`, `permalink`, `category`, `chapeau`, `cover_*`, `opening_*`, `card_image`/`card_alt`/`card_link`, `wide_image`/`wide_alt`/`wide_link`, éventuellement `home_cover_*`.
5. Corps : blocs `article-text-bloc` (chapitres numérotés par `h2.section-title`), rangées `photo-row` / `photo-row-vh` / `photo-row-hv`, `article-photo-text-bloc`.
6. Version anglaise dans `en/articles/<english-slug>.html` : même `ref`, `date`, `publication_order`, mêmes images ; textes traduits (anglais britannique).
7. `_data/portfolio.yml` : ajouter le `ref` à `journal_une` ou `journal_side`, sinon le reportage n'apparaît ni dans le Portfolio ni dans les liens précédent / suivant.
8. Accueil si voulu (§ 16.2).
9. Vérifier : build de production, 375 / 800 / 1440 px, FR et EN, visionneuse, sélecteur de langue, `sitemap.xml`, JSON-LD.
10. Commits, PR vers `dev`, puis `dev` → `main`.

### 16.2 Changer les reportages de l'accueil

`_data/accueil.yml` : `couverture` (le reportage doit avoir ses `home_cover_*`, photo horizontale ≥ 2400 px, photo verticale avec `-400`/`-800.webp`) et `cartes` (trois `ref`, avec `card_image`). Côté du carton de texte : `text_side="right"` dans l'appel de `home-cover.html` (`index.html` et `en/index.html`).

### 16.3 Changer la présentation ou la sélection du Portfolio

`_data/portfolio.yml` : `presentation` et les deux listes. Retirer un `ref` le retire du Portfolio sans le dépublier.

### 16.4 Ajouter une page

Front matter du README, « Standard page » ; jumelle anglaise avec le même `ref` ; entrée dans les deux listes de `navigation.yml` si elle va dans le menu ; ouverture `.page-introduction` pour une page principale ; nouveau module Sass si besoin (§ 9) ; vérifier que la page entre dans le sitemap (layout non nul, pas `noindex`).

### 16.5 Ajouter un texte d'interface

Nouvelle clé dans `fr` **et** `en` de `translations.yml`, lue par `{{ t.ma_cle }}` (avec `| escape` sauf si elle contient du HTML voulu). Pour un texte utilisé par le JS : le passer par un attribut `data-*` dans l'include, le lire par `dataset`.

### 16.6 Changer un prix

Quatre endroits : `_data/offres.yml` (FR et EN), `business.offers` et éventuellement `business.price_range` dans `_config.yml`, méta-descriptions de `prestations.html`, `en/services.html`, `index.html`, `en/index.html` (prix cités). Puis [`offre.md`](offre.md). Fin des tarifs de lancement 2027 : retirer les `launch_price` et l'encart de Prestations.

### 16.7 Remplacer une photo

Remplacer le JPEG (même nom), supprimer ses `*-<largeur>.webp`, relancer `scripts/vignettes.sh`, mettre à jour `width`/`height` si les dimensions changent. Le navigateur peut garder l'ancienne en cache : vider le cache pour vérifier.

### 16.8 Ajouter une zone desservie

`business.area_served` dans `_config.yml` (et la fiche Google), puis [`audience.md`](audience.md) si le positionnement change.

### 16.9 Ajouter une police ou une graisse

WOFF2 dans `assets/fonts/<Famille>/` avec sa licence, `@font-face` dans `assets/css/fonts.css`, jeton `--font-*` dans `_tokens.scss` ; préchargement dans `head.html` seulement si elle sert au premier affichage.

## 17. Pièges connus et dépannage

| Symptôme | Cause probable | Remède |
|---|---|---|
| Modification de `_config.yml` ou d'un plugin sans effet | Le serveur ne relit pas ces fichiers | Redémarrer `jekyll serve` |
| Un fichier `.md` interne apparaît en ligne | Absent de `exclude` | L'ajouter à `exclude` |
| Une photo n'a pas de `srcset` | WebP absents, `src` hors `/images/`, extension non `.jpg`/`.jpeg`, ou `srcset` déjà présent | Lancer `vignettes.sh`, vérifier le chemin |
| Photo floue ou trop lourde dans un nouveau bloc | `sizes` par défaut (1200 px) inadapté | Ajouter la classe du bloc à `SIZES` dans `images-webp.rb` ou un attribut `sizes` |
| Couverture de l'accueil vide ou cassée sur téléphone | `ref` absent dans la langue, ou `-400`/`-800.webp` manquants | Vérifier `accueil.yml` et les fichiers |
| Reportage invisible dans le Portfolio, liens précédent / suivant absents | `ref` absent de `portfolio.yml` ou faute de frappe | Ajouter le `ref` exact |
| Sélecteur de langue renvoie à l'accueil | `ref` différent entre FR et EN | Aligner les `ref` |
| Avis visible en local mais pas en ligne | `accord` vide (affichage de tous les avis en développement) | Remplir `accord` après l'accord du couple |
| Build CI en échec sur html-proofer | Lien interne cassé, image manquante, `alt` absent | Lire le journal de l'étape « Check links and images » ; reproduire en local (§ 14) |
| Build CI en échec « 127.0.0.1 » | Lien absolu copié depuis l'aperçu local | Utiliser `relative_url` |
| Espaces fines en trop ou apostrophes cassées dans du code affiché | Texte hors `<code>`/`<pre>` traité par `typographie.rb` | Mettre le texte dans `<code>` |
| L'en-tête saute au chargement | Mesure faite avant les polices | Voir le script en ligne de `header.html` et `initializeMasthead` ; ne pas retirer le préchargement des polices |
| Menu mobile au mauvais seuil | 1200 px modifié d'un seul côté | Aligner `_breakpoints.scss` et `script.js` (§ 9) |
| `scripts/vignettes.sh` échoue hors Mac | `sips` absent | Lancer sur le Mac, ou remplacer `sips` (ex. `identify` d'ImageMagick) |
| `bundle install` échoue après une mise à jour de Ruby | Gems natives compilées pour l'ancien Ruby | `rm -rf vendor/bundle && bundle install` |
| Site en ligne pas à jour après fusion | Workflow en cours ou en échec | Onglet Actions du dépôt ; cache navigateur |

## 18. Écarts relevés le 15 décembre 2026 (à traiter avec Lucas)

Constats faits en comparant la documentation au code ; rien n'a été modifié dans le code.

1. **Haut-Rhin absent des zones desservies** : ajouté le 10 décembre 2026 (commit `7707561`), il a été retiré par mégarde le même jour par `d5e11d7` (« Contact : page épurée… »). `docs/technique.md` et Prestations le citent ; `business.area_served` ne le contient plus.
2. **Modèle `templates/article.html` en retard** : pas de `ref`, ni `card_*`, `wide_*`, `home_cover_*` ; `publication_order: 5` déjà pris (prochain : 6) ; commentaire disant que le mois et l'année s'affichent (plus vrai depuis le 12 décembre). Même commentaire dans le front matter du reportage du Schauenberg.
3. **Champ `location`** : plus lu nulle part depuis la suppression des étiquettes (12 décembre) ; le README le décrit encore comme « Kicker ».
4. **Code mort** : `.main-container-row`, `.feature`, `.une-secondary` dans `_sass/_editorial.scss`, le basculement `article-warm` dans `initializeSite`, et les entrées correspondantes de `SIZES` ne servent plus à aucune page.
5. **README et `technique.md`** (corrigés le 15 décembre 2026 avec ce document) : ils disaient qu'une PR vers `dev` ne déclenche pas de build et citaient la branche disparue `migration/jekyll` ; le README donnait l'ancien chemin de la copie locale et un exemple de branche `article/…` tirée de `dev` ; `technique.md` décrivait des polices TTF et un dossier `images/` de 29 Mo.
6. **`charte-graphique.md`, « Structure du site »** : la liste des articles ne compte pas le Schauenberg, et Prestations y est encore décrite en trois formules et « Le fil de la journée ».
7. **JSON-LD** : Pinterest n'est pas dans `sameAs` ; `WebSite.inLanguage` vaut `fr-FR` même sur les pages anglaises ; `knowsLanguage` vaut `fr` (Lucas parle-t-il anglais à ses clients ? cf. étude des couples étrangers).
