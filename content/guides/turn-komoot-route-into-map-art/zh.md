---
title: 把 Komoot 路线变成 AI 地图艺术
description: 将 Komoot Tour 或规划路线导出为 GPX，上传到 Cartosketch，把精确的骑行、徒步或跑步路线做成可打印海报。
category: 路线指南
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 约 6 分钟阅读
ctaHref: "/dash/routes/new"
---

:::lead
Komoot 很适合规划你要骑、徒步或跑的路线。Cartosketch 负责之后的事：把这条路线变成一件可以打印、装裱或送人的艺术作品。
:::

:::summary title="快速流程"
- 在网页端 Komoot 打开路线或 Tour。
- 导出为 GPX 文件。
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. 从 Komoot 导出 GPX

在 Komoot 网页端打开路线或已完成 Tour，使用导出或更多选项菜单下载 GPX 文件。规划路线和已完成 Tour 的菜单文案可能不同，但目标一致：保存一个包含路线几何的 `.gpx` 文件。

如果你要为一次计划中的冒险做海报，导出规划路线。如果你是在旅行或骑行结束后做纪念，导出已完成 Tour 更好，因为它反映的是实际发生过的路线。

## 2. 干净路线比复杂路线更好

上传前检查路线里是否有重复绕圈、错误起点，或你不想放进最终作品的导航绕路。Cartosketch 会保留路线形状，所以值得导出一条干净版本。

## 3. 上传 GPX 到 Cartosketch

1. 在 Route 导入不超过 25 MB 的 GPX 或 FIT，保存项目，在 Adjust map 检查完整轨迹。线路按上传的坐标绘制，赛事统计请另行添加。
2. 在 Artwork 选择风格和分辨率，核对 Generate 按钮上的积分。图片细节可能与地图不同，尤其是标注和建筑。
3. 选中一个版本，在 Edit selected version 中描述一处修改，核对 Edit 按钮上的费用。要恢复旧版，选中后点 Make current。

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Save project" size="compact"
:::

Cartosketch 根据上传的 GPX 或 FIT 坐标，将路线作为独立、确定性的图层叠加到 AI 生成的艺术底图上，路线线条不由 AI 重描或编造。源文件的 GPS 误差仍会影响结果，艺术底图中的街道、地形和海岸线也可能偏离现实；作品不作为导航地图使用。

:::compare before="/examples/route/marathon/input/vintage-map-lisbon-half-marathon.png" after="/examples/route/marathon/sketch/vintage-map-lisbon-half-marathon.jpg" alt="复古地图风格的 GPX 路线" caption="GPX 线条仍然是主体；AI 改变的是它周围的地图视觉完成度。" beforeLabel="GPX on Mapbox"
:::

## Komoot 路线适合哪些风格

- Vintage Map：适合旅行骑行、gravel 和多日路线。
- Watercolor：适合风景徒步和旅行记忆。
- Topographic：适合海拔和地形本身就是故事的一部分。
- Blueprint：适合城市骑行和城市环线。

## 打印或分享成品路线

社媒分享适合方图；装裱墙面艺术适合竖版；长距离点到点路线适合横版。

免费账号可用 1 积分生成 1K 图片，并选择全部十种常规比例。有效的 Plus/Pro 订阅或大于零的 pack 积分余额可解锁更高质量的图片模型，以及 1K/2K 生成，分别消耗 1/2 积分。各档均支持相同的十种比例：1:1、2:3、3:2、3:4、4:3、4:5、5:4、9:16、16:9、21:9。

免费下载为带水印 JPEG；拥有无水印下载权益时可下载无水印 PNG 原图。通过 pack 积分已解锁的作品版本，在 pack 余额耗尽后仍保留该下载权益。

打印尺寸应按下载文件的实际像素和打印服务要求的 PPI 计算：每边厘米数 = 像素 ÷ PPI × 2.54。例如，2048 像素在 300 PPI 下约为 17.3 厘米。「2K」不自动保证适合 A3；还需考虑裁切、留白和观看距离，下单前先检查打样。

## 常见问题

:::faq
### 可以用 Komoot 规划路线吗？
可以。把规划路线导出为 GPX 后上传到 Cartosketch。若是做纪念海报，已完成 Tour 往往更好，因为它反映你实际走过的路线。

### Cartosketch 需要连接我的 Komoot 账号吗？
不需要。Cartosketch 只需要导出的 GPX 文件，不会连接你的 Komoot 账号。

### 路线很长怎么办？
长路线可以用，但建议选择横版或较高的竖版比例，让完整线条有足够空间。如果路线里有很多细小绕路，导出前先清理。
:::
