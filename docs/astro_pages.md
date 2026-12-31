# Astro 营销站与 Cloudflare Pages

站点使用 Astro 生成静态文件，Pages 入口负责路由、缓存和动态请求分发。开发静态站无需安装其他应用或配置正式凭据。

## 修改页面

| 工作 | 入口 |
| --- | --- |
| 固定页与导航 | [页面表](../src/data/pages.json)、[页面组件](../src/components/)和 [UI 翻译](../src/i18n/) |
| 文章与画廊 | [内容集合](../src/content.config.ts)和[写作规范](blog_content_and_i18n.md) |
| 语言、搜索摘要与分享卡片 | [页面入口](../src/pages/%5B...route%5D.astro)、[布局](../src/layouts/Site.astro)和 [URL 工具](../src/lib/urls.ts) |
| 旧地址与退出索引 | [重定向](../worker/routes.json)、[索引例外](../src/data/noindex.json)和[原有地址基线](../tests/baseline.json) |

新增页面时核对页面表、标题、描述、规范网址、站内入口和分享图片。使用站内绝对路径，不把测试域名写入链接。从旧网址跳转时检查参数和语言前缀。不要通过删除基线记录掩盖失效链接。

产品规则以当前创建页与报价为准。更新 World 时同时检查产品、三个案例、三篇指南和对应语言，保留旧存档导入帮助。更新 Diorama 时核对整图预检、推荐与自选。256 / 512 米标准建模分别为 2 / 3 积分，精细建模为 5 / 8 积分。案例卡片标出对应尺寸下的两种价格，教程截图与确认金额一致。独立定价页和首页套餐区保留套餐积分，不列作品单价。Map、Route、Photo 的说明图要包含实际操作结果，不要使用已下线界面。

[首页首屏](../src/components/home/Hero.astro)用伦敦微缩模型和哥白尼环形山引导读者。图片和地名通向本语言的教程或案例，创建按钮进入对应编辑器，保留地图、路线、照片和对话入口。调整时一起核对十语标题、摘要、分享图、FAQ 结构化数据、关于页和 [llms.txt](../src/data/llms.txt)。

[行星案例](../src/components/WorldPlanets.astro)展示每边 1024 格的地形。3 积分入口打开图示范围，1 积分入口在同中心打开每边 256 格的小范围。使用[共用尺度表](../src/lib/world.ts)，显示公里，链接传米。月球两档分别传 204800 和 51200，火星分别传 512000 和 128000。保留天体、经纬度和本语言地名。回归时核对图示、边长和积分，不能把小档描述成与原图同范围。

[动态路由](../worker/routes.json)将 `/api/v2/worlds` 和子路径交给 App，覆盖地形预览与创建。预览环境返回 503。新增 API 版本时，需同时核对动态前缀、请求体、会话、CSRF、幂等键和禁缓存响应。

## 构建与验收

```sh
bun install --frozen-lockfile --ignore-scripts
bun run build:pages
bun run preview --ip 127.0.0.1 --port 8907
```

另开终端执行 `bun tests/preview.ts` 和 `node tests/browser.mjs`。前者检查预览隔离、重定向和文件摘要，后者用 Chrome 检查菜单、同意控制、图片、移动端与 RTL。预览响应带 noindex，动态入口返回 503。不要在预览里尝试真实登录。

[打包器](../tools/package.ts)产出 `dist/`、`worker/generated.json` 与 `checksums.json`。静态 HTML 和动态请求禁止共享缓存。发布时保留[兼容资产清单](../tools/compat.ts)中的旧地址，移除前检查兼容期和实际访问。

## 作品文件传输

[文件处理](../worker/files.ts)沿用动态页面的同源路径。每次请求先由 App 校验权限并选择文件，Worker 只对已授权的单个对象发起短时 GET。预览环境不接入私有存储。禁止记录内部响应头、签名地址和分享令牌，禁止把浏览器凭据带到对象存储。

下载和预览支持单段 Range。使用上次的 ETag 作为 If-Range，文件变化时重新取完整内容。响应禁止共享缓存。[交付测试](../tests/files.ts)检查分段重组、越界、撤销、文件替换和凭据隔离。与 App 配套变更时先部署兼容的 App，回退可先恢复旧 Pages。

## 发布与回退

[CI](../.github/workflows/ci.yml)构建和验证上传包，[CD](../.github/workflows/cd.yml)核对来源、分支、目标项目与当前提交，通过 Wrangler 发布同一份产物。内部 PR 使用预览，外部 PR 不接触部署凭据。生产开关和回退流程见 [README](../README.md)。

发布后按[线上测试](../tests/production.ts)核对站点地图、首页索引、健康检查及匿名创建入口的登录回跳。发现问题时记录出错的 URL、语言、视口和发布版本。回退到上个已验收的 Pages 版本后，再查旧资产和创建入口。

## 营销内容的爬虫规则

[robots.txt](../public/robots.txt) 对 [Anthropic 的三种抓取标识](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) ClaudeBot、Claude-SearchBot、Claude-User 以及旧标识 Claude-Web、anthropic-ai 声明全站禁抓。[Pages 入口](../worker/index.ts) 按不区分大小写的 User-Agent 标识拒绝营销站 GET 和 HEAD 请求，在静态重定向、资源读取及首访归因之前返回不可缓存的 403。允许读取根目录 robots.txt。动态业务路由仍交由 App 处理。

规则依赖请求方自报身份。独立域名、伪装为普通浏览器的请求、已经抓取的副本及用户操作的浏览器不在此规则覆盖范围。更新时同时检查生产模式模拟及本地预览，保留普通访客、其他爬虫与站点地图的原行为。

**相关页面**: [索引](index.md) · [贡献约定](../AGENTS.md) · [内容与多语言](blog_content_and_i18n.md)
