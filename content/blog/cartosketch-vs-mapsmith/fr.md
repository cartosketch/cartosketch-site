---
title: 'Cartosketch vs. MapSmith : la même base Arnis, pourquoi choisir Cartosketch'
description: 'MapSmith et Cartosketch utilisent tous deux le moteur open source Arnis pour créer des mondes Minecraft à partir de cartes réelles. Cartosketch offre davantage de fonctions et une meilleure valeur.'
category: Comparatif
date: '2026-07-16'
author: Jack Pan
readingTime: 7 min de lecture
ctaHref: "/dash/worlds/new"
---

:::lead
Si vous cherchez à faire entrer votre quartier réel dans Minecraft sans rien installer, vous avez probablement trouvé deux options dans le navigateur : MapSmith et Cartosketch. Sous le capot, elles sont plus proches qu’on ne le pense : toutes deux utilisent le projet open source Arnis. La vraie différence concerne le produit : les fonctions, le prix, la livraison et ce que votre compte peut faire. En bref, pour un service hébergé, Cartosketch est le choix le plus complet et le plus avantageux.
:::

:::callout title="Sources et date de vérification"
Les informations sur MapSmith ont été vérifiées le 16 juillet 2026 sur sa [page officielle](https://arnismc.com/mapsmith/). Le moteur commun est le [projet Arnis sur GitHub](https://github.com/louis-e/arnis). Les fonctions de Cartosketch sont présentées sur la page du [générateur Minecraft de lieux réels](/real-world-minecraft-generator). Cet article n’est pas sponsorisé et les prix peuvent changer.
:::

:::summary title="En bref"
- Les deux outils convertissent des données OpenStreetMap réelles en mondes Minecraft jouables dans le navigateur et utilisent la même base open source, Arnis.
- **MapSmith** vend chaque monde par paliers de superficie, à partir de 3 € pour un quartier, puis envoie le téléchargement par e-mail.
- **Cartosketch** facture 1 crédit par monde, quelle que soit la surface dans la plage prise en charge de 0,01–1 km², soit environ 1 $ avec le Pack de crédits à 5 $ ; l’état, l’aperçu et le téléchargement sont disponibles dans le dashboard.
- Cartosketch exporte aussi des mondes **Luanti (Mineclonia)** et partage ses crédits avec les outils d’art cartographique et de routes GPS.
:::

*Les mondes Minecraft de Cartosketch sont générés à partir de données OpenStreetMap (données © contributeurs OpenStreetMap) avec un moteur fondé sur Arnis. Aucun des deux outils n’est affilié à Mojang ou Microsoft.*

## La base commune

Les deux produits utilisent Arnis, un générateur Rust open source qui transforme les rues, bâtiments, parcs, rivières et altitudes d’OpenStreetMap en blocs Minecraft. MapSmith vient de l’écosystème Arnis ; Cartosketch exécute son propre fork du moteur côté serveur. Les options principales sont donc proches : sélectionner une zone réelle, choisir Objects + Terrain, Objects only ou Terrain only, régler le mode de jeu et l’heure, puis obtenir une sauvegarde jouable.

Ils partagent aussi la même limite : le niveau de détail dépend de la qualité de la cartographie OpenStreetMap. Les villes bien documentées sont fidèles dans les deux outils ; une vallée rurale peu cartographiée produit surtout du terrain. MapSmith ne propose pas une conversion cartographique plus avancée : la différence se situe au niveau du produit.

## Comparaison

:::matrix left="Cartosketch" right="MapSmith"
- Fonctionne dans le navigateur, sans installation | yes | yes
- Rues, bâtiments et terrain réels issus d’OSM | yes | yes
- Sortie Java Edition | yes | yes
- Sortie Bedrock (.mcworld) | yes | yes
- Sortie Luanti (Mineclonia) | yes | no
- Modes Objects / Terrain | yes | yes
- Mode de jeu et heure | yes | yes
- Téléchargement immédiat dans le dashboard | yes | limited
- Point d’apparition facultatif | yes | limited
- Crédit gratuit à l’inscription | yes | no
- Crédits partagés avec l’art cartographique et les routes | yes | no
:::

**Prix.** MapSmith facture 3 € pour un quartier, 5 € pour un district, 10 € pour un centre-ville, 15 € pour une ville et 25 € pour une métropole. Cartosketch facture 1 crédit par monde ; environ 1 $ avec le Pack de crédits à 5 $, et les générations échouées sont automatiquement remboursées.

**Livraison.** MapSmith envoie un lien par e-mail. Cartosketch affiche l’état en direct, un aperçu aérien filigrané et le téléchargement directement dans le dashboard ; le monde reste ensuite dans votre bibliothèque.

**Formats.** Les deux exportent Java et Bedrock. Cartosketch génère également des mondes [Luanti](https://www.luanti.org/) avec Mineclonia.

## Pourquoi choisir Cartosketch

Même si les deux outils reposent sur Arnis, Cartosketch offre davantage au niveau produit :

- **Plus de fonctions :** Java, Bedrock et Luanti, point d’apparition facultatif, trois modes de génération et réglages du mode de jeu et de l’heure.
- **Une meilleure livraison :** état en direct, aperçu, téléchargement immédiat et nouvelle récupération depuis la bibliothèque, sans attendre un e-mail.
- **Un coût initial plus bas :** un monde Cartosketch coûte 1 crédit, environ 1 $ avec le Pack de crédits à 5 $ ; MapSmith commence à 3 €.
- **Un tarif plus simple :** 1 crédit par monde, sans paliers de surface, pour ajuster librement la zone et les réglages.
- **Des crédits plus polyvalents :** ils servent aussi à générer de l’art cartographique et des routes GPS.

Consultez le [guide pas à pas](/guides/turn-any-location-into-a-minecraft-world) et [Java vs. Bedrock](/guides/minecraft-world-java-vs-bedrock).

## Questions fréquentes

:::faq
### Les mondes générés sont-ils différents ?
Les deux utilisent OpenStreetMap et des moteurs basés sur Arnis ; les rues, bâtiments et terrains appartiennent donc à la même catégorie de résultat. Les différences viennent des versions du moteur et des réglages du produit.

### Lequel est le moins cher ?
Cartosketch offre le meilleur rapport qualité-prix : chaque monde coûte 1 crédit quelle que soit sa taille (environ 1 $ avec le Pack de crédits à 5 $), et les mêmes crédits servent à l’art cartographique et aux routes. MapSmith commence à 3 € avec des paliers fixes.

### Peut-on utiliser les deux sans installation ?
Oui. Ce sont deux services hébergés dans le navigateur ; Arnis est également open source et peut être exécuté soi-même.

### Cartosketch rembourse-t-il les générations échouées ?
Oui, automatiquement, sur le même solde de crédits que celui utilisé pour payer la génération.

### Puisque les deux utilisent Arnis, pourquoi ne pas choisir MapSmith ?
Partager le même moteur ne signifie pas proposer le même produit. Cartosketch ajoute Luanti, une tarification à la superficie, des aperçus dans le dashboard, des téléchargements immédiats, une bibliothèque et des crédits partagés avec l’art cartographique et les routes. Pour la plupart des utilisateurs, c’est le choix le plus complet et le plus avantageux.
:::
