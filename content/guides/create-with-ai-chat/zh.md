---
title: 用 AI 对话创建第一张地图、路线作品或可玩世界
description: 描述地点或上传 GPS 轨迹，检查推荐设置与价格，再生成第一份 Cartosketch 作品或游戏存档。
category: 入门指南
date: '2026-10-24'
author: Jack Pan
readingTime: 5 分钟阅读
ctaHref: "/dash/chats"
updated: '2026-12-29'
---

:::lead
从一个地点开始制作地图，从一条实测轨迹开始绘制路线，或从一个地标开始搭建世界。扣点前，先在编辑器中检查取景。
:::

## 选择想要的结果

| 你的目标 | 创建类型 | 需要提供 |
| --- | --- | --- |
| 地点的数字插画 | Map 地图作品 | 地标或地址，以及城市和国家 |
| 跑步、骑行或徒步纪念图 | Route 路线作品 | 你的 GPX 或 FIT 文件 |
| 可旋转、下载的三维模型 | Diorama 微缩景观 | 街道或地标，以及所在城市 |
| 可玩的游戏存档 | World 世界 | 星球和地标，或街道和城市 |

想要 Minecraft 风格的图片，选择 Map。想在游戏里探索，选择 World，生成 Minecraft Java 版 1.20.4 的可玩存档。

## 开始创建对话

1. 打开[新建](/dash/chats)。选择 **Map** 输入地标和城市，或选 **Route** 导入不超过 25 MB 的 GPX 或 FIT 文件。
2. 发送请求后，在编辑器里检查项目。调整取景，核对地图四边、风格和分辨率。
3. 核对 **Generate** 上的报价。创建 **World** 时点击 **Review world**，填写名称、核对尺寸后再点 **Create world**。

:::image src="/content-examples/2026-12/studio/route.png" alt="Route · GPX" size="compact" caption="示例 GPX。保存前检查轨迹。"
:::

## 确认前检查什么

Map 和 Route 先选风格与构图。免费权限生成 1K；Plus/Pro 或有积分包余额的账户可选 1K、2K，成功交付一次图片分别消耗 1、2 个积分。所有账户都能选择支持的常规比例。

[Diorama 微缩景观](/zh/guides/create-a-3d-city-diorama) · 可以直接说想做哪条街的三维模型。 整张可见地图就是模型范围。免费预检后，系统给出推荐，你可以自行选择建模方式。成功交付才扣积分。 256 米和 512 米两档，标准建模分别需 2、3 积分，精细建模分别需 5、8 积分。

打开 [World](/dash/worlds/new)，选择地球、月球或火星并搜索地标。也可以在[创作对话](/dash/chats)里说“创建月球哥白尼环形山的 World”或“生成火星奥林匹斯山的 World”。平移地图，让整张可见地图覆盖想生成的区域。每边可选 256、512 或 1024 个方块，分别消耗 1、2 或 3 积分。默认每边 512 个方块。

新账户赠送 1 个积分。以具体任务显示的报价和余额为准。图片和 World 均在成功交付时扣费。World 生成失败或取消不扣积分。

## 什么时候使用编辑器

要添加 GeoJSON 图层，直接打开 [Map](/dash/maps/new)，使用 **Import GeoJSON** 导入不超过 1 MB 的文件。

[修改 Map 或 Route 插画](/guides/edit-map-art-with-ai-chat) · 选中一个版本，在 Edit selected version 中描述一处修改，核对 Edit 按钮上的费用。要恢复旧版，选中后点 Make current。

## 等待和下载

从项目里查看进度。如果交付时余额不足，24 小时内补足积分并点击 **Settle**。

免费图片下载为带水印 JPEG；当前付费权限或作品已有的无水印下载权益可取得原始 PNG。

World 生成后，可以在线预览 3D 地表，再点 **Download ZIP** 下载存档。将压缩包里的 `Cartosketch` 文件夹解压到 Minecraft Java Edition 的 `saves` 目录，然后在单人游戏里打开。

**导入旧存档**

World V3 新建存档仅支持 Java Edition。如果你有旧版 Bedrock 的 `.mcworld` 文件或 Luanti 的 ZIP 存档，请打开[旧存档导入指南](/zh/guides/minecraft-world-java-vs-bedrock#bedrock-luanti)，查看对应游戏的导入步骤。

## 核对生成按钮上的积分

:::image src="/content-examples/2026-12/studio/map.png" alt="Map · Watercolor · 1K" size="compact" caption="示例余额"
:::

## 路线作品：已有成品示例

把输入地图和路线作品放在一起，可以更直观地理解 Route 的产物。这里复用 Garmin 指南中的纽约马拉松示例，不是新上传记录，也不是对话修改演示。

:::compare before="/examples/route/marathon/input/blueprint-nyc-marathon.png" after="/examples/route/marathon/sketch/blueprint-nyc-marathon.jpg" alt="纽约马拉松：已有路线地图与蓝图作品示例。" caption="纽约马拉松：已有路线地图与蓝图作品示例。" beforeLabel="GPX / Mapbox"
:::

具体操作可看[马拉松指南](/guides/turn-your-marathon-gpx-into-wall-art)或[Garmin 导出指南](/guides/export-gpx-from-garmin-to-map-art)，最后按[打印指南](/guides/choose-map-art-resolution-for-printing)核对尺寸。

:::faq
### 能直接贴 Strava 链接代替轨迹文件吗？
这套流程需要导出并上传 GPX 或 FIT，路线坐标来自你提供的文件。

### 为什么对话要求更具体的地点？
可能有多个同名地点。补充城市和国家，再对照地图确认位置。创建 World 时，可以从一个地标或路口开始。

### 试用一定要订阅吗？
不用。注册赠送的 1 积分可以生成一张 1K 图片，也可以在任一星球上生成一份每边 256 个方块的 World。查看[套餐](/zh/pricing)。
:::

继续阅读[地标作品](/zh/guides/famous-landmarks-as-map-art)、[马拉松路线](/zh/guides/turn-your-marathon-gpx-into-wall-art)或[第一个 World](/zh/guides/turn-any-location-into-a-minecraft-world)。准备礼物可看[个性地图礼物](/zh/use-cases/custom-map-gifts)。
