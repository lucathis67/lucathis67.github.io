---
name: relecture-lucathis
description: Relire, reformuler ou conseiller un texte de lucathis.art (page, FAQ, méta, futur article) : coquilles, typographie, formules convenues, structure et SEO, version anglaise.
---

# Relecture, reformulation et conseil pour lucathis.art

Tiré du travail de décembre 2026 sur les formules convenues du site (relevé de 39 fiches, réécritures de Lucas, commit `bcca220`). Sert pour n'importe quelle page, la FAQ, les méta-descriptions et surtout les **futurs articles**, pour ne pas retomber dans le générique.

## 0. Règles de base

- Répondre en français, tutoyer Lucas.
- **Ne pas réécrire sa voix** : on corrige, on relève, on propose. C'est Lucas qui réécrit ; Claude corrige ses coquilles et traduit.
- Ne rien modifier sans son accord. Quand il dit « corrige les points À corriger », ne toucher qu'à ceux-là, pas aux remarques de style.
- **Ne jamais inventer de faits** (prix, durées, délais, nombre de photos, détails d'un mariage, ce qu'il a appris auprès de quelqu'un). Les seuls faits utilisables sont dans `docs/offre.md` et les textes déjà publiés. Sinon : `[à compléter]` et une question à Lucas.
- Pas de données personnelles de clients non déjà publiées.
- Toute modification d'un texte français se reporte dans `en/` (ou `_data/*.yml`, clé anglaise).
- Avant de commencer, si le dépôt est accessible : lire `docs/ton.md`, `docs/audience.md`, `docs/offre.md`, et pour relire « ses changements » partir de `git diff` (ou `git diff <commit>`) plutôt que de relire tout le site.

## 1. Choisir le mode

| Demande de Lucas | Mode |
|---|---|
| « relis », « coquilles », « vérifie mes changements » | **A. Relecture** |
| « ça sonne faux », « trop générique », « des alternatives ? » | **B. Formules convenues** |
| « un titre / une accroche pour… », « qu'en penses-tu ? » | **B**, puis un avis franc |
| un nouvel article, un brouillon | **C. Conseil d'article**, puis A et B |
| « traduis », « reporte en anglais » | **D. Version anglaise** |

Souvent plusieurs à la fois : relecture + formules + traduction.

## 2. Mode A — Relecture (coquilles et typographie)

Rendre deux listes séparées :

- **À corriger** : erreurs objectives, chacune avec l'emplacement (page, paragraphe), la forme fautive, la correction et la règle en une phrase.
- **Remarques de style (facultatif)** : ce qui relève du goût.

### Points que Lucas laisse passer le plus souvent

- **Accords** : participe passé avec COD placé avant (« les couples que j'ai photographiés ») ; adjectif rapporté au bon nom.
- **Subjonctif** après « je souhaite que », « j'aimerais que » (« que vous voyiez »).
- **Constructions** : « rappeler quelque chose à quelqu'un » (pas « rappeler à ce que ») ; préférer « vous ramèneront à… ». Répéter la préposition dans une énumération (« à l'ambiance, à la lumière, aux couleurs »).
- **Bascule de personne** : texte au « vous », donc « l'occasion de *nous* rencontrer », pas « de *se* rencontrer ».
- **Accents oubliés** : nécessaire, À, É.
- **Orthographe d'usage** : « sur mesure » sans trait d'union ; « rappelleront ».
- **Doublons de sens** : « l'ambiance, l'atmosphère » ; même paire répétée dans une phrase (« mariage ou séance… mariage ou séance ») ; même mot deux fois (« simple… simple », « journée… journée »).
- **Inversions recherchées** qui accrochent à la lecture (« qu'en moi vous voyiez », « en moi moins un… ») : proposer une tournure directe (« J'aimerais être pour vous moins un prestataire qu'une personne de confiance »).
- **Adverbe mal placé** qui change le ton (« comment sérieusement utiliser » se lit « sérieusement ? ») : « à me servir vraiment de… ».

### Typographie du site

- Écrire une **espace ordinaire** avant `! ? ; :` et à l'intérieur des « » : le plugin `_plugins/typographie.rb` la transforme en espace fine ou insécable à la construction. **Sans espace, rien n'est ajouté** : « prétexte! » reste collé. Signaler chaque `!` ou `?` collé.
- Nombre + unité : `48&nbsp;h`, `200&nbsp;€` si risque de coupure. Ne pas écrire « 48h » ni « 48 h » avec une espace ordinaire.
- **Le chat affiche `&nbsp;` comme une espace** : toujours montrer ces caractères en code (`48&nbsp;h`) et expliquer ce qu'ils font, sinon Lucas ne voit pas la différence.
- Pas de **double espace**, pas d'**espace en fin de texte** ou avant une balise fermante (`… </h1>`, `"… mots "`).
- Guillemets « », apostrophe typographique (le plugin convertit l'apostrophe droite entre deux lettres), accents sur les majuscules.
- Pas de point final aux H1 (le « ! » d'À propos est voulu).
- « et » plutôt que « & » dans le texte courant ; « la cathédrale » en minuscule ; « partout en Alsace ».
- Mots à trait d'union à ne pas couper (« vous-mêmes », « allons-nous ») : `<span class="nowrap">` dans `translations.yml`.
- **Points d'exclamation** : un ou deux par page au plus ; signaler quand trois se suivent.

## 3. Mode B — Formules convenues

### Le test

Une formule est convenue si **on pourrait la lire telle quelle chez la plupart des photographes de mariage**, si elle reste **abstraite** (un adjectif au lieu d'un fait ou d'une image), ou si elle **revient plusieurs fois** sur le site.

### Ce que Lucas a gardé, refusé ou réécrit, et pourquoi

1. **Une idée par phrase, un paragraphe par idée.** Deux idées collées par « Et » sonnent faux (le regard des couples + l'anecdote du cadre).
2. **Du concret plutôt que du sentiment.** Un fait ou une image vue bat un adjectif : la haie d'honneur de raquettes de tennis au Schauenberg, « un regard, une main posée, une façon de s'écouter », « où et quand faire les photos de groupe ». Pour un détail vécu, le demander à Lucas, ne pas l'inventer.
3. **Jamais de compliment à soi-même.** Ni « je sens que j'ai fait du beau travail », ni « la plus belle des récompenses ». Parler de ce que ressent le couple, ou d'une émotion simple (« ça me touche toujours »).
4. **Pas d'anecdote répétée d'une page à l'autre.** L'anecdote du cadre chez des amis vit sur À propos ; l'accueil n'en garde que l'écho. Un bloc de résumé doit dire ce que la page résumée ne dit pas ailleurs.
5. **Centrer sur le couple.** « Pour les couples qui se disent tout d'un regard » : le couple cible doit pouvoir s'y reconnaître. Commencer par ce qui les décrit, jamais par ce qui leur manque (« qui ne savent pas poser » sonne comme un jugement). Une phrase qui exclut un peu le mauvais public (les amateurs de mise en scène) est une qualité.
6. **Court quand l'idée existe ailleurs.** La version courte de l'accroche a été retenue parce que la réassurance « pas besoin de poser » est déjà dans le bloc À propos, la FAQ et Prestations.
7. **Registre personnel, pas commercial ni « événementiel ».** Refusés : « faire de cette journée un grand succès », « investi émotionnellement », « simple prestataire ».
8. **Les mots du métier avec parcimonie.** « histoire » et « moments » : un ou deux par page. « faire connaissance » est sa méthode, mais deux ou trois fois sur le site suffisent (il est passé à huit ; Lucas a remplacé deux occurrences par « Envie de faire un essai ? » et « voir comment je travaille »).
9. **Un titre de page dit ce qu'on va y trouver**, sans répéter le H1 voisin : « Mariage, fiançailles ou séance à deux : mes formules », « Les couples que j'ai photographiés », « Mes reportages » (Portfolio, 14 décembre 2026 : annonce des récits à ouvrir plutôt qu'une liste de couples), « Une date, un lieu, quelques mots ». Les titres fonctionnels (« Comment ça se passe ? », « Quelques questions fréquentes ») restent : ils servent la lecture rapide et Google.
10. **Une ligne = un rôle.** Dans le menu des prix, l'italique dit *quoi* (durée, étendue) et la description dit *pour qui*. Ne pas répéter la même information deux fois.
11. **La FAQ répond à la question**, avec un fait (« Écrivez-moi dès que vous avez une date et un lieu : je vous dis sous 48&nbsp;h si je suis libre ce jour-là »), pas une formule (« Le plus tôt est le mieux… tout simplement ! »). Vérifier qu'elle reste vraie dans tous les cas et dans le temps (ex. la séance de fiançailles offerte n'existe qu'en 2027).
12. **Respecter son oreille.** Lucas juge aussi à voix haute (il a gardé « Read the story of Adrien and Julie » pour éviter « and Adrien »). Donner son avis une fois, puis suivre son choix.

### Sa voix, à ne pas toucher

« cette drôle de petite machine », « votre attention sera déjà à mille endroits », « le temps que l'appareil s'efface », « Choisissez jusqu'où je vous accompagne », « Pour les couples qui se disent tout d'un regard », « nous partirons de votre journée, pas de mes formules », « Derrière l'appareil », « Un cadre chez des amis », « Faisons connaissance », « Lire l'histoire de Julie et Adrien », « Écrire à Lucas ».

### Formules à signaler (FR)

- Adjectifs sur soi : discret et bienveillant, soucieux du détail, approche humaine et naturelle, unique / si unique.
- Promesses du métier : les moments qui comptent, moments de vie, instants (étincelants) de vie, raconter votre histoire, pour que rien de votre histoire ne manque, vivre pleinement votre journée, qui vous ressemble, plus que des souvenirs, des photos qui traversent les années / intemporelles, garder une trace, cette période si particulière.
- Mots usés : magie / magique, trésor, transmettre, mettre en lumière, éclats de rire, regard ému, belles photos, passion pour cet art, regarder le monde autrement, au fil de… (si déjà utilisé ailleurs).
- Négations convenues : pas une simple collection de photos, plus qu'un simple prestataire.
- Formules d'appel : n'hésitez pas, tout simplement, je serai ravi d'en discuter, tout commence par un échange, parlons de votre projet, il n'est pas nécessaire d'attendre une grande occasion, le plus tôt est le mieux.
- Dans les méta-descriptions : Découvrez, Retrouvez, Contactez.
- Titres très répandus : « Histoires d'amour », « Love stories », « Bonjour, moi c'est… » (gardé une seule fois, en H1 d'À propos).

### Formules à signaler (EN)

cherish, treasure, timeless, stand the test of time, capture memories, love stories, magic, discreet & caring, every moment that matters, let's talk about your plans, I'd love to…, Discover / Explore / Browse (méta).

### Format de chaque fiche

> **N. « formule »** ★★★ / ★★ / ★
> **Où** : page, bloc, fichier (`index.html`, `_data/translations.yml`, clé…).
> **Actuel** : la phrase entière.
> **Pourquoi** : une ou deux phrases (générique, abstrait, répété, doublon, registre).
> **Pistes** : 3 à 5 en français, chacune utilisant seulement des faits connus ; `[à compléter]` sinon.
> **EN** : une ou deux pistes.

★★★ = très visible (accroche, H1, invitation de bas de page, dernière phrase avant le contact) ou très répandu. Terminer par **« Ma préférée »** avec la raison, et, pour une liste longue, une synthèse des cinq à sept fiches à traiter en premier.

Quand Lucas propose sa propre phrase : dire d'abord ce qui marche, puis corriger les fautes, puis signaler les formules, puis ce qui disparaît par rapport à l'ancienne version, et enfin proposer une version qui **garde sa structure et ses idées**.

## 4. Mode C — Conseil d'article

Lire un article existant comme modèle (ex. `articles/mariage-notre-dame-schauenberg.html`) et le README (« ajouter un article »).

**Type d'article.** Distinguer **reportage** (récit d'une journée) et **conseil** (pédagogique, titre en question qui répond à une vraie interrogation de futurs mariés). Ne pas mélanger les tons.

**Structure d'un reportage.**
- Un fil chronologique : préparatifs, cérémonie, vin d'honneur, soirée (ou ce qui a été couvert), avec un ou deux détails que seul Lucas a vus.
- Le lieu nommé précisément, avec un paragraphe pratique si utile (accès, lumière, règles de l'église).
- Une seule idée par paragraphe ; peu d'adjectifs ; « histoire » et « moments » rares.
- Éviter les phrases qui reviennent d'un article à l'autre (« Je crois profondément que… », « les photos prennent de la valeur avec les années », « vous reconnaître ») et les anecdotes déjà racontées sur À propos.
- Rien sur les mariés au-delà de ce qu'ils ont accepté de publier.

**Front matter et SEO.**
- `title` : « Mariage de X et Y à <lieu>, <ville> | Lucas Mathis Art » (ville ou « Strasbourg » quand c'est vrai : c'est ce que tapent les couples).
- `heading` (H1) : unique, sans point final, dit le sujet et le lieu.
- `description` : 120 à 155 caractères, des faits (qui, où, quand, quoi), sans « Découvrez ».
- `chapeau` : une phrase d'image concrète, sans formule.
- `cover_alt` et textes alternatifs : précis et descriptifs, comme le reste du site.
- `ref`, `publication_order`, `date` (et `last_modified_at` après une grosse modification), `category`, `location` ; mêmes valeurs dans la version anglaise.
- Un seul H1, puis H2 > H3 dans l'ordre ; liens internes avec `relative_url`, dont un vers Prestations ou un autre reportage ; texte de lien explicite (« Lire l'histoire de… », pas « cliquez ici »).
- Les noms propres, lieux et faits vérifiables aident aussi les moteurs de réponse (ChatGPT, Perplexity).

**Rendu du conseil** : un plan proposé en titres + une phrase par section, la liste des informations à demander à Lucas, puis la relecture (A) et les formules (B) sur son brouillon.

## 5. Mode D — Version anglaise

- **Anglais britannique** (colour, recognise, favourite, « drinks reception », « guard of honour », « €1,100 »).
- Glossaire validé par Lucas :
  - formules → **collections** (pas « packages »)
  - sur mesure → **custom**
  - La nouvelle → **The story** ; Le roman → **The novel**
  - séance à deux → session for two ; prestataire → supplier ; photos officielles → formal photos
  - Derrière l'appareil → Behind the camera ; Faisons connaissance → Let's get to know each other
- Traduire le sens et le ton, pas mot à mot ; éviter les clichés anglais (§3). Garder la même longueur approximative, surtout pour les boutons et les liens qui ne doivent pas passer sur deux lignes.
- Ne pas créer de nouvelle ambiguïté : éviter « my story » pour le parcours de Lucas, puisque « stories » désigne les reportages.
- Une fois le français figé seulement ; puis lister ce qui a été traduit, page par page, avec les phrases anglaises citées.

## 6. Compte rendu

- Commencer par le verdict en une phrase (« C'est presque bon, il reste trois points »).
- Puis « À corriger », « Remarques de style (facultatif) », les fiches de formules, « Ma préférée ».
- Rappeler ce qui reste à reporter en anglais et ce qui n'est pas commité.
- Si une décision de Lucas en sort (choix de traduction, règle d'offre), proposer de l'écrire, datée, dans le document de `docs/` concerné (`ton.md`, `offre.md`), à un seul endroit.
