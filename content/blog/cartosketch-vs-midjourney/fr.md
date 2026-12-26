---
title: 'Cartosketch face à Midjourney pour l''art cartographique : un comparatif honnête'
description: Midjourney est le générateur d'images IA le plus populaire — mais sait-il
  restituer le tracé réel de votre ville ou de votre marathon ? Comparaison côte à
  côte sur les cartes et les itinéraires GPS.
category: Comparatif
date: '2026-05-05'
author: Jack Pan
readingTime: 7 min de lecture
ctaHref: "/dash/maps/new"
---

:::lead
Midjourney est le générateur d'images IA le plus facile à admirer et le plus difficile à contrôler. Il peint une superbe ville à l'huile à partir de trois mots et d'une ambiance — mais demandez-lui de dessiner votre quartier, ou le tracé exact de votre marathon, et les coutures apparaissent. Ce guide compare Cartosketch et Midjourney sur la seule chose que les outils d'images IA réussissent rarement : la géographie réelle.
:::

:::summary title="En bref"
- Midjourney génère des images stylées à partir de texte ; il n'a aucune notion de vue cartographique réelle ni de fichier GPX.
- Cartosketch part d'une vraie capture Mapbox (pour les lieux) ou d'une vraie trace GPX (pour les itinéraires), puis la restyle — les rues, côtes et tracés restent exacts.
- Utilisez Midjourney pour les scènes imaginées et le concept art. Utilisez Cartosketch quand le lieu doit être le vrai lieu.
:::

## Là où Midjourney brille

La force de Midjourney, c'est l'imagination ouverte. Pour une ville fictive, un paysage onirique, un visuel d'ambiance pour une présentation ou une pochette d'album, difficile de faire mieux. Le modèle a un sens inhabituel de la lumière, de la composition et de la matière picturale, et la boucle prompt-image est rapide. Pour tout ce qui n'a pas besoin de coïncider avec un lieu réel, cette souplesse est un vrai atout.

## Là où ça déraille sur les cartes

Dès que le lieu doit être réel, Midjourney se heurte à un problème structurel : il n'a pas de carte. Demander « aquarelle vue de dessus de Central Park » donne quelque chose qui ressemble à un parc — arbres, allées, étang — mais les allées sont inventées. La terrasse de Bethesda ne sera pas à sa vraie place. Le Reservoir peut avoir la mauvaise forme. Les références d'image (--cref / --sref) orientent le look, pas le plan. Aucun équivalent d'un ancrage sur une vérité cartographique réelle.

Cartosketch fonctionne à l'envers. Le point de départ est une vue Mapbox que vous cadrez vous-même — Standard ou Satellite, avec zoom, orientation et inclinaison — et cette vue est capturée et envoyée au modèle comme base géométrique. L'IA restyle ce qui est déjà là ; elle n'invente pas les rues. Le comparatif ci-dessous montre la capture Mapbox réelle à côté de l'image générée pour le même cadrage de Central Park.

:::compare before="/examples/map/styles/oil-painting-central-park-input.png" after="/examples/map/styles/oil-painting-central-park-sketch.jpg" alt="Central Park, New York, en style peinture à l'huile" caption="Central Park, New York — la capture Mapbox à gauche est la vérité de référence ; seul le rendu change." beforeLabel="Mapbox"
:::

## Et sur les itinéraires GPS

Les itinéraires sont encore plus difficiles pour les outils pilotés par prompt. Un parcours de marathon est une polyligne précise — chaque virage, chaque boucle, chaque aller-retour — et impossible d'envoyer un GPX à Midjourney. Au mieux, vous le décrivez avec des mots (« parcours de marathon à travers le centre de Boston, vue de dessus, style BD ») en acceptant que le gribouillis obtenu n'ait rien à voir avec la course que vous avez réellement courue.

