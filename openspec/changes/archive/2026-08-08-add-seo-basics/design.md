# Design: add-seo-basics

## Context

动机与范围见 proposal.md。当前 `index.html` 仅有通用 title「个人品牌站」与防闪烁主题脚本；`public/` 仅含 favicon.svg；页面结构上 NavBar 已用 `<header>` + `<nav aria-label="主导航">`，Hero 含全页唯一 `<h1>`，各区块标题为 `<h2>`，但 `App.tsx` 缺 `<main>` landmark。

关键约束：

- 部署于 GitHub Pages 项目页，base path `/my-website/`；生产地址为 `https://guoning.github.io/my-website/`（需求方已确认）
- Vite 构建时 `public/` 文件原样复制到产物根路径，随 base 部署后即为 `/my-website/<file>`；`index.html` 中以 `/` 开头的资源引用由 Vite 自动重写 base
- 并行变更 `add-about-section`（已提案、未实施）将向 `App.tsx` 插入 About Section

## Goals / Non-Goals

**Goals:**

- 交付即静态生效：所有 SEO/社交标签在 HTML 文档中直出，零 JS 依赖、零运行时开销
- 交付 robots.txt 与社交预览图两个静态资源，路径自动兼容 base path
- 语义化审查产出明确结论表，代码改动收敛为最小集合（仅补 `<main>`）

**Non-Goals:**

- 不做「head 内容与 site.config.ts 的自动同步机制」（见决策 1 权衡）
- 不处理 GitHub Pages 主机根 robots.txt 的归属问题（项目页仓库无法控制，见决策 4 风险）

## Decisions

### 决策 1：head 标签静态写入 index.html，不做构建期注入

title / description / canonical / OG 直接以静态标签写入 `index.html`，文案取材自 `site.config.ts` 的人设信息（姓名 / 职业 / tagline），并在标签附近以 HTML 注释标注取值来源与同步约定。

- **备选方案**：在 `vite.config.ts` 实现 `transformIndexHtml` 插件，import `site.config.ts` 动态注入，保证单一数据源。
- **否决理由**：title / description 为极低频变更的常量，为此引入构建管线耦合与配置复杂度属过度设计；静态写入 + 注释约定足以覆盖维护场景，且对不执行 JS 的爬虫最稳妥（无任何注入时序问题）。

### 决策 2：head 具体内容

| 标签 | 值 | 说明 |
| --- | --- | --- |
| `<title>` | `郭宁 · 前端开发工程师｜个人品牌站` | 所有人 + 定位 + 站点名 |
| `meta description` | `郭宁的个人品牌站，前端开发工程师。用简洁的代码，构建有温度的数字体验——React / TypeScript 技术栈、项目展示与技术实践。` | ≤160 字符，完整可读 |
| `link canonical` | `https://guoning.github.io/my-website/` | 绝对 URL，开发与构建环境一致 |
| `og:type` | `website` | |
| `og:title` / `og:description` | 与 title / description 语义一致 | |
| `og:url` | `https://guoning.github.io/my-website/` | |
| `og:image` | `https://guoning.github.io/my-website/social-preview.svg` | 绝对 URL（见决策 3） |
| `og:site_name` | `郭宁的个人品牌站` | |
| `og:locale` | `zh_CN` | |

不添加 `twitter:*` 专用标签：X 等平台在无 twitter 标签时回退读取 OG 标签，避免重复维护。

### 决策 3：社交预览图——`public/social-preview.svg` 占位

- 新建 1200×630（OG 标准比例）SVG，沿用站点紫/青科技感渐变品牌风格，含姓名、职业与站点名文字。
- 放 `public/` 目录：不经 Vite 处理、原样复制到产物根路径，部署后即为 `https://guoning.github.io/my-website/social-preview.svg`。
- **已知限制**：部分社交平台（微信、Facebook 等）的抓取器不解析 SVG 格式的 og:image。替换路径：提供同名 PNG（1200×630），仅需修改 og:image 的扩展名。与全站占位资源策略一致（真实素材到位前以占位交付）。

### 决策 4：robots.txt 内容与定位

`public/robots.txt`，内容为全站通用允许策略：

```
User-agent: *
Allow: /
```

- 通用允许规则自然覆盖 Googlebot，不维护爬虫白名单。
- 不添加 `Sitemap:` 指令（sitemap 为 out-of-scope，且规范边界要求不得引用不存在的资源）。
- **诚实披露的子路径限制**：Google 仅读取**主机根**的 robots.txt（`https://guoning.github.io/robots.txt`），该文件归属 GitHub 用户页仓库、本项目无法控制；因此项目页子路径下的 robots.txt 当前不会被 Google 采信。本文件的价值：① 绑定自定义域名后自动完全生效；② 向读取子路径的其他抓取器/工具表达索引意愿；③ 零维护成本。若未来需要验证 Google 实际索引，走 Search Console（out-of-scope）。

### 决策 5：语义化 HTML 审查结论与最小修复

逐项审查现状：

| 检查项 | 现状 | 结论 |
| --- | --- | --- |
| `<html lang>` | `zh-CN` | 达标 |
| 单一 `<h1>` | HeroSection 渲染姓名 | 达标 |
| 区块标题层级 | 项目 / 联系我均为 `<h2>` | 达标（并行的「关于我」沿用同一约定） |
| banner landmark | NavBar 外层 `<header>` | 达标 |
| navigation landmark | `<nav aria-label="主导航">` | 达标 |
| 装饰元素隐藏 | Hero 渐变/scrim、图标 SVG 均 `aria-hidden` | 达标 |
| 控件可访问名 | ThemeToggle 有动态 `aria-label` | 达标 |
| 卡片语义 | ProjectCard 用 `<article>` | 达标 |
| **main landmark** | **缺失** | **唯一修复项** |

修复：`App.tsx` 中以 `<main>` 包裹各内容区块（Hero / 项目 /（关于我）/ 联系我）。

- NavBar（banner）与 `<main>` 平级，符合 landmark 结构惯例。
- ThemeToggle 为 `absolute` 定位的浮动控件，不属于内容流，保留在 `<main>` 之外；其定位参照外层 `.relative` 容器，包裹 `<main>` 不影响其位置。
- `<main>` 不改变滚动与锚点行为：各 section 的 `scroll-mt-20` 与 `scroll-behavior` 契约不变。

## Risks / Trade-offs

| 风险 / 权衡 | 应对 |
| --- | --- |
| GitHub Pages 子路径 robots.txt 不被 Google 采信（决策 4） | 提案与 spec 均按「提供允许索引的 robots.txt 资源」定义行为，不夸大效果；自定义域名绑定后自动生效 |
| og:image 为 SVG，部分平台不渲染 | 占位交付 + 一步 PNG 替换路径；title/description 仍保证分享文案正确 |
| head 文案与 site.config.ts 双处维护 | 变更频率极低；index.html 内注释标注取值来源与同步约定 |
| 与 add-about-section 并行改动 App.tsx | 后实施的变更基于最新结构落位：包 `<main>` 时检查 AboutSection 是否已在页内，一并对齐 |
| 硬编码生产域名，未来换域名需改多处 | 全部集中在 index.html 的 5 个标签内（canonical / og:url / og:image），注释已标注 |

## Migration Plan

纯静态增量变更：合并后随下一次 GitHub Pages 部署自动生效，无数据迁移、无环境配置。回滚 = revert 对应提交。
