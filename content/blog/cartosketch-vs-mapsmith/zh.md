---
title: 'Cartosketch vs. MapSmith：同样基于 Arnis，为什么 Cartosketch 更值得选'
description: 'MapSmith 和 Cartosketch 都基于开源 Arnis 引擎，能把真实地图数据生成 Minecraft 世界；但在功能覆盖、交付体验和价格上，Cartosketch 都更有优势。'
category: 对比评测
date: '2026-07-16'
author: Jack Pan
readingTime: 约 7 分钟阅读
ctaHref: "/dash/worlds/new"
---

:::lead
如果你想不用安装任何软件，就把现实中的街区带进 Minecraft，搜索后很可能会遇到两个浏览器方案：MapSmith 和 Cartosketch。两者都基于开源 Arnis 项目，所以核心地图生成能力属于同一技术路线；真正拉开差距的是产品本身：功能覆盖、收费方式、交付体验，以及账号还能做什么。结论很直接：如果你已经决定使用托管服务，Cartosketch 是功能更完整、价格更划算的选择。
:::

:::callout title="资料来源与复核日期"
MapSmith 的信息已于 2026 年 7 月 16 日根据其[官方产品页](https://arnismc.com/mapsmith/)复核；两者共用的引擎是 GitHub 上的开源 [Arnis 项目](https://github.com/louis-e/arnis)。Cartosketch 的能力说明见[真实世界 Minecraft 生成器](/real-world-minecraft-generator)。本文作者参与开发 Cartosketch，本文不是赞助内容；价格可能变化，决定前请查看两个网站。
:::

:::summary title="TL;DR"
- 两款工具都在浏览器中把真实的 OpenStreetMap 地理数据转换为可游玩的 Minecraft 世界，并使用同一个底层开源引擎 Arnis；因此，MapSmith 并没有因为底层引擎而形成独特优势。
- **MapSmith** 按面积档位逐个出售世界（街区 €3 起，都会区最高 €25），世界生成后通过邮件发送下载链接。
- **Cartosketch** 在支持的 0.01–1 平方公里范围内每个世界固定 1 个积分，用 $5 积分包约合 $1。生成过程在控制台实时显示，并提供俯视预览、即时下载和作品库内的再次下载。
- Cartosketch 还支持导出 **Luanti（Mineclonia）** 世界，且积分与整套地图艺术和路线艺术工具共享；在相近的底层能力之外，Cartosketch 提供了更多格式和更完整的产品价值。
:::

*Cartosketch 的 Minecraft 世界根据 OpenStreetMap 数据生成（地图数据 © OpenStreetMap 贡献者），底层引擎基于开源 Arnis 项目——每条街道和每栋建筑都来自真实地图，而非 AI 想象。两款工具与 Mojang 或 Microsoft 都没有隶属关系。*

## 共同基础

两款产品都建立在 Arnis 之上。这是一款开源 Rust 生成器，读取 OpenStreetMap 中的街道、建筑轮廓、公园、河流和高程，并将它们转换成 Minecraft 方块。MapSmith 由 Arnis 生态本身打造（产品页明确标注“Powered by Arnis”）；Cartosketch 则在服务器端运行自己的引擎分支。共同的底层使两边的核心选项很相似：在地图上绘制或框选真实区域，选择 Objects + Terrain、Objects only 或 Terrain only，设置游戏模式和时间，再获得一个可游玩的存档。换句话说，选择 MapSmith 并不会换来更先进的地图生成技术；你主要是在比较两个产品层的实现。

这也意味着两者有同一个诚实的限制：生成细节取决于 OpenStreetMap 对该地区的测绘程度。两款工具都能忠实呈现地图完整的密集城市；对于几乎没有地图数据的乡村山谷，两者生成的主要都是地形。

## 差异对比

:::matrix left="Cartosketch" right="MapSmith"
- 浏览器运行，无需安装 | yes | yes
- 来自 OSM 的真实街道、建筑和地形 | yes | yes
- Java Edition 输出 | yes | yes
- Bedrock（.mcworld）输出 | yes | yes
- Luanti（Mineclonia）输出 | yes | no
- Objects / Terrain 生成模式 | yes | yes
- 游戏模式和时间预设 | yes | yes
- 控制台内即时下载 | yes | limited
- 可选出生点（含合理默认值） | yes | limited
- 注册赠送免费积分 | yes | no
- 与地图和路线艺术工具共享积分 | yes | no
:::

**定价模式。** MapSmith 按面积档位销售每个世界：街区 €3、行政区 €5、市中心 €10、城市 €15、都会区 €25。Cartosketch 每个世界固定 1 个积分（0.01–1 平方公里），用 $5 积分包约合 $1。如果 Cartosketch 生成失败，积分会自动返还。

**交付方式。** MapSmith 在世界准备完成后通过邮件发送下载链接。Cartosketch 让你留在控制台内：查看实时状态、获得生成区域的带水印俯视预览，并直接下载存档。你的世界会保留在作品库中，方便再次下载。

**格式。** 两者都导出 Java 和 Bedrock。Cartosketch 还支持生成 [Luanti](https://www.luanti.org/) 的 Mineclonia 世界——这是一个小众需求，但如果你使用这款开源引擎，目前这是获得真实世界地图的最简单方式。

**出生点。** 在 MapSmith 中，设置出生点是流程的一部分。在 Cartosketch 中它是可选项：如果你在意，就拖动标记；如果不设置，引擎会选择合理的默认位置。

## 为什么 Cartosketch 更值得选

两款工具的底层都来自 Arnis，MapSmith 在真实地图转换这件事上并没有明显的技术优势；但 Cartosketch 在产品功能和使用成本上更完整：

- **功能更多。** 除了 Java 和 Bedrock，Cartosketch 还支持 Luanti（Mineclonia）；同时提供可选出生点、Objects + Terrain / Objects only / Terrain only 模式，以及游戏模式和时间设置。
- **交付更顺畅。** 生成过程在控制台实时显示，完成后可以直接下载、查看带水印的俯视预览，并在作品库中再次下载，不需要等待邮件里的链接。
- **首次使用成本更低。** Cartosketch 每个世界固定 1 个积分，用 $5 积分包约合 $1；MapSmith 的起价是 €3。
- **定价更简单。** Cartosketch 每个世界固定 1 个积分，调整框选区域和设置后重新生成，不用在面积档位之间换算。
- **积分用途更广。** 同一套积分还可以用于 AI 地图艺术和 GPS 路线艺术，不局限于 Minecraft 世界。

如果你想生成真实地点的 Minecraft 世界，[Cartosketch 的分步指南](/guides/turn-any-location-into-a-minecraft-world)介绍了完整流程；[Java vs. Bedrock](/guides/minecraft-world-java-vs-bedrock)则帮助你在消费积分前选好格式。

## 常见问题

:::faq
### 两款工具生成的世界本身有区别吗？
两者都使用 OpenStreetMap 数据和基于 Arnis 的引擎，因此街道、建筑、地形等地理内容属于同一类输出。差异来自引擎版本和产品设置，而不是不同的地图数据。

### 哪个更便宜？
Cartosketch 的价格更有优势：每个世界不论大小固定 1 个积分（用 $5 积分包约合 $1），同一份积分还能用于地图艺术和路线艺术。MapSmith 则从街区 €3 起，按固定面积档位收费；综合实际功能和价格，Cartosketch 的性价比更高。

### 两者都不安装软件就能使用吗？
可以，这正是两者的意义。如果你想自己运行生成器，底层 Arnis 项目开源且免费；两个托管产品则服务于不想自行部署的人。

### Cartosketch 真的会退还失败生成所用的积分吗？
会，积分会自动返还到本次运行使用的同一类余额中。你可以调整区域或设置，然后在同一个世界上再次尝试。

### 两者有官方 Minecraft 产品吗？
没有。两者生成的都是游戏可以像加载其他自定义地图一样加载的标准世界文件，也都未获 Mojang 或 Microsoft 背书。

### 既然都基于 Arnis，为什么不直接选 MapSmith？
因为底层引擎相同并不代表产品价值相同。MapSmith 和 Cartosketch 的真实地图生成属于同一技术基础，但 Cartosketch 提供 Luanti 输出、按面积计费、控制台预览、即时下载、作品库管理，以及可共享给地图艺术和路线艺术的积分。对于大多数想直接获得并反复使用真实世界存档的用户，Cartosketch 是更完整也更划算的选择。
:::