Cartosketch ingère le GPX directement. Le navigateur l'analyse, dessine la vraie trace sur une vue Mapbox, et c'est cette vue — avec l'itinéraire, la distance et le dénivelé déjà mis en page — que l'IA restyle. La ligne au mur est la ligne que vous avez courue.

:::compare before="/examples/route/marathon/input/comic-boston-marathon.png" after="/examples/route/marathon/sketch/comic-boston-marathon.jpg" alt="Marathon de Boston en style bande dessinée" caption="Marathon de Boston — la trace GPX exacte, restylée en bande dessinée. La géométrie du parcours est réelle, pas imaginée." beforeLabel="GPX on Mapbox"
:::

## Tableau de bord : point par point

Chaque outil l'emporte sur des axes différents — Cartosketch sur la géographie réelle et le flux de travail, Midjourney sur la qualité d'image ouverte. Voici le bilan honnête.

:::matrix left="Cartosketch" right="Midjourney"
## Géographie réelle
- Tracé réel des rues et des côtes préservé | yes | no
- Import d'itinéraire GPS (GPX / FIT) | yes | no
- Stats d'itinéraire en surimpression (distance, dénivelé, durée) | yes | no
## Qualité d'image et créativité
- Liberté créative ouverte | limited | yes
- Photoréalisme et texture picturale | limited | yes
- Styles soignés pensés pour la lisibilité cartographique | yes | limited
## Sortie, impression et coût
- Sortie en 2K | yes | yes
- Aucuns frais par image | yes | yes
- Usage commercial inclus sur les formules payantes | yes | limited
- Prise en main rapide (sans maîtrise du prompt) | yes | no
:::

## Quand utiliser lequel

:::callout title="Une règle simple"
Si l'image doit représenter un lieu réel — votre ville, votre parcours, un lieu de mariage, une ligne d'arrivée — utilisez Cartosketch. Si l'image doit évoquer un lieu qui n'a pas besoin d'exister, utilisez Midjourney. Ce ne sont pas vraiment des concurrents : ils résolvent des problèmes différents.
:::

## Comment fait Cartosketch

1. Pour un lieu : ouvrez Nouvelle carte, cherchez l'endroit, cadrez-le en Standard ou Satellite.
2. Pour un itinéraire : ouvrez Nouvel itinéraire et déposez un fichier GPX ou FIT (Strava, Garmin ou le fichier officiel de la course).
3. Choisissez un des styles soignés — aquarelle, BD, encre de Chine, ligne claire, blueprint, etc.
4. Générez. La géographie réelle est verrouillée par la capture ; l'IA restyle ce qui est déjà là.
5. Téléchargez jusqu'en 2K et imprimez. L'usage commercial est inclus sur chaque formule payante.

## Questions fréquentes

:::faq
### Midjourney peut-il dessiner une vraie carte de ville avec un prompt soigné ?
Il peut produire une image qui se lit comme cette ville, avec des repères reconnaissables à peu près au bon endroit. Mais il ne peut pas reproduire le tracé réel des rues — il n'a aucun ancrage cartographique. Cartosketch verrouille le tracé en utilisant une vraie capture Mapbox en entrée.

### Puis-je charger un GPX dans Midjourney ?
Non. Midjourney accepte du texte et des références image ; il n'a aucune notion de GPX ou FIT. Cartosketch ingère les deux nativement et dessine la trace réelle avant de restyler.

### Quel outil est meilleur pour de l'art mural ?
Ça dépend de ce que vous voulez accrocher. Un lieu réel — votre quartier, votre course, une côte de lune de miel — c'est le rôle de Cartosketch. Une scène purement imaginée, c'est celui de Midjourney.

### Cartosketch a-t-il vraiment son propre modèle ?
Cartosketch tourne sur Gemini en arrière-plan, mais la valeur est dans le pipeline autour : capture Mapbox, rendu GPX, bibliothèque de styles, filigrane et sortie 2K prête à imprimer. L'accès direct au modèle seul ne fournit rien de tout ça.
:::
