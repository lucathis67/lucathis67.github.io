# Ton et rédaction

Comment écrire pour le site de Lucas Mathis Art. Index : [`CLAUDE.md`](../CLAUDE.md). Le positionnement et le public sont dans [`audience.md`](audience.md), les faits sur les prestations dans [`offre.md`](offre.md).

Rappel des règles de [`CLAUDE.md`](../CLAUDE.md) : ne pas réécrire la voix de Lucas (on corrige, on structure, on propose ; les nouveaux textes sont soumis à relecture), ne jamais inventer de faits, soigner l'orthographe et les accents.

## La voix de Lucas

- Voix très cohérente : chaleureuse, posée, première personne, vouvoiement.
- **Vouvoiement**, première personne (« je »), phrases douces et concrètes.
- Vocabulaire du site : lien, regard, gestes, complicité, faire connaissance, prendre le temps, se reconnaître, discret, bienveillant, soucieux du détail.
- **Varier** les formules récurrentes. Garder « Je crois… » là où il compte, pas à chaque page.
- Lucas trouve lourdes les formulations administratives (« jusqu'à environ le double ») : préférer des phrases à la première personne, simples et chaleureuses, comme le reste du site (25 novembre 2026).
- Différencier **conseil** (articles pédagogiques) et **reportage** (récit d'une journée).

## Typographie française

- Accents sur les majuscules (À, É), apostrophes typographiques (’), guillemets « », espaces insécables avant `:` `;` `?` `!` : ajoutées automatiquement à la construction (voir ci-dessous), il suffit d'écrire une espace ordinaire.
- **Typographie fine** (26 novembre 2026) : `_plugins/typographie.rb` transforme chaque page à la construction, sans toucher aux sources. Partout, l'apostrophe droite entre deux lettres devient ’ ; sur les pages en français, les espaces déjà présentes avant `;` `!` `?` `»` et après `«` deviennent des espaces fines insécables, et celle avant `:` une espace insécable. On peut donc écrire les textes simplement. Redémarrer `jekyll serve` après une modification du plugin.
- Mots à trait d'union insécables dans `translations.yml` par `<span class="nowrap">` (« allons-nous », « vous-mêmes ») (3 décembre 2026).
- Pas de point final aux H1 (le point d'exclamation d'À propos est voulu) (3 décembre 2026).

## Conventions de rédaction (audit de cohérence, 3 décembre 2026)

- « partout en Alsace » (pas « dans toute l'Alsace ») ;
- « la cathédrale » avec une minuscule ;
- « et » plutôt que « & » dans le texte courant et les titres d'onglet (« & » gardé dans le H1 de l'accueil) ;
- titres d'onglet sur le modèle « Sujet à Strasbourg | Lucas Mathis Art » ;
- descriptions d'articles sans « Découvrez ».

## Libellés

- **Boutons de contact** : « Écrire à Lucas » partout (invitation, accueil, Contact) : point de vue du visiteur, rappelle son nom. Sur Prestations seulement, « Vérifier mes disponibilités » pour les deux offres (choix de Lucas, 3 décembre 2026).
- Couverture de l'accueil : « Lire leur histoire » vers le reportage d'où vient la photo ; il fait écho au texte d'introduction (« des histoires d'amour ») (idée de Lucas, 3 décembre 2026).
- Sous les reportages de l'accueil : « Découvrir le portfolio », simple lien (12 décembre 2026, choix de Lucas). Les liens internes n'ont plus de flèche ; ↗ reste sur les liens externes.

## Textes alternatifs

Ceux du site sont exemplaires (précis, descriptifs). En écrire de même niveau pour tout nouveau visuel.

## Traduction

La version anglaise est en anglais britannique (`en_GB`). Noms anglais des formules : The story (La nouvelle), The novel (Le roman), depuis le 12 décembre 2026. « Formules » se traduit par « collections », pas « packages » (choix de Lucas, 13 décembre 2026) ; « sur mesure » par « custom ». Mécanique des pages anglaises : [`technique.md`](technique.md), « Version anglaise ».
