---
title: "Why a bridge can look closed in a 3D miniature"
description: "Follow Ponte Vecchio from above, then drop to river level. Three city studies show where the bridge deck, supports and water can be misleading."
category: "Diorama field notes"
date: "2026-12-15"
author: "Jack Pan"
readingTime: "3 min read"
ctaHref: "/dash/dioramas/new?lat=43.768&lng=11.2531&size=512"
coverImage: "/content-examples/2026-12/diorama/ponte-vecchio-top.jpg"
aiDisclosure: "These views come from the first enhanced version of three experimental models. We rendered new camera angles from those files. The numbers describe model geometry only."
updated: '2026-12-26'
---

:::lead
Can you trace a route across the bridge? Can you see water passing underneath? They sound like the same question until you lower the camera.
:::

These early renders show how to read the model. For your own scene, try 256 m for a street corner or 512 m for the surrounding blocks.

## Florence · Follow the roofs, then the water

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-top.jpg" alt="A street between two rows of roofs crossing the Arno" caption="From above, the path between the shops joins both banks. The roof hides the underside."
:::

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-side.jpg" alt="Low view of the same Florence model with a solid brown face above the water" caption="From this side, a long wall appears to meet the river. The model has lost the distinctive open spans from this viewpoint."
:::

Part of the problem is how a mapped road crosses water. In an early export we found a strip of road at water level as well as a raised deck. Removing that duplicate helped, but other shapes can still fill the opening. In the Florence model one sample hit geometry just **0.41 m** above the model water.

## Lucerne · Look between the supports

:::image src="/content-examples/2026-12/diorama/lucerne-side.jpg" alt="A covered walkway with a regular series of posts and a dark horizontal strip" caption="Look below the red roof. You can see the far bank between posts and a dark strip closer to the water."
:::

We took five vertical readings along the middle half of a mapped crossing. All five in this Lucerne example were 2.45 m. A line of samples can miss a continuous strip beside it. Move sideways to check what the numbers leave out.

## Amsterdam · Find the opening

:::image src="/content-examples/2026-12/diorama/amsterdam-side.jpg" alt="An opening under a short Amsterdam bridge with a boat visible beyond" caption="A gap is visible between the supports. The boat on the far side makes the depth easier to see."
:::

The five samples here read 3.95 m. A sample measures the first surface above water at one point. It might hit a pier, a boat or a decoration. Neither that reading nor a visible gap establishes real-world clearance.

Start with [the framing guide](/guides/choose-a-diorama-area). For your own [waterfront miniature](/dash/dioramas/new?lat=43.768&lng=11.2531&size=512), leave water on both sides of the bridge. Find the road from above, lower the camera and rotate until you can see the opposite bank. If you need a clear view of the crossing on a print, [compare Map and Diorama](/blog/map-art-diorama-comparison).

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL. [Mapzen terrain credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
