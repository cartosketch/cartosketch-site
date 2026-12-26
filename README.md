# Cartosketch

[Cartosketch](https://cartosketch.com) 的多语言营销站，使用 Astro 和 Cloudflare Pages。默认英语无语言前缀，其他九种语言使用路径前缀，阿拉伯语为从右向左排版。

## 本地开发

使用 Node.js 24、Bun 1.5.0 和 Chrome。在仓库根目录运行以下命令。

```sh
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

页面和布局位于 `src/components` 与 `src/layouts`，多语言文案位于 `src/i18n`。文章存放在 `content/{blog,gallery,guides}/<slug>/<locale>.md`，每篇都需英文原稿。固定页面应同时更新路由、导航、元数据和站点地图。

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

构建命令执行检查、打包与路由校验。输出目录为 `dist`。在 Cloudflare Pages 的 Git 集成中可设置 `NODE_VERSION=24`、`BUN_VERSION=1.5.0`、`SKIP_DEPENDENCY_INSTALL=1`，以 `bun install --frozen-lockfile --ignore-scripts && bun run build:pages` 构建。

预览仅支持本机和 Pages 预览域，禁止索引。登录、控制台与 API 等动态入口返回 503。此仓库不包含正式回源配置，不应直接绑定正式域名。GitHub Actions 只执行测试，仓库公开时以及公开后的 main 推送和 PR 自动运行，也可手动触发。测试不需要部署凭据。
