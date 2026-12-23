# CLAUDE.md — Site de Lucas Mathis Art (lucathis.art)

Site vitrine de Lucas Mathis, photographe de mariage en Alsace (il propose aussi des séances de fiançailles et de couple) (Lucas habite entre Saverne et Strasbourg). Jekyll 4.4 sur GitHub Pages, domaine `www.lucathis.art`. Tout le contenu est en français, avec une version anglaise dans `en/`.

Ce fichier est l'**index** de la mémoire de Claude sur le projet : les règles de travail, puis des liens vers les documents détaillés rangés dans `docs/`. Le lire en entier, puis lire les documents utiles à la tâche, avant toute modification. Le `README.md` documente déjà les commandes, la structure, les conventions CSS, l'ajout d'un article, le visualiseur de photos et le référencement : il fait foi, ne pas le dupliquer. La suite du travail prévu est décrite dans `PASSATION.md`.

## Documents de mémoire

| Document | Contenu | À lire avant de… |
|---|---|---|
| [`docs/ton.md`](docs/ton.md) | Voix de Lucas, guide de rédaction, vocabulaire, typographie française, conventions de rédaction, libellés | écrire, corriger ou traduire un texte |
| [`docs/charte-graphique.md`](docs/charte-graphique.md) | Direction artistique, polices, couleurs, lin, grille, espacements, composants, page par page | toucher au design, au HTML ou au CSS |
| [`docs/audience.md`](docs/audience.md) | À qui s'adresse le site, positionnement, objectif, référencement local et SEO | écrire un titre, une description, une page nouvelle |
| [`docs/offre.md`](docs/offre.md) | Formules, tarifs, faits confirmés par Lucas sur ses prestations | tout texte qui parle des prestations, des prix ou des délais |
| [`docs/technique.md`](docs/technique.md) | Jekyll, publication, version anglaise, plugins, images, données structurées | modifier la structure, publier, ajouter un article |
| [`docs/specifications-techniques.md`](docs/specifications-techniques.md) | Spécifications techniques détaillées : architecture, gabarits, données, bilingue, CSS/JS, CI, Git, procédures, dépannage, écarts relevés | toute intervention technique non triviale, déboguer |
| [`docs/histoire.md`](docs/histoire.md) | Historique : pistes essayées et écartées, code supprimé, anciennes valeurs, audit initial, coquilles corrigées | revenir sur un choix, reprendre une piste écartée |

Tenir cette mémoire à jour :

- Après chaque décision de Lucas, l'écrire dans le document concerné, avec sa date. Une information n'est écrite qu'à **un seul endroit** ; les autres documents y renvoient.
- Les documents de `docs/` décrivent l'état **actuel** et ses raisons ; ce qui a été essayé puis abandonné, supprimé ou remplacé va dans `docs/histoire.md`.
- Ce fichier ne garde que les règles qui valent pour toute tâche et les liens.

## 1. Règles de travail (prioritaires)

### Branches de travail (décidé par Lucas le 3 décembre 2026)

- Pour chaque tâche de développement, Lucas crée lui-même sur son Mac une branche `features/<nom-de-la-fonctionnalité>` (par exemple `features/prestations`), à partir de `main`. Si la copie locale est sur `main` ou `dev`, lui demander d'en créer une avant de modifier quoi que ce soit.
- Claude y travaille et itère avec Lucas sur cette branche, dans sa copie locale, et y commite par petits commits lisibles, signés du nom et de l'adresse de Lucas (voir « Session cloud reliée au Mac de Lucas ») et cosignés par Claude : les lignes `Co-Authored-By` et `Claude-Session` en fin de message, comme dans les commits précédents (confirmé par Lucas le 3 décembre 2026). Claude ne pousse pas, n'ouvre pas de PR et ne change pas de branche.
- Lucas ouvre ensuite lui-même la PR `features/…` → `dev`, puis `dev` → `main`.

### En local (Claude Code sur le Mac de Lucas)

- Travailler sur la branche `features/…` courante. Ne pas changer de branche sans demander.
- Commiter sur cette branche comme indiqué ci-dessus ; ne jamais lancer `git push`, `git merge`, `git rebase` ni `git reset`.

### Dans une session cloud (Claude Code sur le web, projets claude.ai)

- Si la session peut atteindre le Mac de Lucas, travailler sur sa branche `features/…` (voir ci-dessus). Sinon seulement, travailler sur une branche `claude/…`, par petits commits lisibles, et ouvrir une pull request vers `dev` pour relecture.
- Ne jamais pousser sur `main` ni sur `dev`, ne jamais fusionner une PR, pas de force push.

### Session cloud reliée au Mac de Lucas

- Quand une session cloud travaille dans la copie locale de Lucas (accès au dossier), y copier les fichiers modifiés et vérifier ensuite (somme de contrôle) que la copie locale contient bien la nouvelle version, puis commiter sur la branche `features/…`. Le terminal de cette copie n'a pas d'identité Git : signer les commits du nom et de l'adresse habituels de Lucas (`git -c user.name=… -c user.email=…`, repris de son historique), sans modifier sa configuration. Les opérations Git y demandent l'autorisation de suppression (fichiers de verrou).

### Partout

