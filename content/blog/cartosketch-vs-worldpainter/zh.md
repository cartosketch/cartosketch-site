---
title: Cartosketch vs. WorldPainter：从真实地点生成，还是亲手设计地形？
description: Cartosketch 从一小块真实地点出发生成可游玩的世界。WorldPainter 适合希望通过桌面工具亲手塑造地形的创作者。
category: 对比评测
date: '2026-07-16'
updated: '2026-10-24'
author: Jack Pan
readingTime: 约 3 分钟阅读
ctaHref: "/dash/chats"
---

Cartosketch 从一小块真实地点出发生成可游玩的世界。WorldPainter 适合希望通过桌面工具亲手塑造地形的创作者。

## 什么时候选择 WorldPainter

[WorldPainter 官方网站](https://www.worldpainter.net/)将其定位为面向 Minecraft Java Edition 的免费开源地形生成器。画笔和图层适合自主设计景观；如果塑造地形本身就是创作目标，它更合适。

它不是通用的存档编辑器。[官方 FAQ](https://www.worldpainter.net/trac/wiki/FAQ)说明已有世界的 Import/Merge 支持有限，合并可能破坏建筑。不要假定 Cartosketch 存档经过它编辑后能无损保存；应使用备份并核对版本兼容性。

## 什么时候选择 Cartosketch

想以一个小型真实场地为起点，并通过地点和生成配置完成创作，可以选择 Cartosketch。先开始对话，明确地点，在 World 编辑器检查范围，选择格式和模式，再确认报价生成。下载后仍需要对应游戏才能游玩。

## World 的范围、下载与费用

- **范围：**每次 0.01–1 km²，每边最多 1,024 米。适合小型场地，不是整座城市。
- **费用：**当前范围内每次 World 生成 **1 credit**。确认失败或取消后退还积分。
- **格式：**Java `.zip`、Bedrock `.mcworld`、Luanti `.zip`。Luanti 需要安装 Mineclonia。
- **模式：**Objects only 在平地放置地图对象；Objects + Terrain 结合对象和真实 DEM 高程；Terrain only 仅使用真实 DEM 地形，不添加道路或建筑。

Cartosketch 使用 AI 基于地图数据生成世界。对象模式使用 OpenStreetMap 数据（© OpenStreetMap contributors），地形模式使用高程数据。**每方块对应 2 米**，源数据缺失和方块近似都会限制还原程度；真实输入不保证精确的立面、高度或几何。格式转换也可能简化材质与方块状态。

生成时间取决于任务及队列，不承诺固定完成时长。地形覆盖和高差限制可能导致某些选区无法生成。

以上官方来源核查于 2026-10-24。本文由 Cartosketch 的创建者撰写。

## 下一步

- [了解真实地点 Minecraft 世界生成](/real-world-minecraft-generator)
- [为世界选择合适的区域](/guides/choose-the-right-area-for-your-minecraft-world)
- [选择世界格式并导入游戏](/guides/minecraft-world-java-vs-bedrock)

[开始创作对话](/dash/chats)
