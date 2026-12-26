---
title: Transformer un itinéraire AllTrails en carte artistique imprimable
description: Téléchargez un GPX depuis AllTrails, importez-le dans Cartosketch et transformez une randonnée, un trail ou un trek en art mural généré par IA.
category: Guide d’itinéraire
date: '2026-06-29'
updated: '2026-10-24'
author: Jack Pan
readingTime: 6 min de lecture
ctaHref: "/dash/chats"
---

:::lead
Beaucoup de randonnées commencent sur AllTrails. Cartosketch transforme le sentier terminé en souvenir : crête, boucle, lac, sommet et retour deviennent une œuvre d’itinéraire imprimable.
:::

:::summary title="Workflow rapide"
- Ouvrez la carte, le sentier ou l’activité AllTrails à conserver.
- Téléchargez ou exportez l’itinéraire en GPX depuis l’interface web.
- Décrivez l’œuvre dans le [chat Cartosketch](/dash/chats), importez le GPX et vérifiez la proposition. Affinez les réglages dans l’éditeur, puis confirmez la génération et téléchargez.
:::

## 1. Télécharger le GPX depuis AllTrails

Utilisez AllTrails sur le web lorsque vous avez besoin d’un fichier GPX. Ouvrez le sentier, la carte enregistrée ou l’activité, puis cherchez le menu télécharger, exporter ou options et choisissez GPX. Le libellé exact peut varier selon le type de page et le compte, mais le fichier doit se terminer par `.gpx`.

Si vous avez à la fois une route recommandée et votre propre activité enregistrée, choisissez celle qui raconte la meilleure histoire. Une boucle officielle propre convient à une affiche générale ; votre activité enregistrée convient mieux à un souvenir personnel.

## 2. Garder le sentier lisible

Les itinéraires de randonnée peuvent contenir beaucoup de lacets et de petits tremblements GPS. Cela fait partie du charme, mais l’affiche finale doit rester claire. Si le GPX contient des pics bruités ou des points hors sentier accidentels, nettoyez-le avant l’import.

## 3. Importer dans Cartosketch

1. Ouvrez le [chat Cartosketch](/dash/chats), décrivez votre affiche et joignez le fichier GPX ou FIT. Le tracé vient de ce fichier ; un nom de lieu ou une description ne suffit pas à fournir un itinéraire.
2. Vérifiez l’aperçu, le style, le format, la résolution et le coût en crédits. Utilisez « Edit all settings » pour ajuster la proposition. Watercolor et Vintage Map conviennent aux souvenirs ; Comic et Blueprint donnent un rendu plus marqué.
3. Ouvrez l’éditeur d’itinéraire lié pour affiner cadrage, style de carte, éclairage et libellés, et vérifier les statistiques importées. Durée et dénivelé dépendent des données du fichier source. Confirmez ensuite la génération dans le chat ou lancez-la depuis l’éditeur.
4. Vérifiez l’image terminée et téléchargez-la depuis l’éditeur. Vous pouvez aussi demander une retouche visuelle dans le chat et confirmer sa carte de modification avant de créer une nouvelle version.

Cartosketch dessine le tracé à partir des coordonnées GPX ou FIT sous forme de calque séparé et déterministe sur le fond artistique généré par IA. L’IA ne redessine ni n’invente la ligne. Les erreurs GPS de la source restent pertinentes ; rues, relief et littoral artistiques peuvent différer de la réalité. Le résultat n’est pas une carte de navigation.

:::compare before="/examples/route/marathon/input/ink-wash-china-coast-marathon.png" after="/examples/route/marathon/sketch/ink-wash-china-coast-marathon.jpg" alt="Itinéraire côtier en style ink wash" caption="Les routes avec relief et littoral fonctionnent bien comme souvenir lorsque la ligne GPS reste exacte." beforeLabel="GPX on Mapbox"
:::

## Meilleurs styles pour les sentiers

- Ink Wash pour les montagnes, littoraux et terrains dramatiques.
- Watercolor pour les lacs, forêts et cadeaux plus doux.
- Topographic pour les randonnées où le dénivelé raconte l’histoire.
- Vintage Map pour les treks et souvenirs de parcs nationaux.

## Conseils cadeau et impression

Pour un sommet, une boucle autour d’un lac ou une randonnée en parc national, ajoutez le nom du sentier et la date dans votre mise en page après téléchargement. Utilisez un format portrait pour les ascensions, carré pour les boucles et paysage pour les traversées de crête.

Les comptes gratuits peuvent générer en 1K pour 1 crédit et choisir les dix formats courants. Un abonnement Plus/Pro actif ou un solde positif de crédits pack débloque le modèle d’image de meilleure qualité et la génération 1K/2K pour 1/2 crédits respectivement. Chaque niveau propose les mêmes dix formats : 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 et 21:9.

Les téléchargements gratuits sont des JPEG avec filigrane. Avec le droit de téléchargement sans filigrane, vous obtenez le PNG original sans filigrane. Une version déjà débloquée avec des crédits pack conserve ce droit une fois le solde épuisé.

Calculez le format d’impression à partir des dimensions réelles en pixels du fichier et des PPI visés par l’imprimeur : pixels ÷ PPI × 2,54 donne les centimètres de chaque côté. Ainsi, 2048 pixels à 300 PPI représentent environ 17,3 cm. « 2K » ne garantit pas une impression A3 ; prévoyez recadrage, marges et distance de lecture, puis vérifiez une épreuve.

## Questions fréquentes

:::faq
### Puis-je utiliser une activité AllTrails au lieu d’une page de sentier ?
Oui. Si vous avez enregistré votre propre randonnée, ce GPX est souvent plus personnel que la route recommandée, car c’est la ligne exacte que vous avez parcourue.

### Cartosketch se connecte-t-il directement à AllTrails ?
Non. Exportez le GPX depuis AllTrails, puis importez le fichier dans Cartosketch.

### La carte inclura-t-elle le terrain ?
Oui. L’IA crée le fond artistique ; la ligne est dessinée séparément à partir des coordonnées importées. Les détails environnants peuvent différer de la réalité.
:::
