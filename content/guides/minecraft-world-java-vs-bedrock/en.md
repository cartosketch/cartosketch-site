---
title: "Import a world into Minecraft or Luanti"
description: "Download the Java ZIP, a Luanti save for Mineclonia or an experimental Bedrock .mcworld file. Find the right folder for each game."
category: World Guide
date: '2026-07-15'
updated: '2027-01-02'
author: Jack Pan
ctaHref: /dash/worlds/new
coverImage: /content-examples/2026-12/world/lucerne.webp
aiDisclosure: "Check the whole visible map before you create the world. The 3D preview shows the surface of the finished save."
---

Open a finished world. Java Edition is the default download. For other formats, choose one from the menu and select **Prepare download**. You can leave and come back when the file is ready. Conversion costs no extra credits.

[Choose a download format](#bedrock-luanti)

## Minecraft Java Edition 1.20.4

Keep the ZIP as a backup. If a folder named `Cartosketch` already exists, give the new folder a unique name. Test other game versions on a copy.

Extract the Cartosketch folder from the ZIP into your saves folder. Open it in Minecraft Java Edition 1.20.4. Creative is the default. You can also choose Survival or Spectator before building.

**Java:** unzip the archive. Copy the world folder that directly contains `level.dat` and `region/` into the active game installation's `saves` folder. Default locations are `%appdata%\.minecraft\saves` on Windows, `~/Library/Application Support/minecraft/saves` on macOS and `~/.minecraft/saves` on Linux. Custom launchers may use another game directory. Open Singleplayer. If the world is missing, check that you did not copy an extra outer folder.

## Bedrock / Luanti

Luanti is officially supported for Creative and Survival worlds with Mineclonia. Bedrock export is experimental. Materials and gameplay may differ from Java Edition.

If you already have an older download, follow the steps for its file type below.

**Luanti:** install Mineclonia, unzip the download and place the world folder containing `world.mt` and `map.sqlite` in the `worlds/` directory of your Luanti user-data folder. Restart or refresh the world list and select it. If it fails to appear, check folder nesting and the user-data path for your installation; if the game is missing, check Mineclonia.

**Bedrock (Experimental):** open the downloaded `.mcworld` with Minecraft on Windows, or use your mobile file manager's Open with/Share action if available. Wait for the import confirmation, then check the worlds list. If an archive utility opens instead, choose Minecraft as the app; renaming a Java ZIP does not convert it. Consoles do not offer the same direct file import. A Realm transfer from a supported Windows/mobile device may be an option, subject to account, subscription and platform requirements; do not assume one-tap console import.

- [Create a Minecraft world from a real place](/guides/turn-any-location-into-a-minecraft-world)
- [Which World size fits your Minecraft build?](/guides/choose-the-right-area-for-your-minecraft-world)
