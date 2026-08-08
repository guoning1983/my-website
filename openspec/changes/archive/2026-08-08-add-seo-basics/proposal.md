## Why

站点内容已成型（Hero、项目展示区，「关于我」提案进行中），但对搜索引擎与社交平台几乎不可见：index.html 仅有通用 title，缺 meta description、canonical 与 Open Graph 标签，也没有 robots.txt——搜索引擎缺乏索引依据，链接分享到社交平台时无法呈现结构化卡片。SEO 基础与社交身份支持是站点被外部发现的最低成本入口，属于纯静态、零运行时开销的改进。

## What Changes

- 设置 HTML head 标签：描述性 title、meta description、指向生产地址（`https://guoning.github.io/my-website/`，需求方已确认）的 canonical 链接
- 添加 Open Graph 社交标签（og:type / og:title / og:description / og:url / og:image / og:site_name / og:locale），并新增社交分享预览占位图（`public/` 目录，随构建复制、路径跟随 base）
- 语义化 HTML 审查：对现有页面结构逐项审查并落地最小修复——补齐缺失的 `<main>` landmark；确认既有 `<header>/<nav>`、单一 `<h1>`、`h2` 层级、`lang` 与 aria 属性均达标并记录结论
- 添加 robots.txt：位于站点根路径，允许 Google 及其他爬虫索引全站
- 所有 head 标签 MUST 为静态 HTML（直接写入 index.html），不依赖运行时 JS 注入——不执行 JS 的爬虫同样可读

## Capabilities

### New Capabilities

- `seo-social-basics`: 覆盖 head meta（title / description / canonical）、Open Graph 社交标签与分享预览图、robots.txt 抓取策略、语义化 HTML 结构（landmark 与标题层级）的可观察行为

### Modified Capabilities

（无——语义修复仅在页面结构上追加 `<main>` landmark，不改变 hero-section、projects-showcase、top-navbar、theme-switching 的任何既有需求与锚点契约）

## Out-of-scope（严禁开发）

- sitemap.xml（当前为单页站点，无多 URL 需要提交）
- JSON-LD 结构化数据（需求方已确认本次仅做 OG 标签）
- 多语言 SEO（hreflang）、多路由动态 meta（单页站点无此场景）
- 统计与验证代码（Google Analytics、Search Console site verification 等）
- 自定义域名配置（canonical / og:url 按现有 GitHub Pages 地址硬编码）

## Impact

- **受影响的代码**：
  - `index.html`：改写 title，新增 description / canonical / OG 标签（静态值，文案取材自 `site.config.ts` 的人设信息，文件内注释标注同步约定）
  - 新增 `public/robots.txt` 与 `public/social-preview.svg`（Vite 原样复制到产物根路径，自动兼容 base path `/my-website/`）
  - `src/App.tsx`：语义修复——以 `<main>` 包裹各内容区块
- **对现有功能的影响评估**：
  - 组件行为、锚点（`#home` / `#projects` / `#contact`）、滚动偏移、主题切换、导航契约全部不变
  - title 由「个人品牌站」变为描述性标题——浏览器标签页文案变化属预期改进
  - 并行变更提示：`add-about-section`（已提案、未实施）同样改动 `App.tsx`，两变更先后实施时后者需基于最新页面结构落位 `<main>` 包裹
  - 性能：新增标签为静态 head 内容，不引入请求与 JS，不影响首屏 < 2 秒预算；分享预览图仅被社交平台爬虫抓取，不参与页面渲染
- **依赖**：无新增第三方依赖
