# Charte graphique et structure du site

L'état actuel du design, ses règles et leurs raisons. Index : [`CLAUDE.md`](../CLAUDE.md). Ce qui a été essayé puis écarté, supprimé ou remplacé est dans [`histoire.md`](histoire.md) ; les automatismes techniques (images, plugins) dans [`technique.md`](technique.md).

## Principes

- Direction artistique : éditoriale et sobre. Les photos sont les vedettes, l'interface s'efface.
- Polices : EB Garamond (titres et texte), Cormorant Garamond (nom de la marque et H1, voir « Polices des titres »), Source Sans 3 (étiquettes, boutons, liens d'action).
- Fond ivoire `#f8f6f1` avec texture papier, titres `#3d3630`, texte `#6a6056`. Utiliser les variables de `_sass/_tokens.scss`, pas de couleurs en dur.
- Points de rupture du contenu : mobile jusqu'à 800 px, tablette jusqu'à 1400 px, desktop au-delà (`_sass/_breakpoints.scss`). La limite de 800 px doit rester alignée avec `assets/js/photo-viewer.js`, celle de 1200 px (menu à bouton) avec `NAV_HAMBURGER_QUERY` dans `assets/js/script.js`.
- Flèches des liens : → pour les liens internes, ↗ uniquement pour les liens externes (Instagram) (24 novembre 2026). Aucune flèche sur les boutons pleins (3 décembre 2026).

## Structure du site

| Page | Fichier / URL | Rôle |
|---|---|---|
| Accueil | `index.html` → `/` | Depuis le 3 décembre 2026 (« piste A » de l'audit de refonte) : **couverture** « page d'album » (photo, H1, introduction, « Écrire à Lucas » et « Lire leur histoire → » vers le reportage de la photo), **Portfolio** (trois reportages en cartes verticales), extrait « À propos », rangée Prestations, invitation à écrire. Voir « Accueil » |
| (ancien Portfolio) | `articles.html` | Redirige vers `/#a-la-une`, `noindex` |
| Portfolio (ex-Archives) | `portfolio.html` (`archives.html` redirige) | « Au fil des rencontres », en sommaire de magazine (27 novembre 2026) : liste générée automatiquement (tri par `publication_order`), une grande photo pleine largeur puis deux côte à côte, en alternance. Sous chaque photo, catégorie · lieu, titre et le chapeau de l'article (`chapeau` du front matter). Pas de filtres ni de lots. Images en WebP comme partout sur le site. Zoom au survol. Lien « Portfolio » du menu |
| Prestations | `prestations.html` | Depuis le 3 décembre 2026 (piste B « Le fil de la journée » de l'audit de l'offre) : deux chapitres d'album, le mariage en trois formules lues sur le déroulé de la journée, puis les séances (fiançailles et couple réunies). Voir « Prestations » |
| À propos | `a-propos.html` (layout `profile`) | Parcours, approche, formation auprès d'une photographe américaine (Leslie Maron). En « page d'album » depuis le 28 novembre 2026 (voir « À propos et Contact ») |
| Contact | `contact.html` (layout `profile`) | E-mail uniquement (`hello@lucathis.art`) + Instagram `@lucasmathisart`. En « une » depuis le 28 novembre 2026, place prévue pour le futur formulaire (voir « À propos et Contact ») |
| Mentions légales | `mentions-legales.html` | `noindex`, non analysée |

Articles (`articles/`, catégorie entre parenthèses) :
1. `mariage-laure-et-nicolas.html` (Mariage) : portraits de couple entre la cérémonie et la fête (palais Rohan)
2. `fiancailles-orangerie.html` (Fiançailles) : Julie et Adrien, parc de l'Orangerie
3. `mariage-cathedrale-strasbourg.html` (Mariage) : cérémonie de Laure et Nicolas à la cathédrale (crypte / chapelle Saint-Laurent)
4. `portraits-en-automne.html` (Séance de couple) : Mathilde et Tanguy, Neustadt, avec une grossesse

Le bloc d'invitation commun à toutes les pages est `_includes/contact-invitation.html`.

## Grille et espacements

- **Grille commune** (3 décembre 2026, demande de Lucas, `--grid-gutter` dans `_tokens.scss`) : douze colonnes sur la colonne centrale de 1200 px, gouttière de 40 px (24 px sur tablette). Les blocs placés côte à côte occupent des colonnes entières, pour que leurs bords s'alignent d'un bloc à l'autre : cartes du Portfolio de l'accueil (4 + 4 + 4), rangée Prestations de l'accueil (photo 4, texte à partir de la colonne 6), À propos de l'accueil (portrait 4, texte à partir de la colonne 6, comme la rangée Prestations), chapitres de Prestations (photo 5, texte à partir de la colonne 7, ou l'inverse) et étapes (3 × 4), ouverture d'À propos (portrait 5, texte à partir de la colonne 7), Contact (texte 8, carte 4, filet au milieu de la gouttière), Portfolio (6 + 6), ouverture des articles, bloc texte + photo et navigation de fin d'article (6 + 6). Exceptions voulues par Lucas : le texte des articles reste centré, aucune colonne de texte ne dépasse 600 px (`--reading-width`, y compris les introductions et le chapô de Contact), et les rangées de photos des articles (diptyques, triptyques) gardent les proportions des photos. Sur téléphone, une seule colonne.
- **Rythme vertical** (26 novembre 2026) : une seule échelle dans `_sass/_tokens.scss` (`--space-section`, `--space-section-inner`, `--space-block`, `--space-heading`, `--space-heading-after`), réduite sur mobile. L'utiliser pour tout nouvel espacement entre parties. Les filets de séparation occupent toute la largeur du contenu.
- **Espacements entre parties** (audit de cohérence, 3 décembre 2026) : deux valeurs seulement, `--space-section` (+ `--space-section-inner`) entre deux parties et `--space-block` entre les planches d'un même récit. Un filet entre les parties sur l'accueil et avant l'invitation ; pas de filet au-dessus de la FAQ de Prestations.

## Typographie

- **Polices des titres** (version « hybride », validée par Lucas le 28 novembre 2026, `_sass/_title-fonts.scss`) : le nom de la marque, partout où il apparaît (en-tête, menu mobile, pied de page, visionneuse), et les H1 des pages sont en Cormorant Garamond graisse 500 (`--font-brand`) ; tous les autres titres (sections, cartes, liste du Portfolio, fin d'article, FAQ) et le texte en EB Garamond (`--font-display`), réduits d'environ 10 % (`font-size-adjust: 0.36`) et en graisse 400.
- Exception, pour la lisibilité (validée par Lucas le 28 novembre 2026) : sur les cartes de l'accueil et du Portfolio, le titre est en graisse 500 et le chapeau (`standfirst`, `portfolio-accroche`) en romain et non en italique, sans espacement des lettres, interligne 1,55 (1,5 sur mobile) ; `_editorial.scss` et `_portfolio.scss`. Les chapeaux des articles restent en italique.
- **H1** (3 décembre 2026) : une seule taille pour toutes les pages sauf l'accueil, `--type-page-title` (`_tokens.scss`, environ 49 px à 1440 px, 36 px sur téléphone).
- **Échelle typographique sur mobile** (28 novembre 2026, `_sass/_type-mobile.scss`, tailles dans `_tokens.scss`) : texte 18 px, chapô 20 px, puis quatre tailles de titres (22, 26, 30 et 36 px). Une taille par niveau : un H1 dépasse toujours un titre de section, qui dépasse un titre de carte. Pour un nouveau titre sur mobile, utiliser ces variables (`--type-title-1` à `-4`, `--type-lead`).
- **Petit texte** (3 décembre 2026) : `--text-size-small` (1 rem) est la seule taille sous le texte courant (descriptions de la frise, ligne des séances de l'accueil, phrase de souplesse).
- **Étiquettes** : en capitales à 0,72 rem espacées de 0,13 em (3 décembre 2026).
- **Texte d'introduction en italique** (28 novembre 2026, demande de Lucas, `_sass/_page-top.scss`) : à toutes les largeurs, le texte sous le H1 des pages principales (accueil, Portfolio, Prestations, À propos, Contact) suit une seule règle (sur l'accueil, il est aligné à gauche dans la couverture), celle du chapô : EB Garamond italique, graisse 450, 1,25 rem (`--type-lead` sur téléphone), interligne 1,45, espacement 0,025 em, couleur des titres.
- Chiffres elzéviriens dans le texte courant, césure légère sur mobile (`_base.scss`). La typographie française automatique est décrite dans [`ton.md`](ton.md).

## Couleurs

- **Couleur secondaire** (3 décembre 2026, `--color-linen-ink` : #7a6f63, contraste 4,74:1 sur le papier) : le gris chaud de l'audit, un cran plus sombre. Réservée aux mots secondaires : lieux et points médians des étiquettes, date à côté de l'étiquette « Portfolio » de l'accueil, légende de la couverture, langue inactive du sélecteur FR / EN de l'en-tête (pas dans la bande de lin du menu mobile, où il se lirait mal).
- **Débordement élastique de Safari** (28 novembre 2026) : quand on tire la page au-delà de ses bords, Safari montre la couleur de fond de `html`. Le papier est donc dessiné en images (`_base.scss`) et la couleur de fond proprement dite ne sert qu'à ces zones : papier en haut, lin de la bande du pied de page en bas (`is-near-end` sur `html`, posé par `initializeOverscroll` dans `script.js` au-delà de la moitié de la page). `theme-color` (`head.html`) est le papier `#fcfbf8`.

## Le lin, signature de la direction artistique (27-28 novembre 2026)

Un lin clair (`assets/textures/album-linen.webp`, « Rough Linen » de Poly Haven, CC0, recoloré en lin naturel) évoque la toile d'un album de mariage relié.

- **Page d'album** : une bordure de lin fine, régulière et unie sur les quatre côtés, sans filet au bord du papier ni coins en onglet, le papier du site à l'intérieur, les commandes et textes à l'encre. Mixin partagé `linen.page($edge)` dans `_sass/_linen.scss` (10 px, 7 à 8 px sur mobile) ; ne pas recopier le code. La couleur sous la texture est `--color-linen` (`_tokens.scss`).
- **À garder rare** : le lin souligne les moments « album », il ne décore pas tout. Utilisé sur la couverture de l'accueil (`_cover.scss`), la visionneuse (la fenêtre entière est une page, `_photo-viewer.scss`), le bloc d'invitation au contact (`_closing.scss`), la bande du bas du pied de page (copyright et mentions légales, toute la largeur de l'écran, sans filet ; `_closing.scss`) et la bande du bas du menu mobile (e-mail et Instagram ; `_mobile-menu.scss`).
- Usages écartés par Lucas : voir [`histoire.md`](histoire.md). Ne pas les reproposer sans raison nouvelle.

## En-tête et navigation

- **Navigation** (décidée le 26 novembre 2026, `_sass/_breakpoints.scss`, `_header.scss`, `_navigation.scss`) : à toutes les largeurs, l'en-tête présente le titre centré dans la fenêtre, avec Accueil, Portfolio et Prestations à sa gauche, À propos et Contact à sa droite, Contact en bouton (27 novembre 2026 ; clés `side` et `cta` de `_data/navigation.yml`). Le titre garde sa taille et sa place.
- Jusqu'à 1200 px (limite alignée avec `assets/js/script.js`), les liens laissent place au bouton du menu mobile, toujours à droite ; en dessous, les liens ne tiendraient pas à côté du titre centré. Dans cette plage (décidé le 26 novembre 2026), le titre passe à gauche et le bouton du menu reste à droite.
- L'en-tête garde sa hauteur au défilement : l'amincir scintillait sur iPhone (28 novembre 2026, décidé par Lucas).
- Au-delà de 1200 px, les liens de l'en-tête s'alignent sur les bords de la colonne centrale du contenu, et non sur ceux de la fenêtre (28 novembre 2026, `_sass/_header.scss`).
- Sur mobile, l'en-tête respire davantage : 20 px au-dessus et au-dessous du titre (28 novembre 2026).
- **En-tête fixe** : toutes les pages, accueil compris, utilisent le même en-tête et la même navigation. Depuis le 26 novembre 2026, il est fixé en haut de la fenêtre (`_sass/_masthead.scss`, `initializeMasthead` dans `assets/js/script.js`). Un petit script en ligne, juste après l'en-tête (`_includes/header.html`), le fixe dès sa lecture, avant le premier affichage : sinon Firefox montrait un instant l'en-tête encore dans le flux (liens décalés sur grand écran, liens en ligne sur téléphone) (28 novembre 2026).
- Il est partout dans sa version fine, accueil compris depuis le 3 décembre 2026 (`home_cover: true` dans le front matter de l'accueil). L'ancien grand format avec sous-titre reste dans `header.html` et `_masthead.scss` pour une page sans couverture ; de même l'ancien H1 `.home-title`, le sous-titre de l'en-tête et les filets sous l'introduction ne servent plus sur l'accueil mais leur code reste pour une page sans couverture. Le H1 de l'accueil est celui de la couverture (voir « Accueil »).
- **Un seul filet fin** sous l'en-tête, sur toutes les pages et à toutes les largeurs (3 décembre 2026, décidé par Lucas). Sur l'accueil, la bordure de lin de la couverture marque le bas de l'en-tête : le filet n'apparaît qu'une fois la bordure de lin du bas de la couverture passée sous l'en-tête (classes `has-cover` et `is-at-cover`, `initializeHeaderRule` dans `script.js`) ; le menu mobile ouvert au-dessus de la couverture attend de même que sa page soit montée pour montrer sa ligne.
- L'en-tête du menu mobile reprend la disposition de l'en-tête (titre, bouton de fermeture à la place du bouton de menu), ainsi que sa hauteur et la taille de son titre au moment de l'ouverture.

## Menu mobile (28 novembre 2026, `_sass/_mobile-menu.scss`, validé par Lucas)

Une page du site, papier et encre (`--color-ink`). Il monte du bas de l'écran jusqu'à la rangée du titre, qui ne bouge pas ; les liens arrivent de droite à gauche, en partant du bas, et repartent dans l'ordre inverse à la fermeture ; un lien touché joue cette sortie avant de changer de page (`is-leaving` dans `script.js`). Les liens sont en bas et à droite, à portée de pouce, sur une même colonne qui commence au milieu de la largeur (l'e-mail et Instagram de la bande de lin sont alignés dessus). Contact y est un lien comme les autres (le bouton plein reste sur ordinateur). La page courante est en italique, précédée de la flèche de la visionneuse, qui pend à gauche sans rien décaler. Le bouton du menu se change en croix : ses deux traits se rejoignent puis pivotent, et l'inverse à la fermeture (animations `menu-close-*`, sans mouvement si l'animation réduite est demandée).

## Mouvement et interactions

- **Détails** (26 novembre 2026, revus le 27) : les cartes de l'accueil et du portfolio ne sont pas cliquables en entier, un indice de survol n'apparaît que sur le lien survolé (le titre change seulement de couleur ; la photo grossit légèrement quand on la survole elle-même). Les liens texte (`.text-link`) : au survol, le soulignement se rétracte vers le début des mots et la flèche avance un peu. En fin d'article, où toute la carte est un lien, le titre se souligne au survol de la carte ; la série des reportages y boucle (à partir de trois). Tous les boutons partagent la transition `--button-transition` (`_tokens.scss`) ; un bouton plein signifie un contact. Voir `_motion.scss`, sans mouvement si l'animation réduite est demandée.
- Deux filets (un court au-dessus d'un long, `ornament.html type="filets"`) closent chaque article (27 novembre 2026).
- **Finitions** (3 décembre 2026) : les questions de la FAQ de Prestations s'ouvrent (0,28 s, réponse en fondu) et se ferment (0,22 s) en douceur (`initializeFaq` dans `script.js` ; comportement natif sans JavaScript ou si l'animation réduite est demandée). Pas de flash gris au toucher des liens et boutons, sur tout le site (`-webkit-tap-highlight-color` sur `html`, `_base.scss`).

## Étiquettes et dates (28 novembre 2026, demande de Lucas)

- Une seule étiquette partagée, `_includes/kicker.html`, sur les cartes de l'accueil, la liste du Portfolio et l'ouverture des articles : catégorie · lieu, et en tête des articles seulement le mois et l'année de publication (`date` du front matter, mois en toutes lettres depuis `months` de `_data/translations.yml`) ; Lucas ne veut pas de date sur les cartes.
- Les lieux, les points médians et la date à côté de « Portfolio » sur l'accueil sont dans la couleur secondaire. Chaque partie, et chaque partie d'un lieu écrit « Strasbourg · Cathédrale Notre-Dame », reste d'un seul tenant : sur téléphone la ligne ne se coupe qu'après un point médian.
- Sur l'accueil, l'étiquette « Portfolio » de la rangée des reportages est suivie du mois et de l'année du reportage le plus récent (la `date` la plus tardive des articles), comme la date d'un numéro de journal, pour montrer que le site vit ; les deux dates concordent ainsi toujours (choix de Lucas, plutôt que la date de mise en ligne du site).
- Sur mobile (jusqu'à 800 px), seule l'étiquette « Portfolio » reste, centrée comme celles des autres blocs ; la date et « Tous les reportages → » sont masqués, et « Voir tous les reportages → » revient sous la bande de cartes (3 décembre 2026, décidé par Lucas, `_landing.scss` et `_cover.scss`).

## Haut de page sur téléphone (28 novembre 2026, validé par Lucas d'après l'accueil, `_sass/_page-top.scss`)

Jusqu'à 800 px, chaque page principale (sauf l'accueil, qui ouvre sur sa couverture depuis le 3 décembre 2026) ouvre de la même façon : étiquette en Source Sans, H1 centré en Cormorant Garamond, texte d'introduction en italique (même style que celui de l'accueil), puis les deux filets éditoriaux (`.page-top-mark`). Portfolio, Prestations, À propos (le bloc de titre passe au-dessus du portrait, et les filets qui suivaient l'ouverture sont masqués) et Contact. Les filets `.page-top-mark` n'existent que sur téléphone. Les étiquettes au-dessus du H1 (`.page-top-eyebrow` sur Portfolio, Prestations et Contact ; À propos a la sienne) sont affichées à toutes les largeurs depuis le 28 novembre 2026 (harmonisation des étiquettes, demande de Lucas), comme l'étiquette « À propos » au-dessus du titre du bloc À propos de l'accueil. À reprendre pour toute nouvelle page principale. Les articles ne sont pas concernés.

## Accueil « couverture » (3 décembre 2026, piste A de l'audit, itérée avec Lucas ; `_includes/home-cover.html`, `_sass/_cover.scss`)

- **Couverture** : une page d'album bordée de lin (`linen.page`) sur toute la largeur de la fenêtre, collée sous l'en-tête ; à l'intérieur, une photo horizontale (une verticale sur téléphone, `image_mobile`), une petite légende en italique en bas à droite, en texte simple et dans la couleur secondaire (masquée sur téléphone ; `caption_url` en ferait un lien, qui passe seulement à la couleur des titres au survol), puis le H1 (« Photographe de couples & mariages à Strasbourg », `subtitle` de `translations.yml`) en Cormorant, le texte d'introduction, le bouton « Écrire à Lucas » et « Lire leur histoire → » vers le reportage d'où vient la photo (il établit la photo de couverture comme la vraie une du journal). À changer avec la photo de couverture (`more`, `more_url`). Sur un écran en paysage plus large qu'un téléphone, toute la couverture tient dans le premier écran (la photo prend la hauteur restante).
- **Portfolio** : les trois reportages qui suivent celui de la couverture, du plus récent au plus ancien (règle décidée par Lucas le 3 décembre 2026, pour éviter le doublon avec la couverture ; avec quatre reportages, tous sont sur l'accueil), en cartes à photo verticale (4:5) : photo, étiquette et titre seulement (`article-card.html compact=true`). Cartes alignées par une sous-grille (`_cover.scss`). Sur téléphone, une bande qui défile au doigt (cartes de 76 % de large, arrêt sur chaque carte), reprise de la piste B de l'audit.
- **Ordre des blocs** : couverture, Portfolio, À propos, Prestations, invitation (À propos avant Prestations : on rencontre la personne avant l'offre). Sur téléphone, même respiration et même filet entre le Portfolio, À propos et Prestations, un peu plus d'air avant l'invitation.
- La sélection et l'ordre des reportages en une restent manuels : Lucas gère lui-même le choix éditorial.

## Prestations « Le fil de la journée » (3 décembre 2026, piste B de l'audit de l'offre, choisie par Lucas ; `_sass/_services.scss`, `_includes/day-timeline.html`)

Le contenu de l'offre (formules, prix, ce qui est affiché ou masqué) est dans [`offre.md`](offre.md).

- La page est un album en deux chapitres, comme À propos : « I · Le mariage » puis « II · Les séances ». Chaque chapitre associe une photo verticale (5 colonnes) à son texte ; sur ordinateur la photo prend exactement la hauteur du texte (480 px au moins), sans grands vides. Sur téléphone, la photo vient d'abord, bord à bord (640 px de haut au plus).
- Entre les deux, « Le fil de la journée » : une frise Préparatifs · Cérémonie · Vin d'honneur · Soirée, où chaque formule de mariage est une barre qui couvre ses moments, avec son prix ; « Le récit » s'estompe dans la soirée (elle n'en couvre que le début) et se détache sur une bande de papier chaud. Frise en italique à toutes les largeurs, en traits fins (3 px), noms des formules en graisse normale, prix et petites capitales allégés (3 décembre 2026, demande de Lucas : la frise paraissait trop grossière à côté du reste du site). Dessous : la phrase de souplesse, puis ce que comprend chaque formule en un court paragraphe « Après le mariage » (`.service-after`). Puis une planche de deux photos.
- Les séances (fiançailles et couple réunies) gardent leurs deux ancres (`#fiancailles`, `#couple`).
- La rangée Prestations de l'accueil reprend la frise en version courte (`day-timeline.html compact=true`, où « offerte » et « free » sont omis pour que chaque élément inclus tienne sur une ligne, choix de Lucas du 3 décembre 2026) à côté d'une photo verticale de mariage, sur la grille (4 colonnes, texte à partir de la 6e).
- **Étapes** « Comment ça se passe ? » : un seul déroulé en quatre étapes, `_data/etapes.yml` (fr, en) et `_includes/steps.html`, repris sur Prestations (quatre colonnes) et Contact (lignes).

## À propos et Contact (28 novembre 2026, PR #43, `_sass/_profile.scss`, choisis par Lucas parmi trois pistes dessinées)

Les deux pages reprennent la grille du site. Le layout `profile` ne fait qu'afficher le contenu.

- **À propos, « page d'album »** : planche d'ouverture (`.album-opening`) avec le portrait en pied à gauche (5/12) et, à droite, étiquette, H1 en Cormorant et chapô ; sur mobile, portrait (4:5, 480 px au plus) puis titre et chapô centrés. Les deux filets (`.album-mark`) ouvrent et ferment le récit. Chapitres (`.album-chapter`) dans la colonne de lecture de 600 px, chacun avec une étiquette numérotée en chiffres romains (« I · Parcours ») et un titre centrés. Entre les chapitres, des planches photo (`.album-plate`) : une paire de photos (`photo-row`, recadrées en 3:2) puis une grande photo légendée (`.album-plate-wide`, avec un lien `.text-link` vers le reportage d'où elle vient). Le bloc de lin d'invitation clôt la page.
- **Contact, « une »** : la grammaire de la une de l'accueil. Étiquette « Contact » au-dessus du H1, puis gabarit 2/3 + 1/3 séparé par un filet vertical (`.contact-layout`). Colonne principale : H1 et chapô (`.contact-head`), puis « Ce que vous pouvez me dire » et ses repères, le bouton e-mail, « Vos hésitations sont les bienvenues » et « Et ensuite ? » en étapes numérotées (`.contact-body`, `.contact-steps`). Colonne de côté (`.contact-card`) : portrait et carte « Me joindre » (`dl.contact-facts` : e-mail, réponse sous 48 h, Instagram, installé près de Strasbourg, déplacements). Sur mobile, la carte vient juste après le chapô. Le futur formulaire guidé prendra la place du bouton e-mail (commentaire dans `contact.html`), le bouton restant dessous. Ni flèche sur le bouton « Écrire un e-mail » ni ↗ sur le lien Instagram de la carte (retirés par Lucas le 28 novembre 2026).

## Articles « page d'album » (28 novembre 2026, souhait de Lucas)

- La présentation d'À propos sert de modèle aux articles, surtout les récits : planche d'ouverture (une photo verticale forte à gauche, étiquette, titre et chapô à droite), deux filets, chapitres numérotés dans la colonne étroite, planches photo (paires et grandes photos légendées) entre les chapitres, deux filets et invitation en fin de page.
- Les classes `album-*` sont dans `_sass/_album.scss`, partagé par À propos et les articles (ouverture « page d'album » du layout `article` avec `opening_image`) : les réutiliser sans les recopier. Depuis le 2 décembre 2026, une seule série de règles sert aux deux (texte d'ouverture, numéros et titres de chapitres, filets, planches) ; seules diffèrent l'ouverture (portrait à côté du texte, `.album-opening`, ou photo horizontale au-dessus, `.reportage-opening-wide`) et la façon d'écrire les chapitres (à la main sur À propos, `.album-chapter` ; comptés par le CSS dans les articles).
- Tous les articles, en français et en anglais, ont une ouverture « page d'album » (`opening_image`) ; dans le corps, chaque `.article-text-bloc` qui commence par un titre `h2.section-title` devient un chapitre numéroté (sauf `.article-practical`).

## Visionneuse (27 novembre 2026, `_sass/_photo-viewer.scss`)

Version « page d'album » : la fenêtre entière est une page bordée de lin, la photo imprimée sur le papier avec de larges marges et sans passe-partout, toutes les commandes à l'encre riche (`--viewer-ink`), le numéro dans le coin bas droit (il reste visible au repos). Sur le mur, le titre du reportage est séparé des photos par les deux filets éditoriaux, et les photos défilent sous la bande blanche du haut. Comportement de chargement : voir [`technique.md`](technique.md), « Images ».
