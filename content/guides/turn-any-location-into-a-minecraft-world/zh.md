---
title: 把一个真实小区域变成可游玩的 Minecraft 世界
description: 从具体地标开始，在对话中确认范围与设置，导出 Java、Bedrock 或 Luanti 存档。了解当前限制、积分和导入步骤。
category: 世界指南
date: '2026-07-06'
updated: '2026-10-24'
author: Jack Pan
readingTime: 约 4 分钟阅读
ctaHref: "/dash/chats"
---

:::lead
Cartosketch 能把真实地点的一小片区域做成可游玩的存档，而不只是 Minecraft 风格图片。广场、校园的一部分或几条街道都适合第一次尝试。你需要一个 Cartosketch 账户，以及对应格式的游戏。
:::

## 创建第一个世界

1. 打开[新建对话](/dash/chats)，说明想把哪个具体地标周边做成可游玩世界，附上城市和国家。知道游戏版本时，一并说明 Java、Bedrock 或 Luanti。
2. 回答地点确认问题，检查建议区域。如果地点过大，换成更具体的小地点；对话不会暗中裁剪过大的地点。
3. 检查格式、生成模式、游戏模式和时间。需要精调边界或出生点时，在生成前打开 World 编辑器。出生点留空时，生成器会在区域内选择安全位置。
4. 核对面积与 2 credits 报价，再确认生成。通过任务状态查看进展；耗时受排队、数据和生成过程影响，没有固定完成时间保证。
5. 完成后查看预览并下载。已完成世界的区域会锁定；更换区域或格式时新建世界。确认失败后可调整设置重试。

## 三种生成模式

三种格式都支持以下模式，默认是 **Java + Objects only**。

- **Objects only（仅对象）**：在平地上放置地图中的建筑和道路，适合紧凑的城市搭建项目。
- **Objects + Terrain（对象与地形）**：在真实高程地形上放置地图对象，适合坡度很重要的地点。
- **Terrain only（仅地形）**：使用真实地形，不添加道路或建筑，适合自己继续搭建。

## 下载并游玩

- **Java（`.zip`）**：解压后把世界文件夹放进游戏的 `saves`；导出目标为 **Java 1.20.4**。
- **Bedrock（`.mcworld`）**：在支持的 Windows/移动设备上用 Minecraft 打开；导出目标为 **Bedrock 1.20.50+**。主机端需要额外转移步骤。
- **Luanti（`.zip`）**：先安装 **Mineclonia**，再把解压后的世界放进 Luanti 的 `worlds/`。支持 Creative 和 Survival，不支持 Spectator。

详细步骤和排错见[格式与导入指南](/zh/guides/minecraft-world-java-vs-bedrock)。换游戏版本前先备份；不保证兼容所有版本或整合包。

## 数据、耗时与积分

AI 基于真实地图数据生成世界；对象使用 OpenStreetMap（© OpenStreetMap contributors），地形模式使用真实高程。地图覆盖程度和方块简化会影响结果，建筑不一定是精确复刻。

在当前 **0.01–1 km²、每边最多 1,024 米**范围内，任意格式和模式每次生成均为 **2 credits（积分）**。新账户注册获得 **1 credit**。生成耗时不固定，不承诺具体完成时间；确认失败或取消后退回已扣积分。

**相关指南**: [为 Minecraft 世界选择合适的区域](/zh/guides/choose-the-right-area-for-your-minecraft-world) · [Java、Bedrock 还是 Luanti：选择格式并导入世界](/zh/guides/minecraft-world-java-vs-bedrock)
