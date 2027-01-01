# 内容与多语言

博客、案例画廊、指南分别放在 `content/blog/`、`content/gallery/`、`content/guides/`。一个主题使用一个稳定的英文目录名。每种语言一份 Markdown，英语原稿为 `en.md`，中文译文为 `zh.md`。参见[选择创作类型](../content/guides/choose-your-first-project/en.md)。

## 新建与更新

1. 在对应栏目新建目录并写英文原稿。[内容字段](../src/content.config.ts)要求非空标题和描述。描述应告诉读者能完成什么，避免复述标题。
2. 已发布内容保留原始日期，实质修改用 `updated`。封面图明确标注实拍、生成效果或界面截图。使用 AI 参与的素材时按文章需要填写 `aiDisclosure`。
3. 创建按钮的 `ctaHref` 使用单斜杠开头的站内路径。没有创建入口时可省略。检查登录后能返回目标路径。
4. 翻译完整页面，保留路径、格式名、数值、单位与图片对应关系。[集合加载器](../src/lib/articles.ts)按[语言表](../src/lib/urls.ts)检查十种语言。缺文件、正文为空或译文正文与英文完全一致时，构建会失败。请在同一次更新中补齐九份译文。
5. 用预览核对正文链接、替代文字、社交摘要、相关文章和移动端排版。检查标题与正文的尺寸、价格、交付格式和限制一致。

## 内容块

```markdown
---
title: "A walk along the river"
description: "Turn a recorded walk into a route illustration."
ctaHref: "/dash/routes/new"
---

:::lead
Start with a track you recorded on foot.
:::
```

[解析器](../src/lib/markdown.ts)支持 lead、summary、callout、pair、compare、image、video、youtube、matrix 与 faq。以已有文章中的同类块为例，保留参数名，结束行只写三个冒号。用 compare 时保持两张图片的取景和方向一致。不要把内嵌脚本、跟踪参数或私人地址写入正文。

### 引用公开视频

在[视频清单](../src/lib/videos.ts)登记已公开且核对过的频道作品，在[界面词条](../src/i18n/Videos.json)补齐标题和观看提示。正文按下例引用，短片使用直链，横版长片需要本地封面与按秒记录的章节。播放器只在点击封面后加载。页面应保留独立可用的图文步骤、来源和 YouTube 直链。固定页复用同一份清单和 `videoCard`。每页每个视频只引用一次。

```md
:::youtube key="london" note="沿绿地边缘找一排弯过去的屋顶。"
:::
```

## 全站翻译验收

正文、标题、摘要、图注、替代文字、视频提示和搜索词都应随语言切换。产品名、代码、文件名、署名、商标和截图中的操作按钮可保留原文。翻译政策页面时保留权威英文原文链接。更新日志按同一日期和版本维护各语言标题、摘要及每项改动。示例中“平移地图”始终指调整整张可见地图的取景；Photo 可以单独裁切。

[站点测试](../tests/site.ts)检查语言对应关系、自指规范网址、文章语言和[订阅源](../src/lib/feeds.ts)。博客和画廊沿用英文订阅地址，其他语言加对应前缀，例如 /zh/blog/feed 与 /zh/gallery/feed.xml。测试时要实际切换首页示例，并在窄屏检查长标题、表格和阿拉伯语排版。自动检查完成后仍需重点审读费用、授权、隐私和退款条款。

英文地址无语言前缀，其他语言使用对应前缀。文章改名先安排旧地址跳转，再检查规范网址、语言链接、站点地图、博客与画廊订阅源。修改固定页面时同步更新导航和 UI 词条。

### Pinterest 专用 RSS

英文博客和画廊分别生成 `/pinterest/blog.xml` 与 `/pinterest/gallery.xml`。两者不进入站点地图或公共订阅入口。[生成器](../src/lib/rss.ts)只在条目 link 中加入渠道参数，GUID 继续使用不带参数的规范网址。首发日取英文 date，修订用 updated，保留原路径及首发日。

[历史排除表](../src/data/pinterest-history.json)中的 through 是已由旧订阅覆盖的最后一天。首次切换前核对并补齐旧文章与配图路径。构建时只选择截止日后、北京时间构建日及以前的条目。缺少独立图片而使用旧默认封面的内容会被排除。相同图片路径忽略域名、查询串和锚点，跨两类内容按首发日和路径保留第一项。更换文件名或重新导出同一张图片时需人工查重。没有新条目时生成空频道，不用历史内容填充。未来日期的文章需到期重新构建。

**相关页面**: [索引](index.md) · [阿拉伯语与 RTL](arabic_rtl_localization.md) · [发布验收](astro_pages.md)
