# CLAUDE.md — Site de Lucas Mathis Art (lucathis.art)

Site vitrine de Lucas Mathis, photographe de couples et de mariages en Alsace (Lucas habite entre Saverne et Strasbourg). Jekyll 4.4 sur GitHub Pages, domaine `www.lucathis.art`. Tout le contenu est en français.

Ce fichier donne à Claude Code le contexte, l'analyse déjà faite et les règles de travail. À lire en entier avant toute modification. Le `README.md` documente déjà les commandes, la structure, les conventions CSS, l'ajout d'un article, le visualiseur de photos et le référencement : il fait foi, ne pas le dupliquer ici. La suite du travail prévu est décrite dans `PASSATION.md`.

## 1. Règles de travail (prioritaires)

### En local (Claude Code sur le Mac de Lucas)

- Ne jamais lancer `git commit`, `git push`, `git merge`, `git rebase` ni `git reset`. Lucas relit lui-même les `git diff` et commite lui-même. À la fin d'une tâche, laisser les modifications dans l'arbre de travail et lister les fichiers modifiés.
- Ne pas faire non plus de `git add`, pour que `git diff` montre les changements sans manipulation.
- Travailler sur la branche courante (`dev`). Ne pas changer de branche sans demander.

### Dans une session cloud (Claude Code sur le web, projets claude.ai)

- Lucas n'a pas d'arbre de travail à relire : travailler sur une branche `claude/…`, par petits commits lisibles, et ouvrir une pull request vers `dev` pour relecture.
- Ne jamais pousser sur `main` ni sur `dev`, ne jamais fusionner une PR, pas de force push.

### Partout

- Ne supprimer aucun fichier sans demande explicite.
- Répondre en français.
- Ne modifier que ce qui est demandé. Signaler les autres constats au lieu de les corriger.
- Soigner l'orthographe et les accents des textes : Lucas y est attentif.
- Ne rien publier ni déployer sans demande explicite (tout ce qui arrive sur `main` est déployé, voir §3).
- Rendre compte brièvement : ce qui a changé, où, ce qu'il reste à valider par Lucas.
- **Ne pas réécrire la voix de Lucas** : on corrige, on structure, on propose. Les nouveaux textes sont soumis à relecture.
- **Ne jamais inventer de faits** : tarifs, durées de couverture, nombre de photos, délais de livraison, références, avis, chiffres. Tout élément inconnu est marqué `[à compléter]` et on interroge Lucas.
- Photos de clients (noms, visages) : ne pas ajouter de données personnelles non déjà publiées.

## 2. Lancer et vérifier

