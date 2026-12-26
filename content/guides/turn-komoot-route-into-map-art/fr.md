---
title: Transformer un itinéraire Komoot en carte artistique IA
description: Exportez une sortie ou un itinéraire planifié Komoot en GPX, importez-le dans Cartosketch et créez une affiche imprimable à partir de la trace exacte de vélo, randonnée ou course.
category: Guide d’itinéraire
date: '2026-06-29'
updated: '2026-10-24'
author: Jack Pan
readingTime: 6 min de lecture
ctaHref: "/dash/chats"
---

:::lead
Komoot est excellent pour planifier où rouler, marcher ou courir. Cartosketch intervient ensuite : transformer cet itinéraire en œuvre à imprimer, encadrer ou offrir.
:::

:::summary title="Workflow rapide"
- Ouvrez l’itinéraire ou la sortie Komoot sur le web.
- Exportez-le au format GPX.
- Décrivez l’œuvre dans le [chat Cartosketch](/dash/chats), importez le GPX et vérifiez la proposition. Affinez les réglages dans l’éditeur, puis confirmez la génération et téléchargez.
:::

## 1. Exporter le GPX depuis Komoot

Ouvrez l’itinéraire ou la sortie terminée dans l’app web Komoot, puis utilisez le menu d’export ou d’options pour télécharger le fichier GPX. Les libellés peuvent varier entre itinéraires planifiés et sorties terminées, mais l’objectif reste le même : enregistrer un fichier `.gpx` contenant la géométrie de l’itinéraire.

Pour une aventure planifiée, exportez l’itinéraire prévu. Pour un souvenir après le voyage, exportez la sortie terminée afin que l’affiche reflète ce qui s’est réellement passé.

## 2. Une route propre vaut mieux qu’une route compliquée

Avant l’import, vérifiez les boucles dupliquées, mauvais points de départ ou détours que vous ne voulez pas dans l’œuvre finale. Cartosketch préservera la forme, donc autant exporter une version propre.

## 3. Importer le GPX dans Cartosketch

1. Ouvrez le [chat Cartosketch](/dash/chats), décrivez votre affiche et joignez le fichier GPX ou FIT. Le tracé vient de ce fichier ; un nom de lieu ou une description ne suffit pas à fournir un itinéraire.
2. Vérifiez l’aperçu, le style, le format, la résolution et le coût en crédits. Utilisez « Edit all settings » pour ajuster la proposition. Watercolor et Vintage Map conviennent aux souvenirs ; Comic et Blueprint donnent un rendu plus marqué.
3. Ouvrez l’éditeur d’itinéraire lié pour affiner cadrage, style de carte, éclairage et libellés, et vérifier les statistiques importées. Durée et dénivelé dépendent des données du fichier source. Confirmez ensuite la génération dans le chat ou lancez-la depuis l’éditeur.
4. Vérifiez l’image terminée et téléchargez-la depuis l’éditeur. Vous pouvez aussi demander une retouche visuelle dans le chat et confirmer sa carte de modification avant de créer une nouvelle version.

Cartosketch dessine le tracé à partir des coordonnées GPX ou FIT sous forme de calque séparé et déterministe sur le fond artistique généré par IA. L’IA ne redessine ni n’invente la ligne. Les erreurs GPS de la source restent pertinentes ; rues, relief et littoral artistiques peuvent différer de la réalité. Le résultat n’est pas une carte de navigation.

:::compare before="/examples/route/marathon/input/vintage-map-lisbon-half-marathon.png" after="/examples/route/marathon/sketch/vintage-map-lisbon-half-marathon.jpg" alt="Trace GPX en style carte vintage" caption="La ligne GPX reste le sujet ; l’IA change la finition de la carte autour d’elle." beforeLabel="GPX on Mapbox"
:::

## Meilleurs styles pour les itinéraires Komoot

- Vintage Map pour le voyage à vélo, le gravel et les trajets sur plusieurs jours.
- Watercolor pour les randonnées panoramiques et souvenirs de voyage.
- Topographic quand le relief et le terrain font partie de l’histoire.
- Blueprint pour les sorties urbaines et boucles en ville.

## Imprimer ou partager la route terminée

Utilisez un format carré pour les réseaux sociaux, portrait pour une affiche encadrée, paysage pour les longs itinéraires point à point.

Les comptes gratuits peuvent générer en 1K pour 1 crédit et choisir les dix formats courants. Un abonnement Plus/Pro actif ou un solde positif de crédits pack débloque le modèle d’image de meilleure qualité et la génération 1K/2K pour 1/2 crédits respectivement. Chaque niveau propose les mêmes dix formats : 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 et 21:9.

Les téléchargements gratuits sont des JPEG avec filigrane. Avec le droit de téléchargement sans filigrane, vous obtenez le PNG original sans filigrane. Une version déjà débloquée avec des crédits pack conserve ce droit une fois le solde épuisé.

Calculez le format d’impression à partir des dimensions réelles en pixels du fichier et des PPI visés par l’imprimeur : pixels ÷ PPI × 2,54 donne les centimètres de chaque côté. Ainsi, 2048 pixels à 300 PPI représentent environ 17,3 cm. « 2K » ne garantit pas une impression A3 ; prévoyez recadrage, marges et distance de lecture, puis vérifiez une épreuve.

## Questions fréquentes

:::faq
### Puis-je utiliser un itinéraire Komoot planifié ?
Oui. Exportez l’itinéraire planifié en GPX et importez-le dans Cartosketch. Pour une affiche souvenir, une sortie terminée est souvent meilleure car elle montre le trajet réellement effectué.

### Cartosketch a-t-il besoin de mon compte Komoot ?
Non. Cartosketch a seulement besoin du fichier GPX exporté. Vous ne connectez pas votre compte Komoot.

### Que faire si l’itinéraire est très long ?
Les longues routes fonctionnent, mais choisissez un format paysage ou un grand portrait pour laisser de la place à toute la ligne. S’il contient beaucoup de petits détours, nettoyez-le avant l’export.
:::
