# 内容与多语言

博客、案例画廊、指南分别放在 `content/blog/`、`content/gallery/`、`content/guides/`。一个主题使用一个稳定的英文目录名。每种语言一份 Markdown，英语原稿为 `en.md`，中文译文为 `zh.md`。参见[选择创作类型](../content/guides/choose-your-first-project/en.md)。

## 新建与更新

1. 在对应栏目新建目录并写英文原稿。[内容字段](../src/content.config.ts)要求非空标题和描述。描述应告诉读者能完成什么，避免复述标题。
2. 已发布内容保留原始日期，实质修改用 `updated`。封面图明确标注实拍、生成效果或界面截图。使用 AI 参与的素材时按文章需要填写 `aiDisclosure`。
3. 创建按钮的 `ctaHref` 使用单斜杠开头的站内路径。没有创建入口时可省略。检查登录后能返回目标路径。
4. 翻译完整页面，保留路径、格式名、数值、单位与图片对应关系。[集合加载器](../src/lib/articles.ts)会检查英文原稿。只有实际存在的语言版本才进入文章语言对应关系。回退显示英文时不要将其当作译文。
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

英文地址无语言前缀，其他语言使用对应前缀。文章改名先安排旧地址跳转，再检查规范网址、语言链接、站点地图、博客与画廊订阅源。修改固定页面时同步更新导航和 UI 词条。

**相关页面**: [索引](index.md) · [阿拉伯语与 RTL](arabic_rtl_localization.md) · [发布验收](astro_pages.md)
