---
title: Create a Minecraft World from a Small Real Place
description: Choose a small landmark area, review the plan in chat, and export a playable save
  for Java, Bedrock, or Luanti. This guide covers the current limits and import steps.
category: World Guide
date: '2026-07-06'
updated: '2026-10-24'
author: Jack Pan
readingTime: 4 min read
ctaHref: "/dash/chats"
---

:::lead
Cartosketch turns a small real-world area into a playable save, not just a Minecraft-style picture. A plaza, part of a campus or a few streets makes a useful first project. You need a Cartosketch account and the game for your chosen format.
:::

## Create your first world

1. Open [New chat](/dash/chats). Ask for a playable world around a specific landmark, including the city and country. State Java, Bedrock or Luanti if you already know your format.
2. Resolve any place questions and review the proposed region. If the place is too large, name a smaller site; the chat does not silently crop an oversized place.
3. Check the format, generation mode, game mode and time of day. Use the World editor to fine-tune the boundary or spawn point before generating. An unset spawn lets the generator choose a safe point inside the region.
4. Review the area and the 2-credit quote, then confirm generation. Follow the task status; duration depends on the queue, data and generation work, with no fixed completion-time guarantee.
5. When it completes, review the preview and download the save. Completed worlds keep their region locked; start a new world for another region or format. After a confirmed failure, you can adjust the settings and retry.

## Three generation modes

All three formats support these modes; **Java + Objects only** is the default.

- **Objects only**: mapped buildings and roads on flat ground. Useful for a compact urban building project.
- **Objects + Terrain**: mapped objects on real elevation data. Use it when local slopes matter.
- **Terrain only**: real terrain without added roads or buildings. Useful as a landscape to build on yourself.

## Download and play

- **Java (`.zip`)**: unzip and place the world folder in your game's `saves` directory; the export targets **Java 1.20.4**.
- **Bedrock (`.mcworld`)**: open with Minecraft on supported Windows/mobile devices; the export targets **Bedrock 1.20.50+**. Consoles need a separate transfer route.
- **Luanti (`.zip`)**: install **Mineclonia**, then unzip the world into Luanti's `worlds/` directory. Use Creative or Survival; Spectator is not supported.

See the [format and import guide](/guides/minecraft-world-java-vs-bedrock) for detailed steps and troubleshooting. Back up before changing game versions; support for every release or modpack is not guaranteed.

## Data, time and credits

AI builds the world from real map data; objects use OpenStreetMap (© OpenStreetMap contributors), and terrain modes use real elevation data. Map coverage and block simplification affect the result, so buildings may not be exact replicas.

Each generation within the current **0.01–1 km²** range, with **each side at most 1,024 m**, costs **2 credits** in any format or mode. New accounts receive **1 signup credit**. Completion time varies; there is no fixed time guarantee. Charged credits are refunded after a confirmed failure or cancellation.

**Related guides**: [Choose an area for your Minecraft world](/guides/choose-the-right-area-for-your-minecraft-world) · [Java, Bedrock or Luanti: choose and import your world](/guides/minecraft-world-java-vs-bedrock)
