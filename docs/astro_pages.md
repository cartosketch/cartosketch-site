# Astro 营销站与 Cloudflare Pages

站点使用 Astro 生成静态文件，正式包使用 Pages 原生重定向与响应头。业务入口由 App 独立维护，沿用原域名和链接。开发静态站无需安装其他应用或配置正式凭据。

## 修改页面

| 工作 | 入口 |
| --- | --- |
| 固定页与导航 | [页面表](../src/data/pages.json)、[页面组件](../src/components/)和 [UI 翻译](../src/i18n/) |
| 文章与画廊 | [内容集合](../src/content.config.ts)和[写作规范](blog_content_and_i18n.md) |
| 语言、搜索摘要与分享卡片 | [页面入口](../src/pages/%5B...route%5D.astro)、[布局](../src/layouts/Site.astro)和 [URL 工具](../src/lib/urls.ts) |
| 旧地址与退出索引 | [重定向](../pages/routes.json)、[索引例外](../src/data/noindex.json)和[原有地址基线](../tests/baseline.json) |

新增页面时核对页面表、标题、描述、规范网址、站内入口和分享图片。使用站内绝对路径，不把测试域名写入链接。从旧网址跳转时检查参数和语言前缀。不要通过删除基线记录掩盖失效链接。

产品规则以当前创建页与报价为准。更新 World 时同时检查产品、三个案例、三篇指南和对应语言，保留旧存档导入帮助。更新 Diorama 时核对整图预检、推荐与自选。256 / 512 米标准建模分别为 2 / 3 积分，精细建模为 5 / 8 积分。案例卡片标出对应尺寸下的两种价格，教程截图与确认金额一致。独立定价页和首页套餐区保留套餐积分，不列作品单价。Map、Route、Photo 的说明图要包含实际操作结果，不要使用已下线界面。

[首页首屏](../src/components/home/Hero.astro)用伦敦微缩模型和哥白尼环形山引导读者。图片和地名通向本语言的教程或案例，创建按钮进入对应编辑器，保留地图、路线、照片和对话入口。调整时一起核对十语标题、摘要、分享图、FAQ 结构化数据、关于页和 [llms.txt](../src/data/llms.txt)。

英、葡、西三语的 [World 案例](../src/components/WorldWalk.astro)为作品预览添加三个可定位的讲解点。[案例文案](../src/i18n/WorldStories.json)同时提供扩建说明、首页问答和指南入口。换图时核对三处坐标及图注，保持图片中心可放大。面包屑与结构化数据共用路径。修改首页、World 产品或案例正文后，按实际变更更新[站点地图](../src/pages/sitemap.xml.ts)中的内容日期。指南日期由文章维护。

[行星案例](../src/components/WorldPlanets.astro)展示每边 1024 格的地形。3 积分入口打开图示范围，1 积分入口在同中心打开每边 256 格的小范围。使用[共用尺度表](../src/lib/world.ts)，显示公里，链接传米。月球两档分别传 204800 和 51200，火星分别传 512000 和 128000。保留天体、经纬度和本语言地名。回归时核对图示、边长和积分，不能把小档描述成与原图同范围。

[路由表](../pages/routes.json)保留业务路径，避免新增静态页面占用。新增 API 版本不需要修改营销站。

[World 下载格式](../src/components/WorldFormats.astro)在首页、介绍页、案例与指南共用。Java 原件默认下载，Luanti / Mineclonia 正式支持创造与生存模式，只有 Bedrock 显示本地化的「实验性」标签。符合条件的成品可按需转换，不额外扣积分。产品标题、案例、教程及跨文章链接按当前格式描述。仅在说明具体版本、原件或 Java 安装步骤时限定 Java。保留导入指南的 `#bedrock-luanti` 锚点和旧文件导入步骤。

## 构建与验收

```sh
bun install --frozen-lockfile --ignore-scripts
bun run build:pages
bun run preview --ip 127.0.0.1 --port 8907
```

另开终端执行 `bun tests/preview.ts` 和 `node tests/browser.mjs`。前者检查预览隔离、重定向和文件摘要，后者用 Chrome 检查菜单、同意控制、图片、移动端与 RTL。预览响应带 noindex，动态入口返回 503。不要在预览里尝试真实登录。

[打包器](../tools/package.ts)生成 `dist/`、`pages/generated.json` 和 `checksums.json`。正式包只含静态文件、`_headers` 与 `_redirects`。用 `bun run preview:static --ip 127.0.0.1 --port 8917` 启动原生 Pages，另开终端运行 `bun tests/static.ts` 检查文件摘要、响应头、旧链接和查询参数。发布时保留[兼容资产清单](../tools/compat.ts)中的旧地址，移除前检查兼容期和实际访问。

仅在 `PAGES_ENVIRONMENT=pages-preview` 时打包[预览隔离入口](../pages/preview.ts)。本地 `bun run preview` 在独立的 `.preview/` 副本中使用相同逻辑。预览不连接业务服务，不需要运行变量或私有存储。

## 发布与回退

[CI](../.github/workflows/ci.yml)构建和验证上传包，[CD](../.github/workflows/cd.yml)核对来源、分支、目标项目与当前提交，通过 Wrangler 发布同一份产物。内部 PR 使用预览，外部 PR 不接触部署凭据。生产开关和回退流程见 [README](../README.md)。

正式发布前须确认同域应用入口已接管、Pages 的预览和正式环境均无运行变量、正式包无可执行入口。静态版本回退时保留独立应用入口。

发布后按[线上测试](../tests/production.ts)核对站点地图、首页索引、健康检查及匿名创建入口的登录回跳。发现问题时记录出错的 URL、语言、视口和发布版本。回退到上个已验收的 Pages 版本后，再查旧资产和创建入口。

## 营销内容的爬虫规则

[robots.txt](../public/robots.txt) 对 [Anthropic 的三种抓取标识](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) ClaudeBot、Claude-SearchBot、Claude-User 以及旧标识 Claude-Web、anthropic-ai 声明全站禁抓。正式域名由独立应用入口执行拦截，[预览入口](../pages/preview.ts)同步检查。命中时返回不可缓存的 403。允许读取根目录 robots.txt。

规则依赖请求方自报身份。独立域名、伪装为普通浏览器的请求、已经抓取的副本及用户操作的浏览器不在此规则覆盖范围。更新时同时检查正式域名和本地预览，保留普通访客、其他爬虫与站点地图的原行为。

## 访问统计

[匿名上报](../src/lib/marketing.ts)仅在访客同意后调用。[入口分类](../src/lib/attribution.ts)使用标签页短期存储，只保留受控来源、语言、页面类型、活动和位置编号。频道或个人主页不带内容编号，专属视频、限时动态和独立 Pin 可以带受控编号。Pinterest 专用 RSS 的 Pin 还可以使用 rss_blog 和 rss_gallery，其他来源或位置不接受这两个内容标记。站内导航不覆盖外部入口，匿名统计不读取账号。撤回时清理访问记录。先发布支持新字段的 App，再发布 Site。浏览器测试在本地拦截上报，检查站内延续、新来源切换、未知参数过滤和撤回。

**相关页面**: [索引](index.md) · [贡献约定](../AGENTS.md) · [内容与多语言](blog_content_and_i18n.md)
