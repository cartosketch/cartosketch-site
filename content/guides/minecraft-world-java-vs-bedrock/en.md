---
title: 'Java, Bedrock or Luanti: choose and import your world'
description: Choose the format for your game, import Java ZIP, Bedrock .mcworld or Luanti ZIP,
  and understand version and conversion limits.
category: World Guide
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 4 min read
ctaHref: "/dash/chats"
---

:::lead
Choose the format for your game, import Java ZIP, Bedrock .mcworld or Luanti ZIP, and understand version and conversion limits.
:::

Generation mode does not change the import method. Choose your format before generating in [New chat](/dash/chats).

## Choose the format you actually play

- **Java → `.zip`**: Minecraft: Java Edition on desktop. The export targets **Java 1.20.4**.
- **Bedrock → `.mcworld`**: Minecraft Bedrock on Windows or mobile; console transfer needs an additional route. The export targets **Bedrock 1.20.50+**.
- **Luanti → `.zip`**: Luanti with **Mineclonia installed**. This is not a save for the Minecraft client. Creative and Survival are supported; Spectator is not.

## Import the download

**Java:** unzip the archive. Copy the world folder that directly contains `level.dat` and `region/` into the active game installation's `saves` folder. Default locations are `%appdata%\.minecraft\saves` on Windows, `~/Library/Application Support/minecraft/saves` on macOS and `~/.minecraft/saves` on Linux. Custom launchers may use another game directory. Open Singleplayer. If the world is missing, check that you did not copy an extra outer folder.

**Bedrock:** open the downloaded `.mcworld` with Minecraft on Windows, or use your mobile file manager's Open with/Share action if available. Wait for the import confirmation, then check the worlds list. If an archive utility opens instead, choose Minecraft as the app; renaming a Java ZIP does not convert it. Consoles do not offer the same direct file import. A Realm transfer from a supported Windows/mobile device may be an option, subject to account, subscription and platform requirements; do not assume one-tap console import.

**Luanti:** install Mineclonia, unzip the download and place the world folder containing `world.mt` and `map.sqlite` in the `worlds/` directory of your Luanti user-data folder. Restart or refresh the world list and select it. If it fails to appear, check folder nesting and the user-data path for your installation; if the game is missing, check Mineclonia.

## Version compatibility

The export targets above are not a guarantee for every game release, device or modpack. Back up before opening in another version. Materials and block states may be approximated across formats; do not expect lossless entities, redstone or containers, or identical results from separate generations.

Each generation within the current **0.01–1 km²** range, with **each side at most 1,024 m**, costs **2 credits** in any format or mode.

**Related guides**: [Create a Minecraft World from a Small Real Place](/guides/turn-any-location-into-a-minecraft-world) · [Choose an area for your Minecraft world](/guides/choose-the-right-area-for-your-minecraft-world)
