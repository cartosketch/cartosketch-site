---
title: 如何导出 Garmin GPX 并制作成地图艺术
description: 从 Garmin Connect 导出跑步、骑行、徒步或比赛路线，再用 Cartosketch 把精确 GPX 轨迹变成可打印的 AI 路线艺术。
category: 路线指南
date: '2026-06-29'
updated: '2026-12-26'
author: Jack Pan
readingTime: 约 6 分钟阅读
ctaHref: "/dash/routes/new"
---

:::lead
Garmin 里已经有你真正想纪念的路线：你完成的马拉松、训练过的爬坡、一直想讲给别人听的骑行。导出 GPX，上传到 Cartosketch，这条精确路线就能变成一张可装裱的路线海报。
:::

:::summary title="快速流程"
- 在网页端 Garmin Connect 打开目标活动。
- 将活动或路线导出为 GPX 文件。
- [Route](/dash/routes/new) · GPX / FIT
:::

## 1. 从 Garmin Connect 导出 GPX

最稳定的方式是使用网页端 Garmin Connect。打开你想保留的活动或路线，找到导出或设置菜单，选择 GPX 选项。Garmin 的界面会随时间变化，所以具体按钮名称可以灵活理解；你需要的是以 `.gpx` 结尾的文件。

如果 Garmin 提供多种格式，给 Cartosketch 用时优先选 GPX。Cartosketch 也支持 FIT，但 GPX 更容易检查、分享和归档。

## 2. 上传前先检查文件

GPX 应该只包含你想挂到墙上的路线。一份干净的比赛或骑行文件通常就很好。如果活动里包含热身绕圈、错误 GPS 点，或完赛后很长一段步行，建议先在路线编辑工具里修剪后再导出。

如果是做礼物，最佳来源通常是官方赛事 GPX，或完赛者本人记录的一条干净活动。

## 3. 上传到 Cartosketch

1. 在 Route 导入不超过 25 MB 的 GPX 或 FIT，保存项目，在 Adjust map 检查完整轨迹。线路按上传的坐标绘制，赛事统计请另行添加。
2. 在 Artwork 选择风格和分辨率，核对 Generate 按钮上的积分。图片细节可能与地图不同，尤其是标注和建筑。
3. 选中一个版本，在 Edit selected version 中描述一处修改，核对 Edit 按钮上的费用。要恢复旧版，选中后点 Make current。

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX · Save project" size="compact"
:::

Cartosketch 根据上传的 GPX 或 FIT 坐标，将路线作为独立、确定性的图层叠加到 AI 生成的艺术底图上，路线线条不由 AI 重描或编造。源文件的 GPS 误差仍会影响结果，艺术底图中的街道、地形和海岸线也可能偏离现实；作品不作为导航地图使用。

:::compare before="/examples/route/marathon/input/blueprint-nyc-marathon.png" after="/examples/route/marathon/sketch/blueprint-nyc-marathon.jpg" alt="蓝图风格的纽约马拉松路线" caption="GPX 路线变成蓝图风格海报，同时路线几何保持固定。" beforeLabel="GPX on Mapbox"
:::

## 4. 选择合适风格

- Watercolor：适合礼物、旅行纪念和柔和墙面装饰。
- Blueprint：适合马拉松赛道、技术感路线海报和城市赛事。
- Vintage Map：适合长距离骑行、沿海路线和经典探险感。
- Comic：适合高对比海报和社媒分享。

路线保持不变，风格改变的是情绪。

## 5. 下载并打印

免费账号可用 1 积分生成 1K 图片，并选择全部十种常规比例。有效的 Plus/Pro 订阅或大于零的 pack 积分余额可解锁更高质量的图片模型，以及 1K/2K 生成，分别消耗 1/2 积分。各档均支持相同的十种比例：1:1、2:3、3:2、3:4、4:3、4:5、5:4、9:16、16:9、21:9。

免费下载为带水印 JPEG；拥有无水印下载权益时可下载无水印 PNG 原图。通过 pack 积分已解锁的作品版本，在 pack 余额耗尽后仍保留该下载权益。

打印尺寸应按下载文件的实际像素和打印服务要求的 PPI 计算：每边厘米数 = 像素 ÷ PPI × 2.54。例如，2048 像素在 300 PPI 下约为 17.3 厘米。「2K」不自动保证适合 A3；还需考虑裁切、留白和观看距离，下单前先检查打样。

## 常见问题

:::faq
### 从 Garmin 导出 GPX 还是 FIT？
能选 GPX 时优先选 GPX。Cartosketch 支持 GPX 和 FIT，但 GPX 更容易预览、归档，也更方便在工具间流转。

### 可以用 Garmin 里记录的比赛活动，而不是规划路线吗？
可以。已完成活动往往是最好的来源，因为它就是你真实跑过或骑过的线。上传前只需要修剪明显错误的 GPS 点。

### Cartosketch 会改变路线形状吗？
线条依据文件中的坐标绘制，也会包含 GPS 记录误差。打印前请检查路线与艺术底图的对应关系。
:::
