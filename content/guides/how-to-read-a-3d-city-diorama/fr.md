---
title: "Comment lire une maquette urbaine en 3D"
description: "Faites glisser quatre curseurs pour voir quels détails proviennent d'une carte et lesquels l'artiste déduit, de l'horizon de Francfort aux flèches de la cathédrale de Milan."
category: "Notes de terrain"
date: '2026-12-14'
updated: '2026-12-26'
author: Jack Pan
readingTime: "3 min de lecture"
ctaHref: "/dash/dioramas/new"
aiDisclosure: "Ces premières études Diorama montrent des modèles 3D construits à partir de données OpenStreetMap. L'IA a ajouté des détails sur le toit, la façade et la rue."
---

Prêt à en faire un ? [Vérifiez un London Square, créez un modèle et téléchargez-le](/guides/create-a-3d-city-diorama).

Ces premiers rendus montrent comment lire le modèle. Pour votre propre scène, essayez 256 m pour un coin de rue ou 512 m pour les blocs environnants.

:::lead
Commencez sur la pelouse à l'extérieur du Reichstag à Berlin. Faites glisser le curseur d'un bout à l'autre et suivez un chemin diagonal à travers l'herbe. La jonction reste placée alors que les blocs pâles au bout du chemin deviennent un bâtiment avec un dôme de verre. Faites glisser à nouveau, cette fois en regardant juste le dôme.
:::

:::compare before="/content-examples/2026-12/diorama/berlin-base-1.jpg" after="/content-examples/2026-12/diorama/berlin-a-1.jpg" alt="La pelouse, les sentiers, les quatre tours d'angle et le dôme central du Reichstag à Berlin" caption="Berlin, une vue rapprochée d'une place 512 m. Les deux rendus partagent les mêmes volumes de construction et la même position de la caméra." beforeLabel="Modèle de base" afterLabel="Avec des détails"
:::

Nous avons construit un modèle de base pour chacun des 12 quartiers et généré deux fois les détails pour chaque emplacement. Les trois premiers curseurs montrent ce que les détails ajoutent. Le dernier vous permet de repérer les différences entre les deux versions de la même cathédrale.

## 1. Trouvez les lignes qui restent en place

Dans cette vue large de Francfort, trouvez l'espace vert au premier plan et la route qui coupe en diagonale à travers le bloc à côté. Suivez les coins du bâtiment de chaque côté de cette route. Est-ce qu'ils s'alignent toujours lorsque les fenêtres apparaissent ?

:::compare before="/content-examples/2026-12/diorama/frankfurt-base-0.jpg" after="/content-examples/2026-12/diorama/frankfurt-a-0.jpg" alt="Routes diagonales, pelouses et un ensemble de tours dans le quartier bancaire de Francfort" caption="Francfort, un carré 512 m. Observez les écarts entre les tours sur la droite, puis comparez les bandes de fenêtres et les toits." beforeLabel="Modèle de base" afterLabel="Avec des détails"
:::

Si les deux vues s'alignent, l'étape de détail a préservé la mise en page. Le modèle de base peut encore contenir des erreurs. Sur les 256 volumes de construction ici, 76 manquaient à la fois d'une hauteur et d'un décompte. Nous avons utilisé une hauteur par défaut de 8 m pour ces volumes. La vérification de la ligne d'horizon par rapport à la ville réelle nécessite une référence séparée.

### Pouvez-vous repérer une hauteur estimée ?

:::image src="/content-examples/2026-12/diorama/basel.png" alt="Toits en pente rouge et deux grands toits plats le long des rues d'une miniature de Bâle" caption="Bâle, Suisse. La vérification de la zone pour cette première étude 256 m estimait 127 sur 218 hauteurs de bâtiments, soit environ 58 %."
:::

Choisissez un toit rouge à côté d’un toit plat. Quelle hauteur vient de la carte ? Les deux toits ont le même rendu. Le pourcentage concerne toute la zone. Si la hauteur d’une tour compte, vérifiez-la sur une photo de référence avant de [choisir le cadrage](/guides/choose-a-diorama-area).

## 2. Recherchez le détail qui donne un point de repère

Cachez le côté coloré du Panthéon à Rome. Pouvez-vous l'identifier à partir de la salle ronde et du porche rectangulaire en saillie devant ? Révélez lentement le toit. Quel détail fait que le bâtiment s'enclenche pour vous ?

:::compare before="/content-examples/2026-12/diorama/rome-base-1.jpg" after="/content-examples/2026-12/diorama/rome-a-1.jpg" alt="La salle circulaire du Panthéon à Rome avec un dôme gris et un cercle sombre à la couronne" caption="Rome, une place 256 m. Le cercle sombre marque l'oculus. Cette vue à elle seule ne peut pas vous dire si le maillage a une ouverture à travers le toit." beforeLabel="Modèle de base" afterLabel="Avec des détails"
:::

Le modèle de base utilise des empreintes de pas mappées et des données de hauteur disponibles. AI utilise ensuite des bâtiments à proximité, des noms de lieux publics et des dimensions locales pour concevoir des toits, des façades et des meubles urbains. Une rangée de fenêtres nettes peut sembler convaincante. Le nombre de fenêtres et la couleur de la pierre nécessitent encore une vérification indépendante.

## 3. Comparez deux prises au même endroit

Pour la cathédrale de Milan, les deux côtés du curseur présentent un modèle entièrement décoré. Nous avons utilisé les mêmes données de carte et les mêmes instructions pour deux exécutions indépendantes. Essayez de compter les flèches le long du toit, puis regardez les blocs d'à côté.

:::compare before="/content-examples/2026-12/diorama/milan-a-1.jpg" after="/content-examples/2026-12/diorama/milan-b-1.jpg" alt="Deux versions de la cathédrale de Milan avec différentes flèches, détails de toit et couleurs sur les blocs voisins" caption="Milan, un carré 512 m. La cathédrale reste en place tandis que le nombre et la forme des flèches changent. Aucune des deux versions n'a été vérifiée par rapport aux mesures sur site." beforeLabel="première manche" afterLabel="deuxième manche"
:::

Lorsque vous regardez une autre miniature, tracez une rue, identifiez un point de repère et choisissez un détail dont vous souhaitez connaître la source. Pour un souvenir de voyage, la ligne d'horizon dont vous vous souvenez de la place pourrait suffire. Pour une reconstruction architecturale, vérifiez les hauteurs, les ouvertures et les dimensions des pièces individuelles.

Données Map © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), disponible sous le ODbL. Voir [Mapzen Crédits de carreaux de terrain](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) pour les sources d'altitude. Nous avons simplifié les zones contenant de l'eau jusqu'à une surface plane.
