---
title: Turn a Komoot Route Into AI Map Art
description: Export a Komoot Tour or planned route as GPX, upload it to Cartosketch,
  and make a printable poster from the exact cycling, hiking, or running route.
category: Route Guide
date: '2026-06-29'
updated: '2026-10-24'
author: Jack Pan
readingTime: 6 min read
ctaHref: "/dash/chats"
---

:::lead
Komoot is excellent for planning where you will ride, hike, or run. Cartosketch is for what happens after: turning that route into a piece of art you can print, frame, or give as a gift.
:::

:::summary title="Quick workflow"
- Open the Komoot route or Tour on the web.
- Export it as a GPX file.
- Describe the artwork in [Cartosketch chat](/dash/chats), upload the GPX, and review the proposal. Fine-tune in the editor if needed, then confirm generation and download.
:::

## 1. Export the GPX from Komoot

Open the route or completed Tour in Komoot's web app and use the export or more-options menu to download the GPX file. Komoot's wording can vary between planned routes and completed Tours, but the goal is the same: save a `.gpx` file that contains the route geometry.

If you are making a poster for a planned adventure, export the planned route. If you are making a keepsake after the trip, export the completed Tour so the poster reflects what actually happened.

## 2. Clean route beats complicated route

Before upload, check whether the route has duplicate loops, wrong starting points, or navigation detours you do not want in the final artwork. Cartosketch will preserve the route shape, so it is worth exporting the clean version.

## 3. Upload the GPX to Cartosketch

1. Open [Cartosketch chat](/dash/chats), describe your route poster, and attach the GPX or FIT file. The route comes from your upload; a place name or prompt alone cannot supply the track.
2. Review the route preview and proposed style, ratio, resolution, and credit cost. Use “Edit all settings” to adjust the proposal; watercolor and vintage map suit keepsakes, while comic and blueprint give a bolder finish.
3. Open the linked route editor to fine-tune framing, map style, lighting, and labels, and review the imported statistics. Check the available data: time and elevation depend on the source file. When ready, confirm generation in chat or generate from the editor.
4. After generation, review the result and download from the editor. You can also request a visual change in chat and confirm its modification card before a new version is generated.

Cartosketch uses your uploaded GPX or FIT coordinates to draw the route as a separate, deterministic overlay on the AI-generated artistic basemap. AI does not redraw or invent the route line. GPS errors in the source remain relevant, and the artistic streets, terrain, and coastline may differ from reality; the result is not a navigation map.

:::compare before="/examples/route/marathon/input/vintage-map-lisbon-half-marathon.png" after="/examples/route/marathon/sketch/vintage-map-lisbon-half-marathon.jpg" alt="Route GPX in vintage map style" caption="The GPX line remains the subject; the AI changes the map finish around it." beforeLabel="GPX on Mapbox"
:::

## Best styles for Komoot routes

- Vintage Map for touring, gravel, and multi-day trips.
- Watercolor for scenic hikes and travel memories.
- Topographic when elevation and terrain are part of the story.
- Blueprint for urban rides and city loops.

## Print or share the finished route

Use a square image for social posts, a portrait ratio for framed wall art, and a landscape ratio for long point-to-point routes.

Free accounts can generate at 1K for 1 credit and choose all ten regular aspect ratios. An active Plus/Pro subscription or a positive pack credit balance unlocks the higher-quality image model and 1K/2K generation for 1/2 credits respectively. The same ten ratios are available at every tier: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, and 21:9.

Free downloads are watermarked JPEGs. With clean-download entitlement, you can download the watermark-free original PNG. A version already unlocked with pack credits keeps that entitlement after the pack balance runs out.

Choose the print size from the downloaded file’s actual pixel dimensions and the printer’s target PPI: pixels ÷ PPI × 2.54 gives centimetres on each side. For example, 2048 pixels at 300 PPI is about 17.3 cm. “2K” alone does not guarantee an A3 print; allow for cropping, margins, and viewing distance, and check a proof before ordering.

## Frequently asked questions

:::faq
### Can I use a Komoot planned route?
Yes. Export the planned route as GPX and upload it to Cartosketch. For a memory poster, a completed Tour is often better because it reflects the route you actually took.

### Does Cartosketch need my Komoot account?
No. Cartosketch only needs the exported GPX file. You do not connect your Komoot account.

### What if the route is very long?
Long routes work, but choose a landscape or tall portrait ratio so the full line has room. If the route has many tiny detours, clean it before export.
:::
