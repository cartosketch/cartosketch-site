---
title: "从地图选区到下载第一个 3D 城市模型"
description: "用伦敦诺丁山跟做一次，读懂免费预检和报价，旋转检查模型，再下载 GLB、预览图和数据署名。"
category: "Diorama 入门"
date: "2026-12-15"
updated: '2026-12-20'
author: "Jack Pan"
readingTime: "4 分钟阅读"
useCaseSlug: neighborhood-diorama
ctaHref: "/dash/dioramas/new?sample=london"
coverImage: "/content-examples/2026-12/diorama/london/0.webp"
aiDisclosure: "界面截图使用演示账号和已保存的伦敦选区数据。模型由地图数据生成，屋顶、立面等细节经过 AI 补充。"
---

:::lead
在伦敦诺丁山，有一排房子沿着绿地拐了个弯。先看俯视图，记住弯道两头各通向哪里。等屋顶转到眼前，你还能认出这排房子吗？
:::

:::video src="/content-examples/2026-12/diorama/london-bend.mp4" poster="/content-examples/2026-12/diorama/london-bend.jpg" title="伦敦诺丁山的弯道，从俯视到侧视，12 秒无声演示" caption="在第 7 秒暂停。前排屋顶挡住了一部分街道，绿地边缘仍勾出了弧线。这段实验动画和[八视角示例](/guides#diorama-examples)是两次生成的结果，屋顶细节有所不同。"
:::

[用这个伦敦选区免费预检](/dash/dioramas/new?sample=london)。确认创建前可以反复调整取景。

跟着 [YouTube 伦敦实操视频](https://youtu.be/YZxatXWDf-A)一起做，也可以直接跳到[选区预检](https://youtu.be/YZxatXWDf-A?t=80)、[旋转模型](https://youtu.be/YZxatXWDf-A?t=130)或[导出文件](https://youtu.be/YZxatXWDf-A?t=180)。

## 1. 先框住一条街

登录后打开 [New](/dash/chats)，选择 **Diorama**，点击 **London** 示例。也可以从上面的链接载入伦敦，或在 Diorama 编辑器输入 **51.51290, -0.20260**。

整张正方形地图就是模型的生成范围。选 **256 m**，拖动地图让绿地和住宅同时出现在画面里，房顶后面也留一点余地。切换到 **512 m** 后，中心点保持不变，每条边的覆盖距离翻倍。

:::image src="/content-examples/2026-12/diorama/choose.png" size="compact" alt="选区面板中已选中 256 米，下方是 Check area 按钮" caption="这次选 256 米。点击 Check area 免费预检。"
:::

## 2. 扣积分前，先读懂轮廓图

点 **Check area**。预检图上方朝北，可以沿着两排建筑之间的空隙寻找弯道。如果想保留的房子跨过边界，先点 **Change area** 平移选区，再考虑放大。

:::image src="/content-examples/2026-12/diorama/checked.png" alt="伦敦选区的建筑轮廓和报价，共 197 栋建筑，7% 的高度由系统估算，报价 5 积分" caption="这次预检有 197 栋建筑，其中 13 栋高度为估算值，四舍五入显示为 7%。这个比例无法说明窗户等细节的准确度。"
:::

看整排住宅时保留 **Whole neighborhood**。想突出单栋地标，可以看看 **Building to emphasize** 列表里有没有它。如果目标建筑被边界切开，先重新取景。可用数据太少时，试着移向地图上有清晰建筑轮廓的街道再检查。

## 3. 核对报价，确认创建

边长 256 米收 **5 积分**，512 米收 **8 积分**。主体靠近边缘时，先看[两种尺寸怎么选](/guides/choose-a-diorama-area)。给模型起名，核对余额与报价有效期，再点 **Create miniature**。报价过期可以重新预检。

生成中可以离开页面，稍后回到 Diorama 查看。交付时只扣一次积分，失败免扣。如果生成期间余额被其他订单用掉，按页面显示的截止时间在 24 小时内补足积分并解锁即可。

## 4. 旋转查看，保存文件

:::image src="/content-examples/2026-12/diorama/download.png" size="compact" alt="手机上的诺丁山成品页，顶部可下载 GLB 和 ZIP，中间可打开 3D" caption="手机点 Open 3D，拖动旋转、双指缩放。电脑可以用滚轮缩放。"
:::

把模型转到绿地在前、住宅在后的位置。试着沿原来的弯道看过去，即使屋顶颜色发生变化，也能靠街道走势找到方向。

只要模型就点 **GLB**。点 **Download ZIP** 还能拿到 PNG 预览图、说明和数据署名，请连同署名一起保存。已交付的作品重复下载免费。**Use same area** 会开始一次新的选区流程，重新创建要另行确认报价。

继续了解[哪些细节来自地图](/guides/how-to-read-a-3d-city-diorama)，或[比较平面地图画与立体模型](/blog/map-art-diorama-comparison)。

地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，采用 ODbL 许可。高程数据见 [Mapzen 地形署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。
