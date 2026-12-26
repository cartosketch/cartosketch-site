---
title: Choose an area for your Minecraft world
description: Start with a compact site within 0.01–1 km². Learn how boundaries, map coverage,
  terrain and spawn affect the result.
category: World Guide
date: '2026-07-15'
updated: '2026-10-31'
author: Jack Pan
readingTime: 4 min read
ctaHref: "/dash/chats"
---

:::lead
Start with a compact site within 0.01–1 km². Learn how boundaries, map coverage, terrain and spawn affect the result.
:::

## Frame one useful place

Start with the feature you want to explore and a little surrounding space. All new regions must be **0.01–1 km²**, with **each side at most 1,024 m**. Both limits apply: a long thin strip can fail even if its area is small. Follow any lower limit shown in the editor.

| Example rectangle | Area | Useful for |
| --- | --- | --- |
| 100 × 100 m | 0.01 km² | A small square and its edges |
| 200 × 200 m | 0.04 km² | A few streets or part of a campus |
| 400 × 400 m | 0.16 km² | A compact site with surroundings |
| 500 × 500 m | 0.25 km² | Several blocks of a neighbourhood |
| 1,000 × 1,000 m | 1 km² | The area ceiling; leave room below it when adjusting |

The scale is **2 metres per block**. More area adds ground, not finer detail. OpenStreetMap coverage varies: inspect the mapped roads and building footprints instead of assuming that every landmark has complete data. Leave a margin around the main feature to avoid cutting it at the boundary.

For terrain modes, choose a modest slope or a small valley segment. Real DEM elevation is resampled; 2 metres per block does not mean 2-metre survey accuracy. Terrain coverage is limited to ±85° latitude and a maximum elevation range of 256 m. Missing or unsupported terrain fails rather than being replaced by invented hills. Historical large worlds remain historical downloads; shrink the region to generate again.

## Check before generating

Start at [New chat](/dash/chats), name a precise place, then fine-tune the proposed region in the World editor. Keep a custom spawn inside the boundary, preferably near an open street or clearing, or leave it unset. Choose daylight for an easy first inspection. Check the area, both side lengths, format and mode before confirming. A completed world cannot be extended in place; create a separate world for a different region.

## Three generation modes

All three formats support these modes; **Java + Objects only** is the default.

- **Objects only**: mapped buildings and roads on flat ground. Useful for a compact urban building project.
- **Objects + Terrain**: mapped objects on real elevation data. Use it when local slopes matter.
- **Terrain only**: real terrain without added roads or buildings. Useful as a landscape to build on yourself.

Each generation within the current **0.01–1 km²** range, with **each side at most 1,024 m**, costs **2 credits** in any format or mode. New accounts receive **1 signup credit**. Completion time varies; there is no fixed time guarantee. Charged credits are refunded after a confirmed failure or cancellation.

**Related guides**: [Create a Minecraft World from a Small Real Place](/guides/turn-any-location-into-a-minecraft-world) · [Java, Bedrock or Luanti: choose and import your world](/guides/minecraft-world-java-vs-bedrock)
