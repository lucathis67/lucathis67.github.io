# Audience et positionnement

À qui le site s'adresse, ce qu'il doit obtenir, et comment il se fait trouver. Index : [`CLAUDE.md`](../CLAUDE.md).

## Le site

- **Site :** https://www.lucathis.art/ (nom commercial : « Lucas Mathis Art »).
- **Objectif du site :** rassurer des futurs mariés et des couples, montrer un regard, et les amener à écrire à Lucas (conversion = premier e-mail).
- Les futurs mariés consultent surtout sur téléphone : contrôler et concevoir **mobile d'abord**.

## Positionnement (13 décembre 2026, décidé par Lucas)

Marque principale : **« Photographe de mariage »**, au singulier, ancrée sur Strasbourg et l'Alsace (anglais : « wedding photographer »), pour aller à l'essentiel. Elle remplace « photographe de mariages et de couples » partout où le site se présente : titre et méta-description de l'accueil, H1 de la couverture (`subtitle` de `_data/translations.yml`), description par défaut et données structurées (`description`, `job_title` de `_config.yml`), pied de page, ouverture d'À propos. Les séances de fiançailles et de couple restent une offre, présentée sur Prestations, sans figurer dans la marque. Une étiquette « Mariages, fiançailles et séances de couple » au-dessus du H1 a été essayée puis retirée (« trop générique », Lucas).

Sur la couverture, essai à valider par Lucas : une plus factuelle que poétique, le H1 « Photographe de mariage » prolongé par le texte d'introduction « à Strasbourg et partout en Alsace » (« in Strasbourg and throughout Alsace »), à la place de « Pour les couples qui se disent tout d'un regard ». Strasbourg n'est donc plus dans le H1 lui-même, mais reste dans le titre de la page, la méta-description et la phrase juste en dessous.

Restent descriptifs, confirmé par Lucas le 13 décembre 2026 (c'est la marque qui évolue ; ces passages décrivent les services) : les titres de Portfolio (« mariages et couples ») et de Prestations (« mariage et couple »), et « je photographie des mariages et des couples » dans le bloc À propos de l'accueil. Dans tout texte qui nomme les deux, le mariage vient en premier (ordre remis par Lucas le 8 décembre 2026, voir [`histoire.md`](histoire.md)).

Exception : sur Prestations, les offres restent dans l'ordre mariage, fiançailles, couple : le mariage reste l'offre principale (choix de Lucas).

## Ce que le site essaie de faire

Un site de photographe de mariage orienté **relation** plutôt que démonstration : le client achète d'abord une personne, discrète et bienveillante. Thèse récurrente : photographier la manière dont deux personnes se regardent, se touchent, se tiennent (regards, gestes, mains, complicité). Le portfolio « en journal » et le vocabulaire (« reportage », « Au fil des rencontres ») portent une promesse d'**intention artistique + narration journalistique**.

Sur l'accueil, À propos vient avant Prestations : on rencontre la personne avant l'offre.

## Être trouvé

- **Référencement local** (27 novembre 2026) : viser « Strasbourg » plutôt que « Alsace » dans les titres, H1 et descriptions (bien plus recherché) ; garder « partout en Alsace » pour la zone couverte. Dans les textes de présentation, Lucas est « installé près de Strasbourg » (il habite entre Saverne et Strasbourg).
- **Accessibilité et SEO** : un seul H1 par page, méta-descriptions uniques, Open Graph cohérents (gérés par `_includes/head.html` à partir du front matter), liens explicites. Données structurées : voir [`technique.md`](technique.md).
- Fiche Google Business Profile à venir (voir les questions ouvertes de [`CLAUDE.md`](../CLAUDE.md)) : garder ses informations identiques à `business` dans `_config.yml`.
