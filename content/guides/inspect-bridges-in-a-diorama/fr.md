---
title: "Pourquoi un pont peut sembler bouché sur une maquette 3D"
description: "Suivez Ponte Vecchio par le haut, puis descendez au niveau de la rivière. Trois études de la ville montrent où le pont, les supports et l'eau peuvent être trompeurs."
category: "Notes de terrain"
date: "2026-12-15"
author: "Jack Pan"
readingTime: "3 min de lecture"
ctaHref: "/dash/dioramas/new?lat=43.768&lng=11.2531&size=512"
coverImage: "/content-examples/2026-12/diorama/ponte-vecchio-top.jpg"
aiDisclosure: "Ces vues proviennent de la première version améliorée de trois modèles expérimentaux. Nous avons rendu de nouveaux angles de caméra à partir de ces fichiers. Les chiffres ne décrivent que la géométrie du modèle."
updated: '2026-12-26'
---

:::lead
Pouvez-vous tracer un itinéraire à travers le pont ? Pouvez-vous voir passer de l'eau en dessous ? Ils ressemblent à la même question jusqu'à ce que vous abaissez la caméra.
:::

Ces premiers rendus montrent comment lire le modèle. Pour votre propre scène, essayez 256 m pour un coin de rue ou 512 m pour les blocs environnants.

## Florence · Suivre les toits, puis l'eau

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-top.jpg" alt="Une rue entre deux rangées de toits traversant l'Arno" caption="D'en haut, le chemin entre les magasins rejoint les deux banques. Le toit cache le dessous."
:::

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-side.jpg" alt="Vue basse du même modèle de Florence avec une face brune solide au-dessus de l'eau" caption="De ce côté, un long mur semble rencontrer la rivière. Le modèle a perdu les travées ouvertes distinctives de ce point de vue."
:::

Une partie du problème est de savoir comment une route cartographiée traverse l'eau. Dans une exportation précoce, nous avons trouvé une bande de route au niveau de l'eau ainsi qu'un pont surélevé. La suppression de ce doublon a aidé, mais d'autres formes peuvent toujours remplir l'ouverture. Dans le modèle de Florence, un échantillon de géométrie a frappé juste **0.41 m** au-dessus de l'eau du modèle.

## Lucerne · Regardez entre les supports

:::image src="/content-examples/2026-12/diorama/lucerne-side.jpg" alt="Une passerelle couverte avec une série régulière de poteaux et une bande horizontale sombre" caption="Regardez sous le toit rouge. Vous pouvez voir la rive éloignée entre les poteaux et une bande sombre plus près de l'eau."
:::

Nous avons pris cinq lectures verticales le long de la moitié médiane d'une traversée cartographiée. Tous les cinq de cet exemple de Lucerne étaient 2.45 m. Une ligne d'échantillons peut manquer une bande continue à côté. Déplacez-vous latéralement pour vérifier quels sont les chiffres.

## Amsterdam · Trouver l'ouverture

:::image src="/content-examples/2026-12/diorama/amsterdam-side.jpg" alt="Une ouverture sous un court pont d'Amsterdam avec un bateau visible au-delà" caption="Un écart est visible entre les supports. Le bateau de l'autre côté rend la profondeur plus facile à voir."
:::

Les cinq échantillons ici lisent 3.95 m. Un échantillon mesure la première surface au-dessus de l'eau à un point. Il pourrait frapper une jetée, un bateau ou une décoration. Ni cette lecture ni un écart visible n'établissent une clairance dans le monde réel.

Commencez par [Le guide de cadrage](/guides/choose-a-diorama-area). Pour votre propre [Miniature du front de mer](/dash/dioramas/new?lat=43.768&lng=11.2531&size=512), laissez de l'eau des deux côtés du pont. Trouvez la route d'en haut, abaissez la caméra et tournez jusqu'à ce que vous puissiez voir la rive opposée. Si vous avez besoin d'une vue claire du croisement sur une impression, [Comparez Map et Diorama](/blog/map-art-diorama-comparison).

Données cartographiques © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), sous licence ODbL. [Sources du relief Mapzen](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
