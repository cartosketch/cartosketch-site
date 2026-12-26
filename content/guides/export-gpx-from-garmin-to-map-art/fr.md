---
title: Exporter un GPX Garmin et le transformer en carte artistique
description: Exportez une course, sortie vélo, randonnée ou trace depuis Garmin Connect, puis transformez le GPX exact en art d’itinéraire imprimable avec Cartosketch.
category: Guide d’itinéraire
date: '2026-06-29'
updated: '2026-10-24'
author: Jack Pan
readingTime: 6 min de lecture
ctaHref: "/dash/chats"
---

:::lead
Garmin contient déjà l’itinéraire qui compte : le marathon terminé, la montée préparée pendant des semaines, ou la sortie vélo dont vous parlez encore. Exportez le GPX, importez-le dans Cartosketch, et cette ligne exacte peut devenir une affiche d’itinéraire encadrée.
:::

:::summary title="Workflow rapide"
- Ouvrez l’activité dans Garmin Connect sur le web.
- Exportez l’activité ou le parcours au format GPX.
- Décrivez l’œuvre dans le [chat Cartosketch](/dash/chats), importez le GPX et vérifiez la proposition. Affinez les réglages dans l’éditeur, puis confirmez la génération et téléchargez.
:::

## 1. Exporter le GPX depuis Garmin Connect

Utilisez Garmin Connect sur le web pour l’export le plus fiable. Ouvrez l’activité ou le parcours à conserver, cherchez le menu d’export ou de paramètres, puis choisissez l’option GPX. L’interface Garmin change avec le temps ; le libellé exact peut varier. Ce qui compte est d’obtenir un fichier se terminant par `.gpx`.

Si Garmin propose plusieurs formats, choisissez GPX pour Cartosketch. Cartosketch prend aussi en charge FIT, mais GPX est plus simple à vérifier, partager et archiver.

## 2. Vérifier le fichier avant l’import

Le GPX doit représenter l’itinéraire que vous voulez afficher. Un fichier propre de course ou de sortie est souvent parfait. Si l’activité contient un échauffement, de mauvais points GPS ou une longue marche après l’arrivée, nettoyez-la dans votre éditeur d’itinéraire avant l’export.

Pour un cadeau, la meilleure source est souvent le GPX officiel de la course ou une activité propre de la personne qui l’a terminée.

## 3. L’importer dans Cartosketch

1. Ouvrez le [chat Cartosketch](/dash/chats), décrivez votre affiche et joignez le fichier GPX ou FIT. Le tracé vient de ce fichier ; un nom de lieu ou une description ne suffit pas à fournir un itinéraire.
2. Vérifiez l’aperçu, le style, le format, la résolution et le coût en crédits. Utilisez « Edit all settings » pour ajuster la proposition. Watercolor et Vintage Map conviennent aux souvenirs ; Comic et Blueprint donnent un rendu plus marqué.
3. Ouvrez l’éditeur d’itinéraire lié pour affiner cadrage, style de carte, éclairage et libellés, et vérifier les statistiques importées. Durée et dénivelé dépendent des données du fichier source. Confirmez ensuite la génération dans le chat ou lancez-la depuis l’éditeur.
4. Vérifiez l’image terminée et téléchargez-la depuis l’éditeur. Vous pouvez aussi demander une retouche visuelle dans le chat et confirmer sa carte de modification avant de créer une nouvelle version.

Cartosketch dessine le tracé à partir des coordonnées GPX ou FIT sous forme de calque séparé et déterministe sur le fond artistique généré par IA. L’IA ne redessine ni n’invente la ligne. Les erreurs GPS de la source restent pertinentes ; rues, relief et littoral artistiques peuvent différer de la réalité. Le résultat n’est pas une carte de navigation.

:::compare before="/examples/route/marathon/input/blueprint-nyc-marathon.png" after="/examples/route/marathon/sketch/blueprint-nyc-marathon.jpg" alt="Marathon de New York en style blueprint" caption="Un itinéraire GPX devient une affiche blueprint tandis que la géométrie reste fixe." beforeLabel="GPX on Mapbox"
:::

## 4. Choisir le bon style

- Watercolor : idéal pour les cadeaux, souvenirs de voyage et affiches douces.
- Blueprint : idéal pour les marathons, affiches techniques et courses urbaines.
- Vintage Map : idéal pour les longues sorties, côtes et ambiances d’expédition.
- Comic : idéal pour les affiches contrastées et les partages sociaux.

La route reste la même. Le style change l’ambiance.

## 5. Télécharger et imprimer

Les comptes gratuits peuvent générer en 1K pour 1 crédit et choisir les dix formats courants. Un abonnement Plus/Pro actif ou un solde positif de crédits pack débloque le modèle d’image de meilleure qualité et la génération 1K/2K pour 1/2 crédits respectivement. Chaque niveau propose les mêmes dix formats : 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 et 21:9.

Les téléchargements gratuits sont des JPEG avec filigrane. Avec le droit de téléchargement sans filigrane, vous obtenez le PNG original sans filigrane. Une version déjà débloquée avec des crédits pack conserve ce droit une fois le solde épuisé.

Calculez le format d’impression à partir des dimensions réelles en pixels du fichier et des PPI visés par l’imprimeur : pixels ÷ PPI × 2,54 donne les centimètres de chaque côté. Ainsi, 2048 pixels à 300 PPI représentent environ 17,3 cm. « 2K » ne garantit pas une impression A3 ; prévoyez recadrage, marges et distance de lecture, puis vérifiez une épreuve.

## Questions fréquentes

:::faq
### Faut-il exporter GPX ou FIT depuis Garmin ?
Choisissez GPX quand c’est possible. Cartosketch accepte GPX et FIT, mais GPX est plus simple à prévisualiser, archiver et transférer.

### Puis-je utiliser une activité Garmin au lieu d’un parcours planifié ?
Oui. Une activité terminée est souvent la meilleure source, car c’est la ligne exacte que vous avez courue ou roulée. Supprimez simplement les points GPS erronés avant l’export.

### Cartosketch change-t-il la forme de la route ?
La ligne suit les coordonnées du fichier, y compris les éventuelles erreurs GPS. Vérifiez sa relation avec le fond artistique avant impression.
:::