- `bundle exec jekyll serve --livereload`, puis http://127.0.0.1:4000. Lucas lance en général le serveur lui-même. Jekyll régénère le site à chaque modification ; redémarrer après un changement de `_config.yml`.
- `_site/` et `.jekyll-cache/` sont générés : ne pas les éditer ni les commiter.
- Contrôler le rendu à trois largeurs, **mobile d'abord** (les futurs mariés consultent surtout sur téléphone) : 375 px, 800 px (limite mobile) et 1440 px.
- Vérifier les URL de production avec `JEKYLL_ENV=production bundle exec jekyll build`. Aucun lien ne doit pointer vers `http://127.0.0.1:4000/…` (un brouillon de Prestations en contenait ; le dépôt n'en contient aucun au 25 novembre 2026). Les liens internes passent par `relative_url`.

## 3. Techno et publication

- Jekyll 4.4 (`Gemfile`), sans thème gem : layouts dans `_layouts/` (`default`, `page`, `article`, `profile`), morceaux partagés dans `_includes/`, styles Sass dans `_sass/` compilés en `/assets/css/styles.css`, scripts dans `assets/js/`.
- Le contenu des pages et des articles est du HTML écrit à la main, sans CMS. Les articles sont des pages ordinaires (`layout: article`) dans `articles/`, pas des posts Jekyll.
- Données : `_config.yml` (e-mail, Instagram), `_data/navigation.yml` (menu, une liste par langue), `_data/translations.yml` (textes d'interface par langue).
- **Version anglaise** (retirée le 27 novembre 2026, rétablie le 28 novembre 2026 sur la branche `traduction`, mise à jour avec le contenu de ce jour-là ; anglais britannique, `en_GB`) : pages dans `en/` (`/en/`, `portfolio`, `services`, `about`, `contact`, `legal-notice`, `articles/…` avec des noms anglais), `lang: en` déduit du dossier (`defaults` de `_config.yml`). Chaque page anglaise porte le même `ref` que sa version française : le sélecteur FR / EN (`_includes/language-switch.html`, après le bouton Contact sur ordinateur, dans la bande de lin du menu mobile) et les liens `hreflang` (`head.html`, `sitemap.xml`) s'en servent. Textes d'interface et menu sous `fr` et `en` dans `_data/translations.yml` et `_data/navigation.yml`, avec les mêmes clés. **Toute modification d'un texte français est à reporter dans sa version anglaise**, et un nouvel article demande sa traduction (même `ref`, `date`, `publication_order`, champs d'album). Les mentions légales anglaises renvoient au texte français, qui fait foi. Voir la section « English version » du README.
- Déploiement : `.github/workflows/pages.yml` construit les pushes sur `main` (et sur `migration/jekyll`, branche disparue, voir ci-dessous) et les pull requests **vers `main`**, et ne déploie que les pushes sur `main`. Une PR vers `dev` ne déclenche donc pas de build : construire en local pour vérifier.
- Flux de branches observé : travail sur `dev` (ou `article/…`), puis PR `dev` → `main`.
- Jekyll copie dans le site publié les fichiers `.md` placés à la racine, sauf s'ils sont listés dans `exclude` de `_config.yml`. `CLAUDE.md` et `PASSATION.md` y sont listés : faire de même pour tout nouveau document interne.
- Le workflow cite encore l'ancienne branche `migration/jekyll`, qui n'existe plus (sans effet). Les outils à distance ne peuvent pas modifier ce fichier : Lucas doit remplacer lui-même `branches: [main, migration/jekyll]` par `branches: [main]` (ligne 5).

## 4. Le projet en bref

- **Site :** https://www.lucathis.art/ (nom commercial : « Lucas Mathis Art »).
- **Positionnement (28 novembre 2026, décidé par Lucas) :** « photographe de couples et de mariages », dans cet ordre, partout (sous-titre, titres, méta-descriptions, données structurées, pied de page). Lucas a bien plus de séances de couple à publier, donc plus d'expérience à montrer ; il espère que certains de ces couples le choisiront ensuite pour leur mariage. Garder cet ordre dans tout nouveau texte. Exception : sur Prestations, les offres restent dans l'ordre mariage, fiançailles, couple (le mariage reste l'offre principale ; choix de Lucas).
- **Objectif du site :** rassurer des futurs mariés et des couples, montrer un regard, et les amener à écrire à Lucas (conversion = premier e-mail).
- **Rôle de Claude :** consultant en design graphique et rédaction, puis exécutant des évolutions du site, en gardant la voix et les choix du photographe.

### Structure actuelle

| Page | Fichier / URL | Rôle |
|---|---|---|
| Accueil | `index.html` → `/` | Navigation latérale comme les autres pages, phrase d'accroche, **la une d'un journal** (cathédrale en tête, articles choisis à la main, lien « Tous les reportages »), rangée Prestations, extrait « À propos », invitation à écrire. L'ancien carrousel (Glide) a été supprimé le 25 novembre 2026 ; il reste dans l'historique git |
| (ancien Portfolio) | `articles.html` | Redirige vers `/#a-la-une`, `noindex` |
| Portfolio (ex-Archives) | `portfolio.html` (`archives.html` redirige) | « Au fil des rencontres », en sommaire de magazine (27 novembre 2026) : liste générée automatiquement (tri par `publication_order`), une grande photo pleine largeur puis deux côte à côte, en alternance ; Une variante « mur » sur toute la largeur de la fenêtre a été essayée et écartée par Lucas le 27 novembre 2026. sous chaque photo, catégorie · lieu, titre et une phrase (`accroche` du front matter, reprise des cartes de l’accueil). Plus de filtres ni de lots (leur code, `archive.js`, `archive-entry.html` et `_archive.scss`, a été supprimé le 28 novembre 2026 ; il reste dans l'historique git). Images en WebP comme partout sur le site (voir §5, « Images »). Zoom au survol réactivé. Lien « Portfolio » du menu |
| Prestations | `prestations.html` | Trois offres sans tarif : mariage, fiançailles, couple |
| À propos | `a-propos.html` (layout `profile`) | Parcours, approche, formation auprès d'une photographe américaine (Leslie Maron). En « page d'album » depuis le 28 novembre 2026 (voir §5, « À propos et Contact ») |
| Contact | `contact.html` (layout `profile`) | E-mail uniquement (`hello@lucathis.art`) + Instagram `@lucasmathisart`. En « une » depuis le 28 novembre 2026, place prévue pour le futur formulaire (voir §5, « À propos et Contact ») |
| Mentions légales | `mentions-legales.html` | `noindex`, non analysée |

Articles (`articles/`, catégorie entre parenthèses) :
1. `mariage-laure-et-nicolas.html` (Mariage) : portraits de couple entre la cérémonie et la fête (palais Rohan)
2. `fiancailles-orangerie.html` (Fiançailles) : Julie et Adrien, parc de l'Orangerie
3. `mariage-cathedrale-strasbourg.html` (Mariage) : cérémonie de Laure et Nicolas à la cathédrale (crypte / chapelle Saint-Laurent)
4. `portraits-en-automne.html` (Séance de couple) : Mathilde et Tanguy, Neustadt, avec une grossesse

Le bloc d'invitation commun à toutes les pages est `_includes/contact-invitation.html`.

## 5. Conventions de design à respecter

- Direction artistique : éditoriale et sobre. Les photos sont les vedettes, l'interface s'efface.
- Polices : EB Garamond (titres et texte), Cormorant Garamond (nom de la marque et H1, voir « Polices des titres » plus bas), Source Sans 3 (étiquettes, boutons, liens d'action). Fond ivoire `#f8f6f1` avec texture papier, titres `#3d3630`, texte `#6a6056`. Utiliser les variables de `_sass/_tokens.scss`, pas de couleurs en dur.
- Points de rupture du contenu : mobile jusqu'à 800 px, tablette jusqu'à 1400 px, desktop au-delà (`_sass/_breakpoints.scss`). La limite de 800 px doit rester alignée avec `assets/js/photo-viewer.js`, celle de 1200 px (menu à bouton) avec `NAV_HAMBURGER_QUERY` dans `assets/js/script.js`.
- Navigation (décidée le 26 novembre 2026, `_sass/_breakpoints.scss`, `_header.scss`, `_navigation.scss`) : à toutes les largeurs, l'en-tête présente le titre centré dans la fenêtre, avec Accueil, Portfolio et Prestations à sa gauche, À propos et Contact à sa droite, Contact en bouton (27 novembre 2026 ; clés `side` et `cta` de `_data/navigation.yml`). Jusqu'à 1200 px (limite alignée avec `assets/js/script.js`), les liens laissent place au bouton du menu mobile, toujours à droite ; en dessous, les liens ne tiendraient pas à côté du titre centré. Dans cette plage (décidé le 26 novembre 2026), le titre passe à gauche et le bouton du menu reste à droite ; l'en-tête garde sa hauteur : l'amincir au défilement scintillait sur iPhone (28 novembre 2026, décidé par Lucas). Jusqu'à 1200 px (téléphone et tablette, étendu à la tablette le 28 novembre 2026), l'en-tête n'a pas de sous-titre : le H1 de l'accueil (`.home-title`, dans `index.html`) est un titre ordinaire en haut de la page, composé comme celui des autres pages (centré, Cormorant Garamond graisse 500, `--type-title-1`), qui défile simplement avec elle, sans animation ; les deux filets éditoriaux (`.page-top-mark`) suivent le texte en italique (28 novembre 2026, décidé par Lucas, `_landing.scss`, `_page-top.scss`). Une animation liée au défilement a été essayée puis retirée le même jour (léger retard et décalage en remontant). Le fondu du sous-titre sur tablette (`initializeSubtitleFade`) a été supprimé avec. Sur ordinateur (au-delà de 1200 px), ce H1 est masqué à l'écran et son texte est affiché par le sous-titre de l'en-tête (`<p class="brand-subtitle" aria-hidden="true">`), en petites capitales comme avant. Sur tablette, pas de filets éditoriaux sous l'introduction (téléphone seulement). Le titre garde sa taille et sa place. Le menu latéral et la disposition « en ligne » avec titre à gauche ont été abandonnés. Au-delà de 1200 px, les liens de l'en-tête s'alignent sur les bords de la colonne centrale du contenu, et non plus sur ceux de la fenêtre (28 novembre 2026, `_sass/_header.scss`). Sur mobile, l'en-tête respire davantage : 20 px au-dessus et au-dessous du titre dans sa version fine (pages autres que l'accueil), 26 et 24 px sur l'accueil, sans changement au défilement (28 novembre 2026).
- Flèches des liens : → pour les liens internes, ↗ uniquement pour les liens externes (Instagram). Décidé le 24 novembre 2026.
- Typographie fine (26 novembre 2026) : `_plugins/typographie.rb` transforme chaque page à la construction, sans toucher aux sources. Partout, l'apostrophe droite entre deux lettres devient ’ ; sur les pages en français, les espaces déjà présentes avant `;` `!` `?` `»` et après `«` deviennent des espaces fines insécables, et celle avant `:` une espace insécable. On peut donc écrire les textes simplement. Chiffres elzéviriens dans le texte courant, césure légère sur mobile (`_base.scss`). Redémarrer `jekyll serve` après une modification du plugin.
- Rythme vertical (26 novembre 2026) : une seule échelle dans `_sass/_tokens.scss` (`--space-section`, `--space-section-inner`, `--space-block`, `--space-heading`, `--space-heading-after`), réduite sur mobile. L'utiliser pour tout nouvel espacement entre parties. Les filets de séparation occupent toute la largeur du contenu.
- Détails (26 novembre 2026, revus le 27) : les cartes de l'accueil et du portfolio ne sont pas cliquables en entier, un indice de survol n'apparaît que sur le lien survolé (le titre change seulement de couleur ; la photo grossit légèrement quand on la survole elle-même). Les liens texte (`.text-link`) : au survol, le soulignement se rétracte vers le début des mots et la flèche avance un peu. En fin d'article, où toute la carte est un lien, le titre se souligne au survol de la carte ; la série des reportages y boucle (à partir de trois). Tous les boutons partagent la transition `--button-transition` (`_tokens.scss`) ; un bouton plein signifie un contact. Voir `_motion.scss`, sans mouvement si l'animation réduite est demandée. Deux filets (un court au-dessus d'un long, `ornament.html type="filets"`) closent chaque article ; ils remplacent le fleuron le 27 novembre 2026.
- En-tête : toutes les pages, accueil compris, utilisent le même en-tête et la même navigation (voir ci-dessus). Depuis le 26 novembre 2026, cet en-tête est fixé en haut de la fenêtre (`_sass/_masthead.scss`, `initializeMasthead` dans `assets/js/script.js`). Un petit script en ligne, juste après l'en-tête (`_includes/header.html`), le fixe dès sa lecture, avant le premier affichage : sinon Firefox montrait un instant l'en-tête encore dans le flux (liens décalés sur grand écran, liens en ligne sur téléphone) (28 novembre 2026). Sur l'accueil seulement, il s'ouvre en grand format : titre en Cormorant Garamond, traversé à mi-hauteur par le filet qui s'interrompt de chaque côté, et sous-titre « Photographe de couples & mariages à Strasbourg » en Source Sans, qui affiche le texte du H1 de l'accueil (le H1 lui-même est dans `index.html`, voir « Navigation ») ; dès le défilement, il s'affine et le sous-titre s'efface (jusqu'à 1200 px, il garde sa hauteur et n'a pas de sous-titre, voir « Navigation »). Le filet du bas de l'en-tête est double, deux traits fins séparés de 2 px de papier, et s'interrompt de même autour du titre ; quand le premier filet de la page (au-dessus de « À la une » sur l'accueil) passe sous l'en-tête, les deux traits se rejoignent en un seul (28 novembre 2026, `_sass/_masthead.scss`, `initializeHeaderRule` dans `script.js`). Sur mobile (jusqu'à 800 px), le filet reste simple : le double faisait trop chargé à cette taille (décidé par Lucas le 28 novembre 2026) ; la tablette garde le double. Sur toutes les autres pages, il est d'emblée dans sa version fine, sans sous-titre, pour ne pas concurrencer le H1 de la page. Polices des titres (version « hybride », validée par Lucas le 28 novembre 2026, `_sass/_title-fonts.scss`) : le nom de la marque, partout où il apparaît (en-tête, menu mobile, pied de page, visionneuse), et les H1 des pages sont en Cormorant Garamond graisse 500 (`--font-brand`) ; tous les autres titres (sections, cartes, liste du Portfolio, fin d'article, FAQ) et le texte en EB Garamond (`--font-display`), réduits d'environ 10 % (`font-size-adjust: 0.36`) et en graisse 400. Comparé le même jour à « EB Garamond seule » et « Cormorant partout ». Exception, pour la lisibilité (validée par Lucas le 28 novembre 2026) : sur les cartes de l'accueil et du Portfolio, le titre est en graisse 500 et le chapeau (`standfirst`, `portfolio-accroche`) en romain et non en italique, sans espacement des lettres, interligne 1,55 (1,5 sur mobile) ; `_editorial.scss` et `_portfolio.scss`. Les chapeaux des articles restent en italique. L'en-tête du menu mobile reprend la disposition de l'en-tête (titre, bouton de fermeture à la place du bouton de menu), ainsi que sa hauteur et la taille de son titre au moment de l'ouverture. L'ancien en-tête d'accueil à liens partagés et bouton Contact (`.split-cta`) a été supprimé le 25 novembre 2026, avec le carrousel Glide.
- Images (27 novembre 2026) : chaque JPEG de `images/` a ses versions WebP (`photo-800.webp`, `-1600`, `-2400`), faites par `scripts/vignettes.sh` (à lancer pour tout nouvel article ; nécessite `brew install webp`). `_plugins/images-webp.rb` ajoute à la construction `srcset` et `sizes` à chaque `<img>` : on continue d'écrire `src="…jpg"`. Le JPEG reste la version de secours et l'image Open Graph. La visionneuse ouvre le JPEG d'origine en pleine taille (pas de seconde compression pour le grand tirage) et précharge les photos voisines pour que le passage de l'une à l'autre soit immédiat. Les anciennes `-800.jpg` et `-1600.jpg` des couvertures ont été supprimées le 27 novembre 2026. **Qualité de compression WebP : jamais en dessous de 80** (règle de Lucas, 27 novembre 2026). Un essai à 62 (jusqu'à 800 px) et 72 (au-delà) a été jugé trop dégradé à l'écran et annulé.
- Débordement élastique de Safari (28 novembre 2026) : quand on tire la page au-delà de ses bords, Safari montre la couleur de fond de `html`. Le papier est donc dessiné en images (`_base.scss`) et la couleur de fond proprement dite ne sert qu'à ces zones : papier en haut, lin de la bande du pied de page en bas (`is-near-end` sur `html`, posé par `initializeOverscroll` dans `script.js` au-delà de la moitié de la page). `theme-color` (`head.html`) est le papier `#fcfbf8`.
- Accessibilité et SEO : un seul H1 par page, méta-descriptions uniques, Open Graph cohérents (gérés par `_includes/head.html` à partir du front matter), liens explicites.
- Référencement local (27 novembre 2026) : viser « Strasbourg » plutôt que « Alsace » dans les titres, H1 et descriptions (bien plus recherché) ; garder « partout en Alsace » pour la zone couverte. Dans les textes de présentation, Lucas est « installé près de Strasbourg » (il habite entre Saverne et Strasbourg).
- Données structurées (27 novembre 2026) : `_includes/schema.html` (appelé par `head.html`) produit le JSON-LD de chaque page : site, entreprise (`ProfessionalService` à zone desservie, sans adresse publiée), Lucas (`Person`), reportage (`BlogPosting`) sur les articles, fil d'Ariane hors accueil et pages `noindex`. Les informations de l'entreprise (nom, zones, tarifs) sont sous `business` dans `_config.yml` : les garder identiques à la future fiche Google Business Profile. Chaque article porte `date:` (AAAA-MM-JJ, date de son premier commit ; depuis le 28 novembre 2026, son mois et son année s'affichent dans l'étiquette, voir « Étiquettes et dates ») et peut recevoir `last_modified_at:` : repris dans le JSON-LD et en `<lastmod>` dans `sitemap.xml`. À renseigner pour tout nouvel article. Première photo de chaque page en `fetchpriority="high"`. Page `404.html` en français (`noindex`).
- **Le lin, signature de la direction artistique** (27-28 novembre 2026) : un lin clair (`assets/textures/album-linen.webp`, « Rough Linen » de Poly Haven, CC0, recoloré en lin naturel) évoque la toile d'un album de mariage relié. Règles :
  - **Page d'album** : une bordure de lin fine, régulière et unie sur les quatre côtés, sans filet au bord du papier ni coins en onglet (retirés le 28 novembre 2026 pour plus de sobriété), le papier du site à l'intérieur, les commandes et textes à l'encre. Mixin partagé `linen.page($edge)` dans `_sass/_linen.scss` (10 px, 7 à 8 px sur mobile) ; ne pas recopier le code. La couleur sous la texture est `--color-linen` (`_tokens.scss`).
  - **À garder rare** : le lin souligne les moments « album », il ne décore pas tout. Utilisé sur la visionneuse (la fenêtre entière est une page, `_photo-viewer.scss`), le bloc d'invitation au contact (`_closing.scss`), la bande du bas du pied de page (copyright et mentions légales, toute la largeur de l'écran, sans filet ; `_closing.scss`) et la bande du bas du menu mobile (e-mail et Instagram ; `_mobile-menu.scss`).
  - **Écarté par Lucas** (27-28 novembre 2026) : une bande de lin sous l'en-tête (remplacée par le double filet) et un cadre de lin sur la rangée des tarifs de Prestations (trop chargé), et un cadre de lin autour de tout le menu mobile.
- Visionneuse (27 novembre 2026) : version « page d'album » (`_sass/_photo-viewer.scss`) : la fenêtre entière est une page bordée de lin, la photo imprimée sur le papier avec de larges marges et sans passe-partout, toutes les commandes à l'encre riche (`--viewer-ink`), le numéro dans le coin bas droit (il reste visible au repos). Sur le mur, le titre du reportage est séparé des photos par les deux filets éditoriaux, et les photos défilent sous la bande blanche du haut. La galerie sombre (mur de bois, `$viewer-album`), les anciennes versions en lin (`_sauvegardes/`) et leurs textures (`wall-*.webp`) ont été supprimées le 28 novembre 2026, à la demande de Lucas : elles restent dans l'historique git. Les options désactivées de `photo-viewer.js` (double page, page qui tourne lentement, passe-partout) ont été retirées le même jour.
- Menu mobile (28 novembre 2026, `_sass/_mobile-menu.scss`, validé par Lucas) : une page du site, papier et encre (`--color-ink`), l'ancien fond charbon est abandonné. Il monte du bas de l'écran jusqu'à la rangée du titre, qui ne bouge pas ; les liens arrivent de droite à gauche, en partant du bas, et repartent dans l'ordre inverse à la fermeture ; un lien touché joue cette sortie avant de changer de page (`is-leaving` dans `script.js`). Les liens sont en bas et à droite, à portée de pouce, sur une même colonne qui commence au milieu de la largeur (l'e-mail et Instagram de la bande de lin sont alignés dessus). Contact y est un lien comme les autres (le bouton plein reste sur ordinateur). La page courante est en italique, précédée de la flèche de la visionneuse, qui pend à gauche sans rien décaler. Le bouton du menu se change en croix (28 novembre 2026) : ses deux traits se rejoignent puis pivotent, et l'inverse à la fermeture (animations `menu-close-*`, sans mouvement si l'animation réduite est demandée).
- Échelle typographique sur mobile (28 novembre 2026, `_sass/_type-mobile.scss`, tailles dans `_tokens.scss`) : texte 18 px, chapô 20 px, puis quatre tailles de titres (22, 26, 30 et 36 px). Une taille par niveau : un H1 dépasse toujours un titre de section, qui dépasse un titre de carte. Pour un nouveau titre sur mobile, utiliser ces variables (`--type-title-1` à `-4`, `--type-lead`).
- **À propos et Contact** (28 novembre 2026, PR #43, `_sass/_profile.scss`, choisis par Lucas parmi trois pistes dessinées) : l'ancien bandeau photo assombri avec le H1 imprimé dessus et le panneau qui le chevauchait sont abandonnés ; les deux pages reprennent la grille du site. Le layout `profile` ne fait plus qu'afficher le contenu (`_includes/profile-hero.html` a été supprimé le 28 novembre 2026).
  - **À propos, « page d'album »** : planche d'ouverture (`.album-opening`) avec le portrait en pied à gauche (5/12) et, à droite, étiquette, H1 en Cormorant et chapô ; sur mobile, portrait (4:5, 480 px au plus) puis titre et chapô centrés. Les deux filets (`.album-mark`) ouvrent et ferment le récit. Chapitres (`.album-chapter`) dans la colonne de lecture de 600 px, chacun avec une étiquette numérotée en chiffres romains (« I · Parcours ») et un titre centrés. Entre les chapitres, des planches photo (`.album-plate`) : une paire de photos (`photo-row`, recadrées en 3:2) puis une grande photo légendée (`.album-plate-wide`, avec un lien `.text-link` vers le reportage d'où elle vient). Le bloc de lin d'invitation clôt la page.
  - **Contact, « une »** : la grammaire de « À la une » sur l'accueil. Étiquette « Contact » au-dessus du H1 (la ligne d'étiquette `.page-label` avec le lien « Prestations et tarifs → » et son filet a été supprimée le 28 novembre 2026, à la demande de Lucas), puis gabarit 2/3 + 1/3 séparé par un filet vertical (`.contact-layout`). Colonne principale : H1 et chapô (`.contact-head`), puis « Ce que vous pouvez me dire » et ses repères, le bouton e-mail, « Vos hésitations sont les bienvenues » et « Et ensuite ? » en trois étapes numérotées (`.contact-body`, `.contact-steps`). Colonne de côté (`.contact-card`) : portrait et carte « Me joindre » (`dl.contact-facts` : e-mail, réponse sous 48 h, Instagram, installé près de Strasbourg, déplacements). Sur mobile, la carte vient juste après le chapô. Le futur formulaire guidé prendra la place du bouton e-mail (commentaire dans `contact.html`), le bouton restant dessous. Lucas a retiré le 28 novembre 2026 la flèche du bouton « Écrire un e-mail » et le ↗ du lien Instagram de la carte.
- **Modèle d'article « page d'album »** (28 novembre 2026, souhait de Lucas) : la présentation d'À propos peut servir de modèle aux futurs articles, surtout les récits : planche d'ouverture (une photo verticale forte à gauche, étiquette, titre et chapô à droite), deux filets, chapitres numérotés dans la colonne étroite, planches photo (paires et grandes photos légendées) entre les chapitres, deux filets et invitation en fin de page. Les classes `album-*` sont désormais dans `_sass/_album.scss`, partagé par À propos et les articles (ouverture « page d'album » du layout `article` avec `opening_image`) : les réutiliser sans les recopier. Depuis le 2 décembre 2026, une seule série de règles sert aux deux (texte d'ouverture, numéros et titres de chapitres, filets, planches) ; seules diffèrent l'ouverture (portrait à côté du texte, `.album-opening`, ou photo horizontale au-dessus, `.reportage-opening-wide`) et la façon d'écrire les chapitres (à la main sur À propos, `.album-chapter` ; comptés par le CSS dans les articles). Les articles existants ne sont pas convertis sans demande de Lucas.
- **Étiquettes et dates** (28 novembre 2026, demande de Lucas) : une seule étiquette partagée, `_includes/kicker.html`, sur les cartes de l'accueil, la liste du Portfolio et l'ouverture des articles : catégorie · lieu, et en tête des articles seulement le mois et l'année de publication (`date` du front matter, mois en toutes lettres depuis `months` de `_data/translations.yml`) ; Lucas ne veut pas de date sur les cartes. Chaque partie, et chaque partie d'un lieu écrit « Strasbourg · Cathédrale Notre-Dame », reste d'un seul tenant : sur téléphone la ligne ne se coupe qu'après un point médian. Sur l'accueil, « À la une » est suivi du mois et de l'année du reportage le plus récent (la `date` la plus tardive des articles), comme la date d'un numéro de journal, pour montrer que le site vit ; les deux dates concordent ainsi toujours (choix de Lucas, plutôt que la date de mise en ligne du site). Sur mobile (jusqu'à 800 px), cette rangée « À la une · mois année / Tous les reportages → » est masquée pour alléger le premier écran (décidé par Lucas le 28 novembre 2026, `_landing.scss`) ; le titre reste lisible par les lecteurs d'écran et le menu mène au Portfolio.
- **Texte d'introduction en italique** (28 novembre 2026, demande de Lucas, `_sass/_page-top.scss`) : à toutes les largeurs, le texte sous le H1 des pages principales (accueil, Portfolio, Prestations, À propos, Contact) suit une seule règle, celle du chapô : EB Garamond italique, graisse 450, 1,25 rem (`--type-lead` sur téléphone), interligne 1,45, espacement 0,025 em, couleur des titres.
- **Haut de page sur téléphone** (28 novembre 2026, validé par Lucas d'après l'accueil, `_sass/_page-top.scss`) : jusqu'à 800 px, chaque page principale ouvre de la même façon : étiquette en Source Sans (sauf l'accueil), H1 centré en Cormorant Garamond, texte d'introduction en italique (même style que celui de l'accueil), puis les deux filets éditoriaux (`.page-top-mark`). Portfolio, Prestations, À propos (le bloc de titre passe au-dessus du portrait, et les filets qui suivaient l'ouverture sont masqués) et Contact. Les filets `.page-top-mark` n'existent que sur téléphone. Les étiquettes au-dessus du H1 (`.page-top-eyebrow` sur Portfolio, Prestations et Contact ; À propos a la sienne) sont affichées à toutes les largeurs depuis le 28 novembre 2026 (harmonisation des étiquettes, demande de Lucas), comme l'étiquette « À propos » ajoutée au-dessus du titre du bloc À propos de l'accueil. À reprendre pour toute nouvelle page principale. Les articles ne sont pas concernés.
- **Textes alternatifs** : ceux du site sont exemplaires (précis, descriptifs). En écrire de même niveau pour tout nouveau visuel.

## 6. Ce que le site essaie de faire

Un site de photographe de mariage orienté **relation** plutôt que démonstration : le client achète d'abord une personne, discrète et bienveillante. Thèse récurrente : photographier la manière dont deux personnes se regardent, se touchent, se tiennent (regards, gestes, mains, complicité). Le portfolio « en journal » et le vocabulaire (« reportage », « Au fil des rencontres ») portent une promesse d'**intention artistique + narration journalistique**.

## 7. Analyse de consultant (faite en conversation, sur le texte seul)

Cette analyse repose sur le **texte** public des pages (structure, copie, alt). Le **rendu visuel** (couleurs, typographie, grille, rythme, mobile, performance perçue) n'a **pas** encore été évalué.

### Points forts
- Positionnement lisible dès la page d'accueil.
- Voix très cohérente : chaleureuse, posée, première personne, vouvoiement.
- Textes alternatifs des images exemplaires.
- Titres d'articles en questions qui répondent à de vraies interrogations de futurs mariés.
- Page Contact très bonne : elle dit quoi écrire (date, lieu, envies, hésitations) et lève la peur de ne pas savoir poser.
- Idée forte du **portfolio en une de journal**, cohérente avec la promesse journalistique.
- Le **reportage de la cathédrale** est l'article le plus abouti : narratif, descriptif, avec un paragraphe pratique sourcé. Il montre une aisance rare dans les mariages religieux traditionnels (créneau différenciant en Alsace, aujourd'hui sous-exploité).
- Bases SEO saines (méta-descriptions, Open Graph, canoniques, sitemap).

### Points faibles
1. **Prestations** : aucun tarif, aucune formule, aucun délai, aucun déroulé. Une version avec prix « à partir de » est prête (annexe de `PASSATION.md`).
2. **Contact** : e-mail seul. Pas de formulaire guidé, pas d'engagement de délai de réponse.
3. **Aucune preuve sociale** : ni avis ni témoignage ni chiffre.
4. **Peu de contenu** : 4 articles, dont 2 sur le même couple (Laure et Nicolas), soit 3 histoires de couple. Les archives proposent filtres par thème et chargement par lots pour un volume qui ne le justifie pas encore.
5. **Le portfolio met en une un portrait de couple**, pas un reportage de mariage. Pour un visiteur qui cherche un photographe de mariage, l'ordre est inversé.
6. **Aucun reportage de mariage complet** (préparatifs → cérémonie → vin d'honneur → soirée). Celui de la cathédrale ne couvre que la cérémonie.
7. **« Portraits » a disparu** : `_config.yml` (description, pied de page) annonce « mariages, couples et portraits », les prestations n'offrent que mariage, fiançailles et couple.
8. **Formules qui se répètent** d'un article à l'autre (« Je crois profondément que… », « les photos prennent de la valeur avec les années », « vous reconnaître »).
9. **Le même bloc d'invitation** (`contact-invitation.html`) est repris mot pour mot partout et ne s'adapte pas à l'article.
10. **Le hero est un carrousel**, souvent peu regardé au-delà de la première image (il n'y a pas de défilement automatique). Réglé le 25 novembre 2026 : l'accueil ouvre sur la une du journal.
11. **Les articles de conseil ne sont pas du reportage** : les tons diffèrent (pédagogique vs narratif). À séparer ou à assumer.

### Constats techniques (lecture du dépôt)
- `images/` pèse environ 29 Mo : 51 JPEG, versions WebP et `srcset` sur toutes les pages depuis le 27 novembre 2026 (environ 75 % de poids d'images en moins).
- Polices auto-hébergées en TTF variables (environ 2,6 Mo) : un passage en WOFF2 allégerait nettement.
- Données structurées JSON-LD ajoutées le 27 novembre 2026 (voir §5). Favicon ajouté le même jour : « L » ivoire sur charbon en Cormorant Garamond (`favicon.ico`, `apple-touch-icon.png`, `site.webmanifest` à la racine, autres tailles dans `assets/icons/`, liens dans `head.html`).

### Coquilles

Corrigées par la PR #28 (`dev` → `main`, ouverte au 25 novembre 2026) : « un petit mot **de** ce que » dans le bloc d'invitation ; dans `prestations.html` « profondément », « lors d'une promenade », « ou un lieu » ; « célébrer » dans le portfolio. « donnaient à » était déjà juste.

Corrigées le 25 novembre 2026 dans l'arbre de travail local, avec un scan complet du site (« séance de fiançailles », « arrière-plan », « portrait en pied », « par-dessus », « bulles de savon », « donnaient à », « regard : je suis », « rue du Moulin », minuscule après les deux-points du titre de Laure et Nicolas). Liste d'origine :
- `articles/fiancailles-orangerie.html` : « suffisament » → suffisamment ; **« +1. » parasite** après « promenade à deux… » ; « couleurs des parc » → parcs ; « tout aussi important » → « tout aussi importante » (rapporté à « la décision »).
- `articles/portraits-en-automne.html` : « Mathile » → Mathilde (2 alts) ; « Ginko » → Ginkgo (alt) ; « chercher a fabriquer » → « à fabriquer ».
- `articles/mariage-laure-et-nicolas.html` : « ballustrade » → balustrade (alt).
- `articles/mariage-cathedrale-strasbourg.html` : « receuillement » → recueillement (alt) ; « chefs-d'oeuvre » → chefs-d'œuvre ; « Choeur » → Chœur (alt).
- `archives.html` : « étincellants » → étincelants.
- Faire aussi un passage global (alts, méta-descriptions, `og:description`, `_config.yml`).

## 8. Guide de ton et de rédaction

- **Vouvoiement**, première personne (« je »), phrases douces et concrètes.
- Vocabulaire du site : lien, regard, gestes, complicité, faire connaissance, prendre le temps, se reconnaître, discret, bienveillant, soucieux du détail.
- **Varier** les formules récurrentes. Garder « Je crois… » là où il compte, pas à chaque page.
- Typographie française : accents sur les majuscules (À, É), apostrophes typographiques (’), guillemets « », espaces insécables avant `:` `;` `?` `!` : ajoutées automatiquement à la construction (voir §5, « Typographie fine »), il suffit d'écrire une espace ordinaire.
- Différencier **conseil** (articles pédagogiques) et **reportage** (récit d'une journée).
- Tarifs confirmés : **Reportage de mariage « à partir de 950 € »**, **Séance de fiançailles « à partir de 150 € »**, **Séance de couple « à partir de 150 € »**.

### Faits confirmés par Lucas (25 novembre 2026)

Seules informations utilisables sur les prestations ; tout le reste reste à demander.

- **Mariage :** forfait de base de 950 € pour 6 h : cérémonie, photos officielles et vin d'honneur. Au-delà, **100 € par heure supplémentaire** (préparatifs, soirée), jusqu'à 12 h environ.
- **Séances (fiançailles, couple) :** environ une heure.
- **Volume :** une centaine de photos par heure de couverture, pour chaque offre.
- **Livraison :** sous 2 semaines pour les séances (fiançailles, couple), sous 4 semaines pour un mariage (confirmé par Lucas le 29 novembre 2026). Les étapes générales de Prestations (« Comment ça se passe ? », étape 4) gardent volontairement « sous quatre semaines », pour ne pas créer d'attente irréaliste pour un mariage. Galerie numérique privée protégée par mot de passe, liens de téléchargement en taille web et en haute résolution. Toujours en couleurs et en noir et blanc. Les clients utilisent les photos comme ils le veulent.
- **Premier e-mail :** réponse sous 48 h.
- **Faire connaissance :** un appel ou un échange par SMS ; pour un mariage, Lucas conseille une rencontre dans un café.
- **Déplacements hors Alsace :** frais sur devis.
- **Droits sur les photos :** les photos restent la propriété de Lucas ; les clients peuvent en faire ce qu'ils veulent. Ne jamais écrire qu'elles « appartiennent » aux clients ni parler de cession de droits. Lucas a le statut d'artisan (pas artiste-auteur) et doit vérifier lui-même le cadre juridique avant toute formulation plus précise.
- **Ton :** Lucas trouve lourdes les formulations administratives (« jusqu'à environ le double ») : préférer des phrases à la première personne, simples et chaleureuses, comme le reste du site.
- **Réservation :** le plus tôt possible pour s'assurer qu'il est libre, mais dans le doute il suffit de demander.

## 9. Priorités d'évolution (par ordre)

1. **Passe de correction** : coquilles restantes (§7).
2. **Page Prestations** : nouvelle version intégrée le 25 novembre 2026 (sommaire des offres, « Ce qui est inclus », « Comment ça se passe », FAQ repliable), rendu validé par Lucas. Le lien « Lire le détail d'un mariage pas à pas » est en commentaire dans `prestations.html`, à réactiver quand la page existera. La classe `.a-completer` (`_sass/_services.scss`) signale visiblement une information manquante.
3. **Contact** : formulaire guidé (date, lieu, type de projet, message) en gardant l'e-mail ; engagement de délai de réponse. Le site est statique sur GitHub Pages : le traitement du formulaire passe par un service tiers (à choisir avec Lucas : anti-spam, RGPD).
4. **Pages explicatives** (« Un mariage pas à pas », « Séance de fiançailles : à quoi s'attendre », « Séance de couple : à quoi s'attendre »), qui reçoivent les liens « Découvrir… ».
5. **Preuve sociale** : témoignages réels de couples (avec leur accord), sur l'accueil et Prestations.
6. **Contenu** : un **reportage de mariage complet** en récit ; le remonter en une du portfolio ; diversifier les couples ; équilibrer l'automne et les autres saisons.
7. **Cohérence « portraits »** : nouvelle offre ou retrait de la mention.
8. **Identité visuelle** : faire de la signature « gestes et regards » un fil graphique ; revoir le hero ; vérifier palette et typographie **après audit visuel**.
9. **Performance et référencement** : images responsives (WebP, `srcset`), polices WOFF2, JSON-LD.
10. **Archives** : fait le 27 novembre 2026 (portfolio en sommaire de magazine, sans filtres).

## 10. Questions ouvertes (à poser à Lucas, pas à deviner)

- A-t-il des témoignages de couples, et leur accord pour les publier ?
- Souhaite-t-il mettre en avant son aisance dans les mariages religieux traditionnels ?
- Formulaire de contact : acceptable ? Quel service et quelles contraintes RGPD ?
- Fiche Google Business Profile : Lucas la créera plus tard (vérification par vidéo en attente) ; en zone desservie, mêmes nom, e-mail et zones que `business` dans `_config.yml`.

Réglé : **« portraits »** (25 novembre 2026) : Lucas ne communique pas encore sur ce service. La mention est retirée des titres, du pied de page, de `_config.yml` et de la présentation de l'accueil. Il reste des mentions dans `a-propos.html`, `contact.html` et la méta-description d'`archives.html`, à traiter avec lui.

Réglé : durées, volume de photos, livraison, délai de réponse, déplacements et réservation (voir §8, « Faits confirmés »). La techno (Jekyll 4.4), le dépôt (`lucathis67/lucathis67.github.io`) et le déploiement (GitHub Actions, `main` uniquement) sont décrits en §3.