- Ne supprimer aucun fichier sans demande explicite.
- Répondre en français.
- Ne modifier que ce qui est demandé. Signaler les autres constats au lieu de les corriger.
- Soigner l'orthographe et les accents des textes : Lucas y est attentif.
- Ne rien publier ni déployer sans demande explicite (tout ce qui arrive sur `main` est déployé, voir `docs/technique.md`).
- Rendre compte brièvement : ce qui a changé, où, ce qu'il reste à valider par Lucas.
- **Ne pas réécrire la voix de Lucas** : on corrige, on structure, on propose. Les nouveaux textes sont soumis à relecture (voir `docs/ton.md`).
- **Ne jamais inventer de faits** : tarifs, durées de couverture, nombre de photos, délais de livraison, références, avis, chiffres. Tout élément inconnu est marqué `[à compléter]` et on interroge Lucas. Les seuls faits utilisables sont dans `docs/offre.md`.
- **Toute modification d'un texte français est à reporter dans sa version anglaise** (anglais britannique), et un nouvel article demande sa traduction (voir `docs/technique.md`, « Version anglaise »).
- Photos de clients (noms, visages) : ne pas ajouter de données personnelles non déjà publiées.

## 2. Lancer et vérifier

- `bundle exec jekyll serve --livereload`, puis http://127.0.0.1:4000. Lucas lance en général le serveur lui-même. Jekyll régénère le site à chaque modification ; redémarrer après un changement de `_config.yml` ou d'un plugin.
- `_site/` et `.jekyll-cache/` sont générés : ne pas les éditer ni les commiter.
- Pour tester sur un vrai téléphone : `bundle exec jekyll serve --livereload --host 0.0.0.0`, puis l'adresse du Mac (`ipconfig getifaddr en0`) suivie de `:4000` sur le téléphone (même Wi-Fi ; détails dans le README).
- Contrôler le rendu à trois largeurs, **mobile d'abord** (les futurs mariés consultent surtout sur téléphone) : 375 px, 800 px (limite mobile) et 1440 px.
- Vérifier les URL de production avec `JEKYLL_ENV=production bundle exec jekyll build`. Aucun lien ne doit pointer vers `http://127.0.0.1:4000/…` (un brouillon de Prestations en contenait ; le dépôt n'en contient aucun au 25 novembre 2026). Les liens internes passent par `relative_url`.
- Une PR vers `dev` ou `main` est construite et contrôlée par GitHub Actions (html-proofer, liens locaux) ; construire aussi en local pour vérifier le rendu.

## 3. Rôle de Claude

Consultant en design graphique, en rédaction et en marketing (ajouté par Lucas le 3 décembre 2026), puis exécutant des évolutions du site, en gardant la voix et les choix du photographe.

## 4. Priorités d'évolution (par ordre)

1. **Passe de correction** : coquilles restantes (voir `docs/histoire.md`, « Coquilles »).
2. **Page Prestations** : nouvelle version intégrée le 25 novembre 2026, refondue le 3 décembre 2026 en « Le fil de la journée » (voir `docs/charte-graphique.md` et `docs/offre.md`). Deux formules depuis le 12 décembre 2026 (La nouvelle, Le roman) ; séance de fiançailles offerte en 2027 (tarifs de lancement retirés le 23 décembre 2026). Reste à décider : l'album relié en lin (option sur demande ; format et prix après les essais d'impression). Le lien « Lire le détail d'un mariage pas à pas » est en commentaire dans `prestations.html`, à réactiver quand la page existera. La classe `.a-completer` (`_sass/_services.scss`) signale visiblement une information manquante.
3. **Contact** : formulaire guidé (date, lieu, type de projet, message) en gardant l'e-mail ; engagement de délai de réponse. Le site est statique sur GitHub Pages : le traitement du formulaire passe par un service tiers (à choisir avec Lucas : anti-spam, RGPD).
4. **Pages explicatives** (« Un mariage pas à pas », « Séance de fiançailles : à quoi s'attendre », « Séance de couple : à quoi s'attendre »), qui reçoivent les liens « Découvrir… ».
5. **Preuve sociale** : témoignages réels de couples (avec leur accord), sur l'accueil et Prestations.
6. **Contenu** : un **reportage de mariage complet** en récit ; le remonter en une du portfolio ; diversifier les couples ; équilibrer l'automne et les autres saisons.
7. **Cohérence « portraits »** : nouvelle offre ou retrait de la mention (voir `docs/offre.md`).
8. **Identité visuelle** : faire de la signature « gestes et regards » un fil graphique ; revoir le hero (fait le 3 décembre 2026 : couverture, voir `docs/charte-graphique.md`, « Accueil ») ; vérifier palette et typographie **après audit visuel**.
9. **Performance et référencement** : images responsives (WebP, `srcset`), polices WOFF2, JSON-LD.
10. **Archives** : fait le 27 novembre 2026 (portfolio en sommaire de magazine, sans filtres).

## 5. Questions ouvertes (à poser à Lucas, pas à deviner)

- A-t-il des témoignages de couples, et leur accord pour les publier ?
- Souhaite-t-il mettre en avant son aisance dans les mariages religieux traditionnels ?
- Formulaire de contact : acceptable ? Quel service et quelles contraintes RGPD ?
- Fiche Google Business Profile : Lucas la créera plus tard (vérification par vidéo en attente) ; en zone desservie, mêmes nom, e-mail et zones que `business` dans `_config.yml`.
- Mentions restantes de « portraits » dans `a-propos.html`, `contact.html` et la méta-description d'`archives.html`, à traiter avec lui (voir `docs/offre.md`).

Réglé : durées, volume de photos, livraison, délai de réponse, déplacements et réservation (voir `docs/offre.md`, « Faits confirmés »). La techno, le dépôt et le déploiement sont décrits dans `docs/technique.md`.
