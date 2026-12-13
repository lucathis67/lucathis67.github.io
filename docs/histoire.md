# Histoire du site

Ce qui a été essayé puis écarté, supprimé ou remplacé, les anciennes valeurs, et l'audit de départ. L'état actuel est dans les autres documents (index : [`CLAUDE.md`](../CLAUDE.md)). Avant de reproposer une idée, vérifier ici qu'elle n'a pas déjà été écartée par Lucas. Le code supprimé reste dans l'historique git.

## Chronologie des grandes étapes

- **24 novembre 2026** : convention des flèches (→ interne, ↗ externe).
- **25 novembre 2026** : PR #28 (`dev` → `main`) de corrections ; passe de coquilles dans l'arbre local ; faits sur les prestations confirmés par Lucas ; nouvelle page Prestations intégrée ; l'accueil abandonne le carrousel Glide et ouvre sur la une du journal ; l'ancien en-tête d'accueil à liens partagés et bouton Contact (`.split-cta`) est supprimé.
- **26 novembre 2026** : navigation à titre centré, en-tête fixe, typographie fine, rythme vertical.
- **27 novembre 2026** : Portfolio en sommaire de magazine, images WebP, données structurées, favicon, lin, visionneuse « page d'album », référencement local ; version anglaise retirée.
- **28 novembre 2026** : positionnement « couples et mariages » ; version anglaise rétablie (branche `traduction`) ; À propos et Contact refaits (PR #43) ; menu mobile papier ; polices des titres « hybrides » ; étiquettes et dates ; haut de page commun sur téléphone.
- **2 décembre 2026** : règles « page d'album » communes à À propos et aux articles.
- **3 décembre 2026** : accueil « couverture » (piste A), grille commune de douze colonnes, couleur secondaire, Prestations « Le fil de la journée » (piste B), nouveaux tarifs en trois formules, audit de cohérence (https://claude.ai/artifact/USqUiT5exXrEjuCS6sVFDN), flux de branches `features/…`, mémoire de Claude découpée en documents (`docs/`).
- **7 décembre 2026** : couverture de l'accueil en photo pleine hauteur avec carton de texte sur les écrans en paysage (option A, idée de Lucas) ; frise des formules en requêtes de conteneur.
- **8 décembre 2026** : retour à l'ordre « mariages et couples » partout (FR et EN), à la demande de Lucas. Du 28 novembre au 8 décembre, le site disait « couples et mariages » : Lucas avait plus de séances de couple à publier et espérait que ces couples le choisiraient ensuite pour leur mariage.
- **10 décembre 2026** : tarifs en « menu » sur Prestations et l'accueil (branche `features/refonte-ux`), à la place de la frise « Le fil de la journée » : le mot « mariage » n'apparaissait pas au-dessus des formules alors que les séances avaient une étiquette (remarque de Lucas). Le même jour, Prestations en deux chapitres jumeaux avec pages de titre, et photos du mariage de Julie et Adrien. Page Contact simplifiée (piste B « la une épurée »), avec un lien Pinterest.
- **12 décembre 2026** (branche `features/copywriting-pricing-2026`) : tarif de lancement pour la saison 2027, puis offre ramenée à deux formules. Abandonnés : **Le récit** (environ 10 h, jusqu'à l'ouverture du bal, séance de fiançailles offerte, 1 600 €), jugé « moins littéraire » par Lucas, et l'ancien **Roman** à 2 200 € (environ 12 h, séance offerte, album inclus). Le roman devient la journée entière à 1 600 €, l'album une option sur demande. Noms anglais abandonnés : The storiette (La nouvelle s'appelle désormais The story en anglais).

## Pistes écartées par Lucas

- **Portfolio** : une variante « mur » sur toute la largeur de la fenêtre (27 novembre 2026).
- **Navigation** : le menu latéral et la disposition « en ligne » avec titre à gauche.
- **En-tête** : l'amincir au défilement (scintillait sur iPhone, 28 novembre 2026) ; le double filet sous l'en-tête (28 novembre 2026, remplacé par un filet unique le 3 décembre 2026).
- **Lin** (27-28 novembre 2026) : une bande de lin sous l'en-tête (remplacée par un filet), un cadre de lin sur la rangée des tarifs de Prestations (trop chargé), un cadre de lin autour de tout le menu mobile ; sur la page d'album, le filet au bord du papier et les coins en onglet (retirés le 28 novembre 2026 pour plus de sobriété).
- **Couverture de l'accueil** : un cadre de lin autour de la photo seule (3 décembre 2026).
- **Polices des titres** : « EB Garamond seule » et « Cormorant partout », comparées le 28 novembre 2026 à la version hybride retenue.
- **Images** : un essai de compression WebP à 62 (jusqu'à 800 px) et 72 (au-delà), jugé trop dégradé à l'écran et annulé (27 novembre 2026) ; d'où la règle « jamais en dessous de 80 ».
- **Menu mobile** : l'ancien fond charbon (28 novembre 2026).
- **À propos et Contact** : l'ancien bandeau photo assombri avec le H1 imprimé dessus et le panneau qui le chevauchait (28 novembre 2026).
- **Contact** (10 décembre 2026, https://claude.ai/artifact/Guda71btANF4dv45ALjDKH) : piste A « la page simple » (une colonne centrée, petit portrait signé, liens sous un filet) et piste C « le portrait et la lettre » (grand portrait à gauche, questions I, II, III, étapes en quatre colonnes). Lucas a retenu la piste B en lui empruntant la signature « Lucas » de la piste A.
- **Contact, carte reliée** (13 décembre 2026, https://claude.ai/artifact/8eSg1ZAGJGYefFcEhYCj2q) : avant, la carte était nue (portrait et liens sur le papier), sur 4 colonnes, le texte sur 8 colonnes en deux blocs (`.contact-head` et `.contact-body`, sur deux rangées) séparés par 56 px (`--space-section-inner`), ce qui laissait environ 100 px de vide sous le chapô sur ordinateur ; sur téléphone, la carte suivait le chapô. Pistes écartées : B « l'ouverture d'album » (portrait relié sur 5 colonnes à gauche, comme À propos), C « la lettre reliée » (toute l'invitation dans une page de lin sur 12 colonnes), puis, autour de A, un encart plus grand : A1 (5 colonnes, liens empilés), A2 (6 colonnes, photo en 3:2), A3 (5 colonnes, prénom et liens sur une ligne). Lucas a gardé la taille de la carte de A avec le texte resserré (A4).

## Code et éléments supprimés ou remplacés

- **Accueil** : carrousel Glide et `.split-cta` (25 novembre 2026) ; l'ancien H1 `.home-title`, le sous-titre de l'en-tête et les filets sous l'introduction ne servent plus depuis le 3 décembre 2026 (code conservé, voir la charte). La rangée « À la une » est devenue « Portfolio » le 3 décembre 2026, la une étant désormais la couverture ; elle était masquée sur mobile depuis le 28 novembre 2026, avant le retour de l'étiquette et de la bande de cartes. Sur les cartes, le chapeau et le lien « Découvrir… » ont été retirés comme redondants avec le titre. Le lien « Voir les reportages → » de la couverture a été remplacé par « Lire leur histoire → » ; la légende de la couverture n'est plus un lien (3 décembre 2026). Sur les écrans en paysage, le H1 et l'introduction de la couverture étaient sous la photo, en deux colonnes (H1 à gauche, introduction et liens à droite) ; remplacé le 7 décembre 2026 par le carton posé sur la photo, car la photo n'avait plus que 426 px de haut à 1440 × 800. Options écartées dans l'étude (https://claude.ai/artifact/Hb53CChfwVGvunYQ3jLXmJ) : B, « double page » (texte à gauche, photo à droite sur toute la hauteur) ; C, « bandeau resserré » (titre, introduction et liens sur une ligne sous la photo). La frise des formules passait à la mise en page sur une ligne selon la largeur de la fenêtre (au-delà de 800 px) ; depuis le 7 décembre 2026, selon sa propre largeur.
- **Portfolio** : filtres et lots (`archive.js`, `archive-entry.html`, `_archive.scss`) supprimés le 28 novembre 2026 ; le champ `accroche` du front matter, qui ne servait plus, retiré le 3 décembre 2026.
- **Articles** : le fleuron de fin d'article, remplacé par les deux filets le 27 novembre 2026.
- **Images** : les anciennes `-800.jpg` et `-1600.jpg` des couvertures supprimées le 27 novembre 2026.
- **Visionneuse** : la galerie sombre (mur de bois, `$viewer-album`), les anciennes versions en lin (`_sauvegardes/`) et leurs textures (`wall-*.webp`) supprimées le 28 novembre 2026, à la demande de Lucas ; les options désactivées de `photo-viewer.js` (double page, page qui tourne lentement, passe-partout) retirées le même jour.
- **À propos et Contact** : `_includes/profile-hero.html` supprimé le 28 novembre 2026 ; sur Contact, la ligne d'étiquette `.page-label` avec le lien « Prestations et tarifs → » et son filet supprimée le même jour, à la demande de Lucas.
- **Contact** (10 décembre 2026) : la carte « Me joindre » sous le portrait (`dl.contact-facts` : E-mail, Réponse sous 48 h, Instagram, Installé près de Strasbourg, Déplacements partout en Alsace, ailleurs sur devis ; Lucas la trouvait brouillon), la liste « Ce que vous pouvez me dire » (`.contact-checklist`), la section « Vos hésitations sont les bienvenues » (fondues en un paragraphe) et le filet vertical entre les colonnes. Les 48 h restent dans l'étape 01, la zone dans le pied de page.
- **Prestations** (3 décembre 2026) : l'ancienne page laissait de grands vides ; la liste de repères de chaque formule est devenue un paragraphe « Après le mariage » ; les séances de fiançailles et de couple ne font plus qu'une offre.
- **Prestations avant les chapitres jumeaux** (3-10 décembre 2026) : les chapitres s'ouvraient sur une étiquette « I · Le mariage », « II · Les séances » ; la section des formules portait l'étiquette « Le fil de la journée » et un titre H2 ; « Trois formules, à partir de 1 100 € » et « 200 € la séance · environ une heure · toutes les images réussies · sous trois semaines » (`.service-from`) donnaient les prix dans le texte des chapitres ; le bouton du mariage était dans le chapitre, avant les formules. Photos : Laure et Nicolas (laure-nicolas-15 pour le chapitre, laure-nicolas-11 et mariage-cathedrale-365 pour la planche). Styles `.service-from`, `.service-from-details` et `.service-chapter-number` supprimés le même jour. Jusqu'au 10 décembre 2026 aussi, « Après le mariage » et le bouton suivaient le menu en colonne centrée, et une planche de deux photos (`.service-plate` : Julie et Adrien devant l'autel, schauenberg-15, et leur sortie sous les raquettes, schauenberg-28) fermait le chapitre du mariage ; Lucas a préféré une seule photo à côté du texte et du bouton (planche et styles `.service-plate` retirés). Jusqu'au même jour, chaque photo était livrée « en couleurs et en noir et blanc », mention retirée de « Après le mariage » et de l'étape 4 de « Comment ça se passe ? » (`_data/etapes.yml`). Pistes écartées de l'étude (https://claude.ai/artifact/QCcgzptkJ2GWM2pZvmKmvV) : B « les tarifs d'abord », C « sommaire et intercalaires en lin ».
- **Frise « Le fil de la journée »** (3-10 décembre 2026) : chaque formule de mariage était une barre posée sur les moments Préparatifs · Cérémonie · Vin d'honneur · Soirée, « Le récit » s'estompant dans la soirée sur une bande de papier chaud ; version courte sur l'accueil, suivie de la ligne « Séances de fiançailles et de couple : 200 € » (`.home-services-sessions`). Remplacée le 10 décembre 2026 par le menu. `_includes/day-timeline.html`, ses styles (`_sass/_services.scss`, « Timeline »), `.home-services-sessions` et les champs `moments`, `moments_label`, `from`, `to`, `partial` et `wedding_from` de `_data/offres.yml` ont été supprimés le 10 décembre 2026, à la demande de Lucas (dans l'historique git, commit précédent `251a7e9`). Pistes écartées de l'étude (https://claude.ai/artifact/JLSAwfLp3PBtcAFA1WGUa6) : premier tour A « le titre dit mariage », B « deux rubriques jumelles » (idée gardée), C « la carte » (allure gardée) ; deuxième tour 1 « la carte au fil du jour », 2 « la carte et sa frise ».
- **« Comment ça se passe ? » avant le 10 décembre 2026** : étape 1 « Un premier échange » (« Vous m’écrivez… je vous réponds sous 48 h ») et étape 2 « Faire connaissance », fusionnées en « Faire connaissance » pour laisser l'étape 2 à « Réserver votre date » (contrat, acompte, paiement des séances), à la demande de Lucas. La FAQ de Prestations comptait quatre questions (poser, photos de couple le jour J, déplacements, délai de réservation) ; « De la cérémonie seule à la journée entière » est devenu « des moments clés à la journée entière ».
- **Étape 1 « Faire connaissance »** (10-13 décembre 2026) : renommée « Premiers échanges » (en anglais « Getting to know each other » → « First conversations ») le 13 décembre 2026, à la demande de Lucas : la section est informative et doit lever les doutes, le titre dit maintenant ce qui se passe.
- **Audit de l'« effet généré par IA »** (12 décembre 2026, https://claude.ai/artifact/GcM6a7891mK53xkghcQsNd ; points 1 à 9 validés par Lucas, il garde la main sur les formules du point 10) :
  - **Étiquettes** : `_includes/kicker.html` (catégorie · lieu · mois et année, en capitales) supprimé des cartes de l'accueil, du Portfolio et de l'ouverture des articles, avec ses styles (`.kicker…` dans `_base.scss`) et la liste `months` de `translations.yml`. Supprimés aussi : « Portfolio · décembre 2026 » au-dessus des reportages de l'accueil (date du reportage le plus récent), les étiquettes « À propos » et « Prestations » de l'accueil, « Faisons connaissance » (`invitation_eyebrow`), « Restons en contact » (`footer_contact`), « I · Mon parcours » et suivantes sur À propos, « ← Reportage précédent / Reportage suivant → » en capitales.
  - **Liens** : flèche → de tous les liens internes ; animations du soulignement qui se rétractait vers le début des mots, de la flèche qui avançait, de la flèche ↗ qui partait en diagonale (idée du 10 décembre 2026), du soulignement du titre en fin d'article. « Tous les reportages → » (ordinateur) et « Voir tous les reportages → » (téléphone) remplacés par « Découvrir le portfolio ». Ancien survol : couleur du texte `#4d443c`, à peine différente de celle des titres. Supprimés aussi : le léger zoom (×1,03 en 900 ms) des photos des cartes au survol, et le soulignement des liens dans le texte des articles toujours en couleur secondaire (il suit désormais la couleur du lien). Soulignement des liens qui restait au survol en changeant de couleur (essai du 12 décembre 2026, remplacé le même jour par sa disparition). Liens du menu de l'en-tête au repos en couleur du texte (`--color-text`), survol qui fonçait vers la couleur des titres (`--color-heading`) et survol du menu mobile en transparence (opacité 0,75) : remplacés par la couleur secondaire. Filet au-dessus des trois cartes de l'accueil, ajouté puis retiré le même jour. Texte calé en haut de la photo (À propos et Prestations de l'accueil) ou en bas du portrait (ouverture d'À propos) : essayé le 12 décembre 2026, Lucas a rétabli le centrage vertical le même jour.
  - **Étapes** numérotées « 01 » à « 04 » (EB Garamond, gris pâle), remplacées par des chiffres romains.
  - **Accueil** : carton translucide (90 %, flou de 8 px, ombre douce) de la couverture, devenu opaque.
  - **Filets** (`ornament.html type="filets"`) retirés du haut des pages sur téléphone (`.page-top-mark`), de l'ouverture des articles, d'À propos (ouverture et fin), des pages de titre de Prestations et du menu des tarifs de l'accueil.
  - **Menu mobile** : l'ombre floue (`0 -10px 30px`) de la page qui monte, remplacée par un filet.
  - **Contact** : « Et ensuite ? » était dans la colonne principale, à côté de la colonne de côté qui s'arrêtait tôt.

## Anciennes valeurs de l'offre

- Mariage : 950 € pour 6 h, puis 100 € par heure supplémentaire (25 novembre 2026), remplacé le 3 décembre 2026 par les trois formules.
- Séance de fiançailles ou de couple : 150 € jusqu'au 3 décembre 2026.
- Livraison : 2 semaines pour les séances et 4 pour un mariage, jusqu'au 3 décembre 2026.

## Version anglaise

Retirée le 27 novembre 2026, rétablie le 28 novembre 2026 sur la branche `traduction`, mise à jour avec le contenu de ce jour-là.

## Audit initial (consultant, 25 novembre 2026)

Cette analyse repose sur le **texte** public des pages (structure, copie, alt). Le **rendu visuel** (couleurs, typographie, grille, rythme, mobile, performance perçue) n'avait **pas** encore été évalué. Plusieurs points ont été traités depuis (indiqués entre crochets).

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
1. **Prestations** : aucun tarif, aucune formule, aucun délai, aucun déroulé. Une version avec prix « à partir de » est prête (annexe de `PASSATION.md`). [Traité : formules et prix, 3 décembre 2026.]
2. **Contact** : e-mail seul. Pas de formulaire guidé, pas d'engagement de délai de réponse.
3. **Aucune preuve sociale** : ni avis ni témoignage ni chiffre.
4. **Peu de contenu** : 4 articles, dont 2 sur le même couple (Laure et Nicolas), soit 3 histoires de couple. Les archives proposent filtres par thème et chargement par lots pour un volume qui ne le justifie pas encore. [Filtres retirés le 28 novembre 2026.]
5. **Le portfolio met en une un portrait de couple**, pas un reportage de mariage. Pour un visiteur qui cherche un photographe de mariage, l'ordre est inversé.
6. **Aucun reportage de mariage complet** (préparatifs → cérémonie → vin d'honneur → soirée). Celui de la cathédrale ne couvre que la cérémonie.
7. **« Portraits » a disparu** : `_config.yml` (description, pied de page) annonce « mariages, couples et portraits », les prestations n'offrent que mariage, fiançailles et couple. [Réglé en partie le 25 novembre 2026, voir `offre.md`.]
8. **Formules qui se répètent** d'un article à l'autre (« Je crois profondément que… », « les photos prennent de la valeur avec les années », « vous reconnaître »).
9. **Le même bloc d'invitation** (`contact-invitation.html`) est repris mot pour mot partout et ne s'adapte pas à l'article.
10. **Le hero est un carrousel**, souvent peu regardé au-delà de la première image (il n'y a pas de défilement automatique). [Réglé le 25 novembre 2026 : l'accueil ouvre sur la une du journal, puis sur la couverture le 3 décembre 2026.]
11. **Les articles de conseil ne sont pas du reportage** : les tons diffèrent (pédagogique vs narratif). À séparer ou à assumer.

## Coquilles

Corrigées par la PR #28 (`dev` → `main`, ouverte au 25 novembre 2026) : « un petit mot **de** ce que » dans le bloc d'invitation ; dans `prestations.html` « profondément », « lors d'une promenade », « ou un lieu » ; « célébrer » dans le portfolio. « donnaient à » était déjà juste.

Corrigées le 25 novembre 2026 dans l'arbre de travail local, avec un scan complet du site (« séance de fiançailles », « arrière-plan », « portrait en pied », « par-dessus », « bulles de savon », « donnaient à », « regard : je suis », « rue du Moulin », minuscule après les deux-points du titre de Laure et Nicolas). Liste d'origine :
- `articles/fiancailles-orangerie.html` : « suffisament » → suffisamment ; **« +1. » parasite** après « promenade à deux… » ; « couleurs des parc » → parcs ; « tout aussi important » → « tout aussi importante » (rapporté à « la décision »).
- `articles/portraits-en-automne.html` : « Mathile » → Mathilde (2 alts) ; « Ginko » → Ginkgo (alt) ; « chercher a fabriquer » → « à fabriquer ».
- `articles/mariage-laure-et-nicolas.html` : « ballustrade » → balustrade (alt).
- `articles/mariage-cathedrale-strasbourg.html` : « receuillement » → recueillement (alt) ; « chefs-d'oeuvre » → chefs-d'œuvre ; « Choeur » → Chœur (alt).
- `archives.html` : « étincellants » → étincelants.
- Faire aussi un passage global (alts, méta-descriptions, `og:description`, `_config.yml`).
