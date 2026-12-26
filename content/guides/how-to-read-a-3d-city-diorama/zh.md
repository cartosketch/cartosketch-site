---
title: 如何看懂一座 3D 城市微缩模型
description: 拖动四组对比图，从柏林的穹顶、法兰克福的天际线到米兰的尖塔，分清哪些细节来自地图，哪些是艺术推测。
category: 实验手记
date: '2026-12-14'
updated: '2026-12-26'
author: Jack Pan
readingTime: 3 分钟阅读
ctaHref: "/dash/dioramas/new"
aiDisclosure: "这些画面来自 Diorama 的早期 3D 建模实验。建筑主体来自 OpenStreetMap，AI 根据地图信息补充屋顶、立面和街景细节。"
---

想先做一件自己的作品？[跟着伦敦选区完成预检、创建和下载](/guides/create-a-3d-city-diorama)。

以下早期渲染图用于讲解模型细节。自己制作时，拍一个街角可选 256 米，想纳入周边街区可选 512 米。

:::lead
先看柏林国会大厦前的草坪。把滑块从一端拖到另一端，沿着草坪上的斜路看过去。路口几乎没有移动，尽头那栋楼却从几个浅色体块变成了带穹顶的建筑。再拖一次，这回只盯着穹顶看。
:::

:::compare before="/content-examples/2026-12/diorama/berlin-base-1.jpg" after="/content-examples/2026-12/diorama/berlin-a-1.jpg" alt="柏林国会大厦前的草坪、步道、四角塔楼与中央穹顶" caption="柏林，512 米见方的街区，近景。两张图共用同一套建筑主体和相机位置。" beforeLabel="基础模型" afterLabel="补充细节后"
:::

我们选了 12 处街区，每处先搭建基础模型，再独立生成两版细节。前三组滑块对比添加细节前后的变化，最后一组让你看同一座教堂两次生成的差异。

## 1. 先找不会动的线

看法兰克福这组全景。先找前景的绿色地块，再找它旁边那条斜穿街区的路。沿路看两侧楼房的转角，就能判断装饰增加后，街道和楼群的相对位置有没有变化。

:::compare before="/content-examples/2026-12/diorama/frankfurt-base-0.jpg" after="/content-examples/2026-12/diorama/frankfurt-a-0.jpg" alt="法兰克福银行区的斜向道路、绿地和高楼群" caption="法兰克福，512 米见方。观察右侧并排高楼之间的空隙，再比较窗带和楼顶。" beforeLabel="基础模型" afterLabel="补充细节后"
:::

两版对齐，说明生成细节时保留了基础布局。基础模型本身也可能有误差。这里的 256 个建筑体块中，有 76 个缺少高度和楼层数据，实验为它们采用了 8 米的默认高度。想判断楼高是否准确，还需要独立的参考资料。

### 你能看出哪栋楼用了估算高度吗？

:::image src="/content-examples/2026-12/diorama/basel.png" alt="巴塞尔街区模型，红色坡屋顶之间有两处较大的平屋顶" caption="瑞士巴塞尔。这个早期样本边长 256 米，预检统计了 218 个建筑体块，其中 127 个采用估算高度，约占 58%。"
:::

挑一栋紧挨着平屋顶的红顶房子。两栋楼都画出了屋顶细节，单看成图，很难判断哪栋有实测高度。预检比例描述的是整个选区。若画面靠一座塔的高度来辨认，先找张侧面照片对照周围屋顶，再[决定怎么取景](/guides/choose-a-diorama-area)。

## 2. 看清地标靠什么被认出来

在罗马万神殿这组图里，先把彩色一侧收起来。仅凭圆形大厅和前方伸出的矩形门廊，你能认出它吗？再慢慢露出屋顶，看看哪一处变化最有帮助。

:::compare before="/content-examples/2026-12/diorama/rome-base-1.jpg" after="/content-examples/2026-12/diorama/rome-a-1.jpg" alt="罗马万神殿的圆形大厅、灰色穹顶和屋顶中央的深色圆圈" caption="罗马，256 米见方。屋顶中央的深色圆圈提示了天窗的位置。单凭这张图，无法判断模型里是否真的开了孔。" beforeLabel="基础模型" afterLabel="补充细节后"
:::

基础模型用地图里的轮廓和高度信息搭出主体。随后，AI 根据周边建筑、公开地名和局部尺寸设计屋顶、立面与街景。窗格越清楚，人越容易把它当作实景。具体有几扇窗、石材是什么颜色，都需要另行核实。

## 3. 把同一个地点做两次

最后看米兰主教座堂。这里换一种比较方式。滑块两边都有完整的颜色和装饰，使用同一份地图数据和同一条生成指令。试着数一数屋顶上突出的尖塔，再看教堂旁边的楼群。

:::compare before="/content-examples/2026-12/diorama/milan-a-1.jpg" after="/content-examples/2026-12/diorama/milan-b-1.jpg" alt="米兰主教座堂的两次独立建模结果，尖塔、屋顶和相邻街区的配色不同" caption="米兰，512 米见方。两次生成的教堂位置相同，尖塔的轮廓和密度却不同。两版都没有经过实地尺寸核对。" beforeLabel="第一次生成" afterLabel="第二次生成"
:::

下次看一座城市微缩模型，可以先认路，再认建筑，最后挑一个细节追问它的来源。要留住一段旅行记忆，你可能更在意从广场看过去的那条天际线。要复原一栋建筑，就得继续核对高度、开口和构件尺寸。

地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，采用 ODbL 许可。高程数据来源见 [Mapzen 地形瓦片署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。临水选区采用简化的水平地面。
