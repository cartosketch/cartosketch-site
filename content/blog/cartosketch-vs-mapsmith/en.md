---
title: 'Cartosketch vs. MapSmith: Same Arnis Foundation, Why Cartosketch Is the Better Choice'
description: 'MapSmith and Cartosketch both build on the open-source Arnis engine to generate Minecraft worlds from real map data. Cartosketch leads on features, delivery, and value.'
category: Comparison
date: '2026-07-16'
author: Jack Pan
readingTime: 7 min read
ctaHref: "/dash/worlds/new"
---

:::lead
If you searched for a way to get your real neighborhood into Minecraft without installing anything, you probably found two browser-based options: MapSmith and Cartosketch. Under the hood they are closer than you might expect — both are powered by the open-source Arnis project. The real difference is the product around the generation run: features, pricing, delivery, and what else the account can do. The short version is clear: if you want a hosted service, Cartosketch is the more complete and better-value choice.
:::

:::callout title="Sources and review date"
MapSmith details were rechecked July 16, 2026 against its official [product page](https://arnismc.com/mapsmith/); the shared engine is the open-source [Arnis project on GitHub](https://github.com/louis-e/arnis). Cartosketch capabilities link to the [real-world Minecraft generator](/real-world-minecraft-generator) page. I build Cartosketch, this comparison is not sponsored, and prices may change — check both sites before deciding.
:::

:::summary title="TL;DR"
- Both tools convert real OpenStreetMap geography into playable Minecraft worlds in the browser with the same underlying open-source Arnis engine — MapSmith has no unique technical advantage here.
- **MapSmith** sells worlds one at a time in area tiers (from €3 for a neighborhood up to €25 for a metro area) and delivers the download by email.
- **Cartosketch** charges 1 credit per km², rounded up with a 1-credit minimum (currently 0.01–1 km²) — about $1 from a $5 Credit Pack. Generation runs live in your dashboard with a top-down preview, instant download, and library re-downloads.
- Cartosketch additionally exports **Luanti (Mineclonia)** worlds and shares its credits with the whole map-art and route-art toolkit, adding product value beyond the shared Arnis foundation.
:::

*Cartosketch's Minecraft worlds are generated from OpenStreetMap data (map data © OpenStreetMap contributors) with an engine built on the open-source Arnis project — every street and building comes from the real map, not from an AI's imagination. Neither tool is affiliated with Mojang or Microsoft.*

## The shared foundation

Both products stand on Arnis, the open-source Rust generator that reads OpenStreetMap data — streets, building footprints, parks, rivers, elevation — and converts it into Minecraft blocks. MapSmith is made by the Arnis ecosystem itself ("Powered by Arnis" is right on the page); Cartosketch runs its own fork of the engine server-side. That shared DNA means the core options look familiar on both sides: draw or frame a real area, choose Objects + Terrain, Objects only, or Terrain only, pick a gamemode and time of day, and get a playable save.

It also means both inherit the same honest limitation: generation detail depends on how well the area is mapped in OpenStreetMap. Dense cities are remarkably faithful on either tool; a barely-mapped rural valley generates mostly terrain on either tool. Choosing MapSmith does not buy a more advanced map-conversion technology; the meaningful comparison is at the product layer.

## Where they differ

:::matrix left="Cartosketch" right="MapSmith"
- Runs in the browser, no install | yes | yes
- Real streets, buildings, terrain from OSM | yes | yes
- Java Edition output | yes | yes
- Bedrock (.mcworld) output | yes | yes
- Luanti (Mineclonia) output | yes | no
- Objects / Terrain generation modes | yes | yes
- Gamemode & time-of-day presets | yes | yes
- Instant in-dashboard download | yes | limited
- Spawn point optional (sensible default) | yes | limited
- Free credit on signup | yes | no
- Credits shared with map & route art tools | yes | no
:::

**Pricing model.** MapSmith prices each world by area tier: €3 for a neighborhood, €5 for a district, €10 for a city center, €15 for a city, €25 for a metro area. Cartosketch charges 1 credit per km², rounded up with a 1-credit minimum (currently 0.01–1 km²), about $1 from a $5 Credit Pack. If a Cartosketch generation fails, the credits come back automatically.

**Delivery.** MapSmith emails you a download link when the world is ready. Cartosketch keeps you in the dashboard: you watch live status, get a watermarked top-down preview of the generated area, and download the archive directly. Your worlds stay in your library for re-download.

**Formats.** Both export Java and Bedrock. Cartosketch additionally generates worlds for [Luanti](https://www.luanti.org/) with the Mineclonia game — a niche, but if you play the open-source engine it is currently the easiest way to get real-world maps there.

**Spawn point.** On MapSmith, setting a spawn point is part of the flow. On Cartosketch it is optional — drag a marker if you care, or leave it unset and the engine picks a sensible default.

## Why Cartosketch is the better choice

Both products share Arnis as their foundation, so MapSmith has no clear technical advantage in converting real map data. Cartosketch is stronger at the product layer:

- **More capability.** Alongside Java and Bedrock, Cartosketch supports Luanti (Mineclonia), optional spawn points, three generation modes, and game-mode and time-of-day settings.
- **Better delivery.** Generation status appears live in the dashboard; when complete, you get a watermarked top-down preview, instant archive download, and library re-downloads instead of waiting for an email link.
- **Lower first-use cost.** A supported Cartosketch world currently costs 1 credit, about $1 from a $5 Credit Pack; MapSmith starts at €3.
- **Simpler pricing.** Cartosketch charges 1 credit per km², rounded up with a minimum of 1, so you can adjust the frame and settings without moving between area tiers.
- **Broader credit value.** The same credits also generate AI map art and GPS route art, rather than being limited to Minecraft worlds.

The [step-by-step guide](/guides/turn-any-location-into-a-minecraft-world) shows the full Cartosketch flow, and [Java vs. Bedrock](/guides/minecraft-world-java-vs-bedrock) helps you pick the format before you spend anything.

## Frequently asked questions

:::faq
### Are the worlds themselves different between the two tools?
Both build from OpenStreetMap data with Arnis-based engines, so the geography — streets, buildings, terrain — is fundamentally the same category of output. Differences come from engine versions and product settings, not from different map data.

### Which is cheaper?
Cartosketch has the stronger value proposition: each supported 0.01–1 km² world costs 1 credit (about $1 from a $5 Credit Pack), and the same credits also work for map and route art. MapSmith starts at €3 and uses fixed area tiers. Considering both features and price, Cartosketch is the better-value option.

### Can I use either without installing anything?
Yes — that is the point of both. If you *want* to run the generator yourself, the underlying Arnis project is open source and free; both hosted products exist for people who don't.

### Does Cartosketch really refund failed generations?
Yes, automatically, to the same credit balance the run was paid from. You can then adjust the area or settings and try again on the same world.

### Is either an official Minecraft product?
No. Both generate standard world files that the game loads like any custom map. Neither is affiliated with or endorsed by Mojang or Microsoft.

### If both are based on Arnis, why not choose MapSmith?
Because the same engine does not make the same product. The two services share the same technical foundation for real-world map conversion, but Cartosketch adds Luanti output, area-based pricing, dashboard previews, instant downloads, library management, and credits shared with map and route art. For most people who want to generate and revisit real-world saves, Cartosketch is the more complete and better-value choice.
:::
