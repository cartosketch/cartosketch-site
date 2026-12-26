---
title: "微缩模型里，为什么桥下像被堵住了？"
description: "从佛罗伦萨老桥的俯视图降到水面，再看卢塞恩和阿姆斯特丹的桥。学习区分桥面、桥墩和水面附近的遮挡。"
category: "Diorama 实验手记"
date: "2026-12-15"
author: "Jack Pan"
readingTime: "3 分钟阅读"
ctaHref: "/dash/dioramas/new?lat=43.768&lng=11.2531&size=512"
coverImage: "/content-examples/2026-12/diorama/ponte-vecchio-top.jpg"
aiDisclosure: "图片使用三个早期实验模型的第一版增强结果，重新选择相机角度渲染。文中数字只描述模型内部的几何关系。"
updated: '2026-12-26'
---

:::lead
能沿着街道从桥上走到对岸吗？能看见水从桥下穿过去吗？把相机降到水面，你就会发现这两个问题的答案可能完全不同。
:::

以下早期渲染图用于讲解模型细节。自己制作时，拍一个街角可选 256 米，想纳入周边街区可选 512 米。

## 佛罗伦萨 · 看完屋顶，再看水面

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-top.jpg" alt="俯视阿诺河，桥上两排屋顶中间的道路连接两岸" caption="从上往下看，商铺之间的路连通了两岸。屋顶把桥底完全遮住了。"
:::

:::image src="/content-examples/2026-12/diorama/ponte-vecchio-side.jpg" alt="同一座老桥的低角度侧视图，长长的棕色立面贴近水面" caption="从这一侧看，长墙几乎贴着水面。老桥标志性的桥洞在这个模型里看不出来了。"
:::

一部分问题出在道路跨水的地方。早期导出时，我们发现同一段路既铺在水面上，又架在桥面上。移除重复路面后，其他物体仍可能挡住桥洞。这版佛罗伦萨模型里，有个采样点在水面上方仅 **0.41 米**处就碰到了物体。

## 卢塞恩 · 看柱子之间的空隙

:::image src="/content-examples/2026-12/diorama/lucerne-side.jpg" alt="廊桥的红色屋顶下方排列着立柱，近水面有一条深色横带" caption="顺着红屋顶往下看，立柱之间能看见对岸，水面附近还有一条深色横带。"
:::

在桥梁跨水段的中间一半，我们沿一条线取五个点，从水面向上测量。这条卢塞恩桥线的五个读数都是 2.45 米。只测一条线，很容易漏掉旁边连续的遮挡。转到侧面再看一次，就能发现数字没有反映的细节。

## 阿姆斯特丹 · 找一找桥下的小船

:::image src="/content-examples/2026-12/diorama/amsterdam-side.jpg" alt="短桥下留有明显开口，透过桥洞可以看见远处的小船" caption="两侧支撑之间有明显空隙。远处的小船让前后距离更容易辨认。"
:::

这条桥线的五个读数都是 3.95 米。每个点测到的是水面上方碰到的第一个表面，可能是桥墩、船只或装饰物。即使看到了开口，也不能用模型读数判断现实中的通行高度。

可以先看看[选区尺寸怎么选](/guides/choose-a-diorama-area)。自己做[水岸模型](/dash/dioramas/new?lat=43.768&lng=11.2531&size=512)时，给桥两侧都留出一段水面。先从上方找路，再降低视角，绕到能看见对岸的位置。若想在纸上看清过桥路线，可以[比较地图画与模型](/blog/map-art-diorama-comparison)。

地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，采用 ODbL 许可。高程数据见 [Mapzen 地形署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。
