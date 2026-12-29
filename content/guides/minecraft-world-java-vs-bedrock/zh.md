---
title: 如何把 World 存档导入 Minecraft Java 版
description: World V3 新建存档仅支持 Java 版 1.20.4。了解 ZIP 解压位置、存档不显示的排查方法，以及旧版文件的导入步骤。
category: 世界指南
date: '2026-07-15'
updated: '2026-12-29'
author: Jack Pan
ctaHref: /dash/worlds/new
coverImage: /content-examples/2026-12/world/lucerne.webp
---

## Minecraft Java Edition 1.20.4

保留原始 ZIP 作为备份。如果已有同名的 `Cartosketch` 文件夹，先给新文件夹改名。尝试其他游戏版本时请使用副本。

将 ZIP 里的 Cartosketch 文件夹解压到 saves 目录，在 Minecraft Java 版 1.20.4 中打开。默认使用创造模式，生成前也可以选择生存或旁观模式。

**Java：**解压 ZIP，把直接包含 `level.dat` 和 `region/` 的世界文件夹放进当前游戏实例的 `saves`。默认路径：Windows 为 `%appdata%\.minecraft\saves`，macOS 为 `~/Library/Application Support/minecraft/saves`，Linux 为 `~/.minecraft/saves`。第三方启动器可能使用独立目录。打开单人游戏；若找不到世界，检查是否多套了一层文件夹。

## Bedrock / Luanti

**仅适用于旧存档的导入步骤**

以下说明仅供已有旧文件的用户使用。World V3 不提供这两种格式的导出。

**Bedrock：**在 Windows 用 Minecraft 打开下载的 `.mcworld`；移动端可通过文件管理器的“打开方式”或“分享”选择 Minecraft，具体取决于系统支持。等导入成功后查看世界列表。若文件被压缩软件打开，改选 Minecraft；把 Java ZIP 改扩展名不能转换格式。主机端不能照搬直接文件导入，可能需要先在支持的 Windows/移动设备导入，再通过 Realm 转移，并满足账户、订阅及平台条件；不是主机上一键导入。

**Luanti：**先安装 Mineclonia，再解压下载文件，把包含 `world.mt` 和 `map.sqlite` 的世界文件夹放进 Luanti 用户数据目录下的 `worlds/`。重启或刷新世界列表后选择它。找不到世界时检查文件夹层级和当前安装使用的数据目录；提示缺少游戏时检查 Mineclonia。

- [把真实地点做成 Minecraft 世界](/guides/turn-any-location-into-a-minecraft-world)
- [Minecraft 世界该选多大？](/guides/choose-the-right-area-for-your-minecraft-world)
