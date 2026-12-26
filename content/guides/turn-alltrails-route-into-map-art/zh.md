---
title: 把 AllTrails 路线变成可打印地图艺术
description: 从 AllTrails 下载 GPX 路线，上传到 Cartosketch，把徒步、越野跑或背包路线变成 AI 生成的墙面艺术。
category: 路线指南
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 约 6 分钟阅读
ctaHref: "/dash/routes/new"
---

:::lead
很多徒步从 AllTrails 开始。Cartosketch 负责把完成后的轨迹变成记忆：山脊、环线、湖泊、登顶和返回路线，都可以成为可打印的路线艺术。
:::

:::summary title="快速流程"
- 打开你想保留的 AllTrails 地图、trail 或活动。
- 在网页端下载或导出 GPX 路线。
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. 从 AllTrails 下载 GPX

需要 GPX 文件时，优先使用网页端 AllTrails。打开 trail、已保存地图或记录活动，找到下载、导出或更多选项菜单，然后选择 GPX。具体文案可能因页面类型和账号状态不同而变化，但文件应该以 `.gpx` 结尾。

如果你同时有官方推荐 trail 和自己记录的活动，选更能讲故事的那个。干净的官方环线更适合通用 trail 海报；你自己的记录活动更适合作为个人纪念。

## 2. 让 trail 线条保持清晰

徒步路线常常有很多折返和细小 GPS 抖动。这是它的魅力，但最终海报仍然需要看得清。如果 GPX 里有噪声尖刺或误入岔路的点，上传前先清理。

## 3. 上传到 Cartosketch

1. 在 Route 导入不超过 25 MB 的 GPX 或 FIT，保存项目，在 Adjust map 检查完整轨迹。线路按上传的坐标绘制，赛事统计请另行添加。
2. 在 Artwork 选择风格和分辨率，核对 Generate 按钮上的积分。图片细节可能与地图不同，尤其是标注和建筑。
3. 选中一个版本，在 Edit selected version 中描述一处修改，核对 Edit 按钮上的费用。要恢复旧版，选中后点 Make current。

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Save project" size="compact"
:::

Cartosketch 根据上传的 GPX 或 FIT 坐标，将路线作为独立、确定性的图层叠加到 AI 生成的艺术底图上，路线线条不由 AI 重描或编造。源文件的 GPS 误差仍会影响结果，艺术底图中的街道、地形和海岸线也可能偏离现实；作品不作为导航地图使用。

:::compare before="/examples/route/marathon/input/ink-wash-china-coast-marathon.png" after="/examples/route/marathon/sketch/ink-wash-china-coast-marathon.jpg" alt="水墨风格的海岸路线" caption="带有地形和海岸线的路线很适合作纪念艺术，前提是 GPS 线条保持准确。" beforeLabel="GPX on Mapbox"
:::

## Trail 适合哪些风格

- Ink Wash：适合山地、海岸线和戏剧性地形。
- Watercolor：适合湖泊、森林和柔和礼品印刷。
- Topographic：适合海拔就是故事核心的徒步路线。
- Vintage Map：适合背包路线和国家公园记忆。

## 礼物和打印建议

如果是登顶、湖边环线或国家公园徒步，下载后可以在排版里加入 trail 名称和日期。垂直爬升适合竖版，环线适合方图，山脊穿越适合横版。

免费账号可用 1 积分生成 1K 图片，并选择全部十种常规比例。有效的 Plus/Pro 订阅或大于零的 pack 积分余额可解锁更高质量的图片模型，以及 1K/2K 生成，分别消耗 1/2 积分。各档均支持相同的十种比例：1:1、2:3、3:2、3:4、4:3、4:5、5:4、9:16、16:9、21:9。

免费下载为带水印 JPEG；拥有无水印下载权益时可下载无水印 PNG 原图。通过 pack 积分已解锁的作品版本，在 pack 余额耗尽后仍保留该下载权益。

打印尺寸应按下载文件的实际像素和打印服务要求的 PPI 计算：每边厘米数 = 像素 ÷ PPI × 2.54。例如，2048 像素在 300 PPI 下约为 17.3 厘米。「2K」不自动保证适合 A3；还需考虑裁切、留白和观看距离，下单前先检查打样。

## 常见问题

:::faq
### 可以用 AllTrails 活动，而不是 trail 页面吗？
可以。如果你记录了自己的徒步，那份 GPX 往往比推荐路线更个人化，因为它就是你真实走过的线。

### Cartosketch 会直接连接 AllTrails 吗？
不会。先从 AllTrails 导出 GPX，再把文件上传到 Cartosketch。

### 地图里会包含地形吗？
是的。AI 生成艺术底图，路线线条则根据上传坐标独立绘制。周边地图细节可能偏离现实。
:::
