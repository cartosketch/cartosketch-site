---
title: 'Java, Bedrock ou Luanti : choisir et importer votre monde'
description: Importez un ZIP Java, un .mcworld Bedrock ou un ZIP Luanti en tenant compte des
  limites de version et de conversion.
category: Guide des mondes
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 4 min de lecture
ctaHref: "/dash/chats"
---

:::lead
Importez un ZIP Java, un .mcworld Bedrock ou un ZIP Luanti en tenant compte des limites de version et de conversion.
:::

Le mode de génération ne change pas la méthode d’importation. Choisissez le format avant de générer dans [un nouveau chat](/dash/chats).

## Choisir selon votre jeu

- **Java → `.zip`** : Minecraft: Java Edition sur ordinateur ; cible d’export **Java 1.20.4**.
- **Bedrock → `.mcworld`** : Minecraft Bedrock sous Windows ou sur mobile ; les consoles nécessitent une étape de transfert supplémentaire. Cible **Bedrock 1.20.50+**.
- **Luanti → `.zip`** : Luanti avec **Mineclonia installé**, et non le client Minecraft. Creative et Survival sont pris en charge, pas Spectator.

## Importer le téléchargement

**Java :** décompressez le ZIP. Copiez le dossier contenant directement `level.dat` et `region/` dans `saves` de votre installation active. Les chemins habituels sont `%appdata%\.minecraft\saves` sous Windows, `~/Library/Application Support/minecraft/saves` sous macOS et `~/.minecraft/saves` sous Linux. Certains lanceurs utilisent leur propre dossier. Ouvrez Singleplayer ; si le monde manque, vérifiez que vous n’avez pas copié un dossier extérieur supplémentaire.

**Bedrock :** ouvrez le `.mcworld` téléchargé avec Minecraft sous Windows. Sur mobile, utilisez Ouvrir avec ou Partager dans le gestionnaire de fichiers, si disponible. Attendez la confirmation puis consultez la liste des mondes. Si un logiciel d’archives s’ouvre, choisissez Minecraft. Renommer un ZIP Java ne le convertit pas. Les consoles ne proposent pas cet import direct ; un transfert via un Realm après import sur Windows ou mobile compatible peut être possible, selon les conditions de compte, d’abonnement et de plateforme.

**Luanti :** installez Mineclonia, décompressez le fichier et placez le dossier contenant `world.mt` et `map.sqlite` dans `worlds/`, au sein du répertoire de données utilisateur de Luanti. Redémarrez ou actualisez la liste. En cas de problème, vérifiez les niveaux de dossiers, le chemin des données et l’installation de Mineclonia.

## Compatibilité des versions

Les cibles d’export indiquées ne garantissent pas la compatibilité avec toute version, tout appareil ou toute configuration de mods. Faites une copie avant d’ouvrir dans une autre version. Certains matériaux et états de blocs peuvent être approximés entre formats ; n’attendez pas une conversion sans pertes des entités, de la redstone ou des conteneurs, ni des résultats identiques entre deux générations.

Chaque génération dans la plage actuelle de **0.01–1 km²**, avec **1024 mètres au maximum par côté**, coûte **2 crédits**, quels que soient le format et le mode.

**Guides associés**: [Transformer un petit lieu réel en monde Minecraft jouable](/fr/guides/turn-any-location-into-a-minecraft-world) · [Choisir la bonne zone pour votre monde Minecraft](/fr/guides/choose-the-right-area-for-your-minecraft-world)
