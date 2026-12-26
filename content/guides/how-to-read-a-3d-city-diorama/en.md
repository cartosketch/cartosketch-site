---
title: How to Read a 3D City Diorama
description: Drag four sliders to see which details come from a map and which ones the artist infers, from the skyline of Frankfurt to the spires of Milan Cathedral.
category: Field Notes
date: '2026-12-14'
updated: '2026-12-26'
author: Jack Pan
readingTime: 3 min read
ctaHref: "/dash/dioramas/new"
aiDisclosure: "These early Diorama studies show 3D models built from OpenStreetMap data. AI added roof, facade and street details."
---

Ready to make one? [Check a London square, create a model and download it](/guides/create-a-3d-city-diorama).

These early renders show how to read the model. For your own scene, try 256 m for a street corner or 512 m for the surrounding blocks.

:::lead
Start on the lawn outside the Reichstag in Berlin. Drag the slider from one end to the other and follow a diagonal path across the grass. The junction stays put as the pale blocks at the end of the path become a building with a glass dome. Drag back again, this time watching just the dome.
:::

:::compare before="/content-examples/2026-12/diorama/berlin-base-1.jpg" after="/content-examples/2026-12/diorama/berlin-a-1.jpg" alt="The lawn, paths, four corner towers and central dome of the Reichstag in Berlin" caption="Berlin, a close view of a 512 m square. Both renders share the same building volumes and camera position." beforeLabel="Base model" afterLabel="With details"
:::

We built a base model for each of 12 neighborhoods and generated the details twice for each location. The first three sliders show what the details add. The last one lets you spot the differences between two takes on the same cathedral.

## 1. Find the lines that stay put

In this wide view of Frankfurt, find the green space in the foreground and the road that cuts diagonally across the block beside it. Follow the building corners on either side of that road. Do they still line up when the windows appear?

:::compare before="/content-examples/2026-12/diorama/frankfurt-base-0.jpg" after="/content-examples/2026-12/diorama/frankfurt-a-0.jpg" alt="Diagonal roads, lawns and a cluster of towers in Frankfurt’s banking district" caption="Frankfurt, a 512 m square. Watch the gaps between the towers on the right, then compare the window bands and rooftops." beforeLabel="Base model" afterLabel="With details"
:::

If both views line up, the detailing step preserved the layout. The base model can still contain errors. Of the 256 building volumes here, 76 lacked both a height and a floor count. We used a default height of 8 m for those volumes. Checking the skyline against the real city takes a separate reference.

### Can you spot an estimated height?

:::image src="/content-examples/2026-12/diorama/basel.png" alt="Red pitched roofs and two large flat roofs along the streets of a Basel miniature" caption="Basel, Switzerland. The area check for this early 256 m study estimated 127 of 218 building heights, about 58%."
:::

Pick a red roof next to a flat one. Could you tell which height came from the map? The preview gives both the same finish. The percentage describes the whole square and cannot tell you which building to trust. If the height of one tower matters, check it against a reference photo before you [settle on a frame](/guides/choose-a-diorama-area).

## 2. Look for the detail that gives a landmark away

Hide the colored side of the Pantheon in Rome. Can you identify it from the round hall and the rectangular porch projecting in front? Slowly reveal the roof. Which detail makes the building click into place for you?

:::compare before="/content-examples/2026-12/diorama/rome-base-1.jpg" after="/content-examples/2026-12/diorama/rome-a-1.jpg" alt="The circular hall of the Pantheon in Rome with a gray dome and a dark circle at the crown" caption="Rome, a 256 m square. The dark circle marks the oculus. This view alone cannot tell you whether the mesh has an opening through the roof." beforeLabel="Base model" afterLabel="With details"
:::

The base model uses mapped footprints and available height data. AI then uses nearby buildings, public place names and local dimensions to design roofs, facades and street furniture. A crisp row of windows can look convincing. The window count and the color of the stone still need independent verification.

## 3. Compare two takes on the same place

For Milan Cathedral, both sides of the slider show a fully decorated model. We used the same map data and the same instructions for two independent runs. Try counting the spires along the roof, then look at the blocks next door.

:::compare before="/content-examples/2026-12/diorama/milan-a-1.jpg" after="/content-examples/2026-12/diorama/milan-b-1.jpg" alt="Two versions of Milan Cathedral with different spires, roof details and colors on neighboring blocks" caption="Milan, a 512 m square. The cathedral stays in place while the number and shape of the spires change. Neither version has been checked against on-site measurements." beforeLabel="First run" afterLabel="Second run"
:::

When you look at another miniature, trace a street, identify a landmark and pick one detail whose source you want to know. For a travel keepsake, the skyline you remember from the square might be enough. For an architectural reconstruction, check heights, openings and the dimensions of individual parts.

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the ODbL. See [Mapzen terrain tile credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) for elevation sources. We simplified areas containing water to a level surface.
