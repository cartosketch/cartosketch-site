---
title: 用 AI 对话创建第一张地图、路线作品或可玩世界
description: 描述地点或上传 GPS 轨迹，检查推荐设置与价格，再生成第一份 Cartosketch 作品或游戏存档。
category: 入门指南
date: '2026-10-24'
author: Jack Pan
readingTime: 5 分钟阅读
ctaHref: "/dash/chats"
---

:::lead
先说你想做什么：把有意义的地点画成艺术图、纪念一次运动，或在游戏里探索一小片真实地方。Cartosketch 创建对话会帮助你选择产品和设置，生成前由你确认方案。
:::

## 选择想要的结果

| 你的目标 | 创建类型 | 需要提供 |
| --- | --- | --- |
| 地点的数字插画 | Map 地图作品 | 地标或地址，以及城市和国家 |
| 跑步、骑行或徒步纪念图 | Route 路线作品 | 你的 GPX 或 FIT 文件 |
| 可玩的游戏存档 | World 世界 | 小范围真实地点和游戏格式 |

Minecraft 风格图片属于 Map；World 是导入游戏的存档。第一条消息可以明确说“可玩的世界”或“二维艺术图”，帮助对话区分。

## 开始创建对话

1. 打开[新建对话](/dash/chats)，实际创建入口是控制台的 **+ New**，也可[直接开始](/dash/chats)。
2. 描述目标，例如“把法国巴黎埃菲尔铁塔画成竖版水彩地图，准备作为礼物”。路线作品要附上 GPX/FIT 文件；World 要说明具体的小范围地点，以及 Java、Bedrock 或 Luanti 格式。
3. 回答必要问题。地点有重名时，核对城市和地图预览再选择。只给地名不能代替你实际记录的 GPS 轨迹。
4. 检查方案。点 **Edit all settings** 查看风格、比例、分辨率，或 World 的格式、模式和范围。
5. 核对积分报价，再点 **Confirm and generate**。讨论想法和调整方案本身不会启动付费生成。
6. 完成后打开作品编辑器检查并下载；之后可以回到已保存的对话。

上面的提示词是写法示例，并非已经生成的结果。换成你自己的地点或活动，始终检查方案中的位置。

## 确认前检查什么

Map 和 Route 先选风格与构图。免费权限生成 1K；Plus/Pro 或有积分包余额的账户可选 1K、2K，成功交付一次图片分别消耗 1、2、3 个积分。所有账户都能选择支持的常规比例。

World 要选实际使用的游戏格式，以及 Objects only、Objects + Terrain 或 Terrain only 模式。新世界范围为 0.01–1 km²，每边最多 1,024 米；如果编辑器显示更低上限，以它为准。当前允许范围内，每次 World 生成消耗 1 个积分。第一次可从小地标片区开始。

新账户赠送 1 个积分。以具体任务显示的报价和余额为准。图片在成功交付时扣费；World 确认失败或取消后退还已扣积分。

## 什么时候使用编辑器

对话适合讨论想法、确认方案。精确调整地图取景、路线呈现、World 边界或出生点时，打开关联的编辑器。Map 的 GeoJSON 图层也在 Map 编辑器上传。改动取景后检查预览，再在编辑器生成或返回对话确认。

Map 或 Route 已有图片后，可以[在对话中提出视觉修改](/zh/guides/edit-map-art-with-ai-chat)。换地点、取景或其他输入设置则需要重新生成。World 存档不使用这套图片修改流程。

## 等待和下载

准备并提交输入时保持页面打开。图片任务被接受、状态提示可在后台继续后，就可以离开并稍后返回。要取消正在运行的图片任务，使用对话输入框中的停止按钮。若图片已就绪但等待积分，充值后在到期前点 **Continue** 继续交付；结果最多保留 24 小时。

免费图片下载为带水印 JPEG；当前付费权限或作品已有的无水印下载权益可取得原始 PNG。World 的 Java/Luanti 下载为 ZIP，Bedrock 为 `.mcworld`。导入方法见[格式指南](/zh/guides/minecraft-world-java-vs-bedrock)。

## 生成前的真实方案

:::image src="/content-examples/2026-10/map-watercolor-plan.jpg" alt="真实科莫湖方案：Watercolor、3:4、1K，报价 1 credit。这是输入地图与设置，并非已生成的水彩作品。" caption="真实科莫湖方案：Watercolor、3:4、1K，报价 1 credit。这是输入地图与设置，并非已生成的水彩作品。"
:::

:::image src="/content-examples/2026-10/world-eiffel-plan.jpg" alt="真实铁塔方案：Java、Objects + Terrain、Creative、0.06 km²，报价 1 credit。这是规划界面，不是已导出的世界或游戏画面。" caption="真实铁塔方案：Java、Objects + Terrain、Creative、0.06 km²，报价 1 credit。这是规划界面，不是已导出的世界或游戏画面。"
:::

确认前请阅读实际设置。本例输入要求为 0.04 km²，而地点解析后得到的选区是 0.06 km²。需要精确边界时应打开 World 编辑器调整，不能只凭请求中的数字判断最终面积。

## 路线作品：已有成品示例

把输入地图和路线作品放在一起，可以更直观地理解 Route 的产物。这里复用 Garmin 指南中的纽约马拉松示例，不是新上传记录，也不是对话修改演示。

:::compare before="/examples/route/marathon/input/blueprint-nyc-marathon.png" after="/examples/route/marathon/sketch/blueprint-nyc-marathon.jpg" alt="纽约马拉松：已有路线地图与蓝图作品示例。" caption="纽约马拉松：已有路线地图与蓝图作品示例。" beforeLabel="GPX / Mapbox"
:::

具体操作可看[马拉松指南](/guides/turn-your-marathon-gpx-into-wall-art)或[Garmin 导出指南](/guides/export-gpx-from-garmin-to-map-art)，最后按[打印指南](/guides/choose-map-art-resolution-for-printing)核对尺寸。

:::faq
### 能直接贴 Strava 链接代替轨迹文件吗？
这套流程需要导出并上传 GPX 或 FIT，路线坐标来自你提供的文件。

### 为什么对话要求更具体的地点？
可能存在同名地点，或 World 区域过大。补充城市和国家、选择正确候选，或改用更小的地标片区。

### 试用一定要订阅吗？
不需要。可以先用注册积分；需要更多时，除订阅外也可一次性购买积分包，见[价格说明](/zh/pricing)。
:::

继续阅读[地标作品](/zh/guides/famous-landmarks-as-map-art)、[马拉松路线](/zh/guides/turn-your-marathon-gpx-into-wall-art)或[第一个 World](/zh/guides/turn-any-location-into-a-minecraft-world)。准备礼物可看[个性地图礼物](/zh/use-cases/custom-map-gifts)。
