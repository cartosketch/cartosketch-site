---
title: "同一座城，选 2D 地图画还是 3D 微缩模型？"
description: "用芝加哥和佛罗伦萨的地图画与立体模型，比较取景、积分、交付文件和修改方式。"
category: "产品对比"
date: "2026-12-15"
author: "Jack Pan"
readingTime: "4 分钟阅读"
coverImage: "/content-examples/2026-12/diorama/chicago/0.webp"
ctaHref: "/dash/dioramas/new?lat=41.8816&lng=-87.6318&size=512"
aiDisclosure: "地图插画和微缩模型细节由 AI 辅助生成。图中每组作品取自同一座城市，范围和角度不同，适合比较用途，无法据此判断定位精度。"
updated: '2026-12-29'
---

:::lead
朋友问你从河边怎么走到酒店，你大概会摊开一张地图。要是他又问，站在那条街上，四周的高楼是什么样子？这时把街区转到眼前，会比在图上指路更有意思。
:::

## 芝加哥，先看河道，再看一条街

拖动滑块，沿着河道看过去。漫画风的线条把弯道和街网串在了一起。想把一段散步经历挂上墙，记得给起点和终点都留点空白。

:::compare before="/examples/map/styles/comic-chicago-input.png" after="/examples/map/styles/comic-chicago-sketch.jpg" alt="芝加哥原始地图与漫画风地图画" caption="宽一些的取景能容纳更多街道。[看看漫画风格怎么用](/gallery/comic-book-map-art)。"
:::

再把范围缩到卢普区。挑两栋塔楼之间的一条窄街，换个方向，一整条街都可能被楼顶挡住。转到另一面，这条街就重新出现了。

以下早期渲染图用于讲解模型细节。自己制作时，拍一个街角可选 256 米，想纳入周边街区可选 512 米。

:::image src="/content-examples/2026-12/diorama/chicago/0.webp" alt="芝加哥卢普区的密集塔楼和夹在楼间的街道" caption="卢普区，512 米。边缘平整的切面来自取景边界。[切换视角](/guides#diorama-examples)或[使用这个选区](/dash/dioramas/new?lat=41.8816&lng=-87.6318&size=512)。"
:::

## 佛罗伦萨，想留下整条河，还是桥上的商铺？

在一张画里，阿诺河可以从纸的一端延伸到另一端。暖色纸面和细密墨线也能让人想起那天散步时的光线。

:::image src="/examples/map/styles/da-vinci-florence-sketch.jpg" alt="暖色纸面上用墨线描绘的佛罗伦萨" caption="[对照佛罗伦萨原始地图与达芬奇风格插画](/gallery/da-vinci-map-art)。"
:::

:::image src="/content-examples/2026-12/diorama/florence/0.webp" alt="佛罗伦萨老桥连接两岸的红瓦屋顶" caption="老桥，512 米。试着沿桥上的屋顶一路看到对岸。[使用佛罗伦萨选区](/dash/dioramas/new?lat=43.768&lng=11.2531&size=512)。"
:::

在微缩模型里，桥上的一排小屋就是主角。你可以看见街道如何延伸到水面上方。至于水面和桥底之间还有多少空间，还要[换个低角度检查桥下](/guides/inspect-bridges-in-a-diorama)。

## 按最后的用途选

| 你关心的事 | Map 地图画 | Diorama 微缩模型 |
| --- | --- | --- |
| 用途 | 装框、分享一张图片 | 旋转观察一片街区 |
| 开始前 | 选取景、风格和画幅 | 平移地图并免费获取报价 |
| 交付积分 | 1K 收 1 积分，付费 2K 收 2 积分 | 256 米和 512 米两档，标准建模分别需 2、3 积分，精细建模分别需 5、8 积分。 |
| 文件 | 带水印 JPEG 或符合权益的无水印 PNG | ZIP 内含 GLB、预览和来源说明 |
| 调整方式 | 修改已有插画，或重新取景生成 | 自由旋转，重新建模需确认新订单 |

准备挂上墙，先[创建 Map](/dash/maps/new)，再[按像素选择打印尺寸](/guides/choose-map-art-resolution-for-printing)。想做一件能旋转的旅行纪念品，可以[跟着伦敦教程做一次](/guides/create-a-3d-city-diorama)。如果一定要保留自己走过的轨迹，请把记录文件交给 [Route](/dash/routes/new)。

地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，采用 ODbL 许可。高程数据见 [Mapzen 地形署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。
