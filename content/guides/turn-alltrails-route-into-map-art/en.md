---
title: Turn an AllTrails Route Into Printable Map Art
description: Download a GPX route from AllTrails, upload it to Cartosketch, and turn
  a hike, trail run, or backpacking route into AI-generated wall art.
category: Route Guide
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 6 min read
ctaHref: "/dash/routes/new"
---

:::lead
AllTrails is where many hikes begin. Cartosketch is where the finished trail can become a memory: the ridge, loop, lake, summit, and return line turned into printable route art.
:::

:::summary title="Quick workflow"
- Open the AllTrails map, trail, or activity you want to preserve.
- Download or export the route as GPX from the web interface.
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. Download the GPX from AllTrails

Use AllTrails on the web when you need a GPX file. Open the trail, saved map, or recorded activity, then look for the download, export, or more-options menu and choose GPX. The exact wording may differ by page type and account state, but the file should end in `.gpx`.

If you have both a recommended trail route and your own recorded activity, choose the one that tells the better story. A clean official loop is better for a general trail poster; your recorded activity is better for a personal memory.

## 2. Keep the trail readable

Hiking routes can include many switchbacks and small GPS wiggles. That is part of the charm, but the final poster still needs to read clearly. If the GPX has noisy spikes or accidental off-trail points, clean it before upload.

## 3. Upload to Cartosketch

1. Import a GPX or FIT file up to 25 MB in Route. Save the project and check the full track in Adjust map. The line follows the uploaded coordinates. Add any race statistics separately.
2. Choose a style and resolution in Artwork. Check the cost on Generate. The image can differ from the map, especially labels and buildings.
3. Choose a version, describe one change in Edit selected version and check the cost on Edit. Use Make current to restore an earlier result.

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Save project" size="compact"
:::

Cartosketch uses your uploaded GPX or FIT coordinates to draw the route as a separate, deterministic overlay on the AI-generated artistic basemap. AI does not redraw or invent the route line. GPS errors in the source remain relevant, and the artistic streets, terrain, and coastline may differ from reality; the result is not a navigation map.

:::compare before="/examples/route/marathon/input/ink-wash-china-coast-marathon.png" after="/examples/route/marathon/sketch/ink-wash-china-coast-marathon.jpg" alt="Trail-like coastal route in ink wash style" caption="Routes with terrain and coastline work well as keepsake art when the GPS line stays accurate." beforeLabel="GPX on Mapbox"
:::

## Best styles for trails

- Ink Wash for mountains, coastlines, and dramatic terrain.
- Watercolor for lakes, forests, and softer gift prints.
- Topographic for hikes where elevation is the story.
- Vintage Map for backpacking routes and national-park memories.

## Gift and print tips

For a summit, lake loop, or national park hike, add the trail name and date in your print layout after downloading. Use a portrait ratio for vertical climbs, a square ratio for loops, and a landscape ratio for ridge traverses.

Free accounts can generate at 1K for 1 credit and choose all ten regular aspect ratios. An active Plus/Pro subscription or a positive pack credit balance unlocks the higher-quality image model and 1K/2K generation for 1/2 credits respectively. The same ten ratios are available at every tier: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, and 21:9.

Free downloads are watermarked JPEGs. With clean-download entitlement, you can download the watermark-free original PNG. A version already unlocked with pack credits keeps that entitlement after the pack balance runs out.

Choose the print size from the downloaded file’s actual pixel dimensions and the printer’s target PPI: pixels ÷ PPI × 2.54 gives centimetres on each side. For example, 2048 pixels at 300 PPI is about 17.3 cm. “2K” alone does not guarantee an A3 print; allow for cropping, margins, and viewing distance, and check a proof before ordering.

## Frequently asked questions

:::faq
### Can I use an AllTrails activity instead of a trail page?
Yes. If you recorded your own hike, that GPX is often more personal than the recommended route because it is the exact line you walked.

### Does Cartosketch connect to AllTrails directly?
No. Export the GPX from AllTrails, then upload the file to Cartosketch.

### Will the map include terrain?
Yes. AI creates the artistic basemap; the route line is drawn separately from your uploaded coordinates. Surrounding map details can differ from reality.
:::
