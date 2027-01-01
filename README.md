# Cartosketch

[Cartosketch](https://cartosketch.com) 的多语言营销站，使用 Astro 和 Cloudflare Pages。默认英语无语言前缀，其他九种语言使用路径前缀，阿拉伯语为从右向左排版。

[开发文档索引](docs/index.md) · [内容写作](docs/blog_content_and_i18n.md) · [RTL 排版](docs/arabic_rtl_localization.md) · [贡献约定](AGENTS.md)

## 本地开发

使用 Node.js 24、Bun 1.5.0 和 Chrome。在仓库根目录运行以下命令。

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

页面和布局位于 `src/components` 与 `src/layouts`，多语言文案位于 `src/i18n`。文章存放在 `content/{blog,gallery,guides}/<slug>/<locale>.md`，每篇都需英文原稿及其余九种语言的完整译文，缺少任何版本都会导致构建失败。固定页面应同时更新路由、导航、元数据和站点地图。

## 构建和预览

```sh
bun run build:pages
bun run preview --ip 127.0.0.1 --port 8907
```

保持预览运行，在另一终端执行以下验收。

```sh
bun tests/preview.ts
node tests/browser.mjs
```

构建命令执行检查、打包与路由校验，默认产物为 `dist` 中的静态文件和 Pages 规则。用 `bun run preview:static --ip 127.0.0.1 --port 8917` 启动正式包，另开终端执行 `bun tests/static.ts`。本地及 Pages 预览禁止索引，登录、控制台与 API 等动态入口返回 503。预览和本地测试无需正式凭据。

## 匿名统计和搜索入口

访客同意分析后，页面才会在当前标签页创建随机访问编号。活动入口优先识别预设渠道，其次按引荐域名分类。站内导航沿用本次入口，新的外部来源开始新访问，空闲 30 分钟后失效。共享主页不推断单条内容，站内链接、公共 RSS 和规范网址不加活动参数。仅 [Pinterest 专用 RSS](docs/blog_content_and_i18n.md) 的条目链接带渠道标记。页面浏览、价格页和创建入口点击通过同源 `/api/v1/analytics/site` 发送，来源和 World 页面仅用预设分类，不传搜索词、完整网址或 Cookie。撤回同意会清除访问编号。先部署支持该接口的 App，再更新站点。接口不可用时不影响浏览。

`bun run verify` 检查十种语言下 World 产品、案例、指南共 70 个入口的站内链接、索引指令、站点地图、规范网址、语言对应和创建链接。浏览器测试在本地拦截统计请求，覆盖同意、撤回、来源分类和隐私字段检查。

## 自动发布

[Astro CI](.github/workflows/ci.yml) 验证 PR 和 main，也可以手动执行。main 推送额外校验兼容期内的公开静态资源。每次构建的 Pages 产物与摘要保留七天。

[Cloudflare Pages](.github/workflows/cd.yml) 只在本站仓库的 CI 成功后发布。它从 main 读取部署工具，复核提交、目标环境、项目与文件摘要，用 Wrangler Direct Upload 上传同一份产物。无需再开启 Pages Git 集成。

- 外部 PR 和手动 CI 只运行检查。同仓库 PR 发布隔离预览。
- main 推送在 `PAGES_PRODUCTION_ENABLED=true` 时发布正式站，关闭时只更新预览。改变开关后需要新的推送。关闭开关不会撤回现有版本。
- `pages-preview` 和 `pages-production` 两个 GitHub 环境都只允许 main 分支。部署令牌仅在发布步骤注入。业务由独立应用入口处理。正式发布要求该入口健康、Pages 两个环境均无运行变量，且正式包不含可执行入口。
- 预览自动核验静态文件、动态隔离和浏览器交互。正式发布后核验站点地图、首页、健康检查和匿名登录跳转。若需回退，先暂停生产发布，在 Pages 中回滚到上一份通过验收的生产部署，复核正式域名。
