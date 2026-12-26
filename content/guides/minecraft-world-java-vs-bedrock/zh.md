---
title: Java、Bedrock 还是 Luanti：选择格式并导入世界
description: 选择与你的游戏匹配的格式，导入 Java ZIP、Bedrock .mcworld 或 Luanti ZIP，并了解版本与转换限制。
category: 世界指南
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 约 4 分钟阅读
ctaHref: "/dash/chats"
---

:::lead
选择与你的游戏匹配的格式，导入 Java ZIP、Bedrock .mcworld 或 Luanti ZIP，并了解版本与转换限制。
:::

生成模式不改变导入方法。在[新建对话](/dash/chats)中生成前先选好格式。

## 按实际玩的游戏选择格式

- **Java → `.zip`**：桌面端 Minecraft: Java Edition，导出目标为 **Java 1.20.4**。
- **Bedrock → `.mcworld`**：Windows 或移动端 Minecraft Bedrock；主机端需要额外转移步骤。导出目标为 **Bedrock 1.20.50+**。
- **Luanti → `.zip`**：需要 Luanti 并安装 **Mineclonia**，不能用 Minecraft 客户端打开。支持 Creative 和 Survival，不支持 Spectator。

## 导入下载文件

**Java：**解压 ZIP，把直接包含 `level.dat` 和 `region/` 的世界文件夹放进当前游戏实例的 `saves`。默认路径：Windows 为 `%appdata%\.minecraft\saves`，macOS 为 `~/Library/Application Support/minecraft/saves`，Linux 为 `~/.minecraft/saves`。第三方启动器可能使用独立目录。打开单人游戏；若找不到世界，检查是否多套了一层文件夹。

**Bedrock：**在 Windows 用 Minecraft 打开下载的 `.mcworld`；移动端可通过文件管理器的“打开方式”或“分享”选择 Minecraft，具体取决于系统支持。等导入成功后查看世界列表。若文件被压缩软件打开，改选 Minecraft；把 Java ZIP 改扩展名不能转换格式。主机端不能照搬直接文件导入，可能需要先在支持的 Windows/移动设备导入，再通过 Realm 转移，并满足账户、订阅及平台条件；不是主机上一键导入。

**Luanti：**先安装 Mineclonia，再解压下载文件，把包含 `world.mt` 和 `map.sqlite` 的世界文件夹放进 Luanti 用户数据目录下的 `worlds/`。重启或刷新世界列表后选择它。找不到世界时检查文件夹层级和当前安装使用的数据目录；提示缺少游戏时检查 Mineclonia。

## 版本兼容性

以上是导出目标版本，不是对所有游戏版本、设备或整合包的保证。换版本打开前先备份。跨格式导出可能近似替代材质和方块状态；不要期待实体、红石、容器无损转换，也不要认为两次独立生成结果完全一致。

在当前 **0.01–1 km²、每边最多 1,024 米**范围内，任意格式和模式每次生成均为 **2 credits（积分）**。新账户注册获得 **1 credit**。生成耗时不固定，不承诺具体完成时间；确认失败或取消后退回已扣积分。

**相关指南**: [把一个真实小区域变成可游玩的 Minecraft 世界](/zh/guides/turn-any-location-into-a-minecraft-world) · [为 Minecraft 世界选择合适的区域](/zh/guides/choose-the-right-area-for-your-minecraft-world)
