## Context

站点当前结构：`NavBar`（fixed，h-16，链接指向 `#home` / `#projects` / `#contact`）→ `HeroSection`（`min-h-svh`）→ `#projects` 与 `#contact` 占位 section（均带 `scroll-mt-20` 预留导航栏高度）。主题由 `:root` / `.dark` 下的 CSS 变量驱动。`index.css` 已全局启用 `scroll-behavior: smooth`，且仅在 `prefers-reduced-motion: no-preference` 下生效（减少动态效果时自动退化为瞬时跳转）。

约束与动机见 proposal.md，行为契约见 specs/。

## Goals / Non-Goals

**Goals:**

- 用可复用的组件与集中式数据实现项目展示区，替换占位区块，保留既有锚点约定
- Hero CTA 以最少代码实现锚点跳转，并自动继承已有的 reduced-motion 降级
- 项目截图以本地资源提供可用的初始内容（占位图），后续可直接替换为真实截图

**Non-Goals:**

- 不实现项目详情页、搜索/筛选（proposal 已声明 out-of-scope）
- 不引入任何新依赖、不引入动画库（CSS transition 足够）
- 不改动 NavBar 与主题切换的既有行为

## Decisions

### 决策 1：CTA 用原生 `<button>` + `scrollIntoView()`，不用 `<a href="#projects">`

- 行为契约要求按钮可通过 Enter **与 Space** 激活。原生 `<a>` 仅响应 Enter，Space 会触发页面滚动；`<button>` 两者皆原生支持，无需额外 keydown 处理。
- 平滑滚动零额外代码：`scrollIntoView()` 默认 `behavior: 'auto'`，遵循 CSS `scroll-behavior`——现有 `index.css` 已按 `prefers-reduced-motion` 条件启用 smooth，降级自动生效。
- `scroll-mt-20`（scroll-margin-top）对 `scrollIntoView` 定位同样生效，标题不会被导航栏遮挡。
- 备选：`<a>` 锚点链接（Space 键语义不符）；framer-motion 等动画库（过重，违反零依赖约束）。均不采用。

### 决策 2：项目数据放入 `site.config.ts`，类型字段全部必填

- 延续站点既有约定（名字、职业、tagline 均在此配置），不新增文件。
- 定义 `Project` 类型：`{ name: string; description: string; screenshot: string; githubUrl: string }`，全部必填。配置缺失字段时 TypeScript 编译即报错，从源头守住「卡片四要素齐全」的边界场景。
- `projects` 为 `readonly` 数组，初始提供 4 条数据。

### 决策 3：截图资源用 `?url` 显式导入 + `assetsInlineLimit: 0`（`src/assets/projects/*.svg`），不用 `public/`

- 站点部署于 GitHub Pages（base path `/my-website/`）。Vite 管理的资源自动拼接 base 与 hash 文件名；`public/` 下手写路径则容易漏掉 base 前缀。
- **实现修正**：小体积 SVG 的普通 ESM import 与 `new URL(...)` 均会被 Vite 内联为 data URL，导致 `<img loading="lazy">` 的延迟加载失效。最终采用 `import x from './xxx.svg?url'` 显式导入，并在 `vite.config.ts` 设置 `build.assetsInlineLimit: 0` 强制输出独立文件。已验证 `--base=/my-website/` 构建产物中截图 URL 完整包含 base path。
- `tsconfig.app.json` 已配置 `types: ["vite/client"]`，`*.svg?url` 模块声明开箱即用，无需新增 `vite-env.d.ts`。
- 初始内容为 4 张程序化生成的科技感渐变 SVG 占位图（与站点紫/青配色一致，含项目名文字）。未来替换真实截图时，仅需替换资源文件，数据与组件不变。
- 备选：远程图床（引入外部依赖与加载不确定性）。不采用。

### 决策 4：组件拆分——`ProjectsSection` + `ProjectCard`

- `ProjectsSection.tsx`：section 容器，保留 `id="projects"` 与 `scroll-mt-20`（NavBar 锚点依赖），内含 `h2` 标题与响应式网格 `grid grid-cols-1 sm:grid-cols-2 gap-6`，容器宽度沿用 `max-w-5xl mx-auto` 与 NavBar 对齐。
- `ProjectCard.tsx`：单卡片渲染，内含截图（`loading="lazy"` + `decoding="async"`）、名称（`h3`，保持页面仅一个 `h1`）、简介、GitHub 链接（`target="_blank"` + `rel="noopener noreferrer"`）。卡片为 `article` 元素。
- 均使用 Tailwind 类与既有主题 CSS 变量，无内联 style，支持 `dark:` 变体。

### 决策 5：悬浮微特效纯 CSS 实现

- 卡片：`transition` 时长取 300ms 上限内的 `duration-300`；悬浮时 `hover:-translate-y-1` 上浮 + 阴影/边框高亮加深（亮暗主题各一套类）。
- reduced-motion 降级：`motion-reduce:transition-none motion-reduce:hover:translate-y-0`，悬浮时不产生位移。
- 键盘焦点：GitHub 链接沿用站点既有 `focus-visible:outline` 样式约定（与 NavBar / ThemeToggle 一致）。

### 决策 6：截图加载失败的降级由卡片内部状态处理

- `ProjectCard` 用 `useState` 记录 `<img onError>`；失败时不渲染 img，改渲染带渐变背景与 `aria-hidden` 的占位 `div`，卡片其余内容不变。
- 不为图片提供手动 retry——超出本次范围，且本地资源失败概率极低。

## Risks / Trade-offs

- [占位截图非真实项目] → 数据集中在 `site.config.ts`、资源集中在 `src/assets/projects/`，替换真实截图只需换文件，改动面最小化。
- [`scrollIntoView` 依赖目标元素存在] → `#projects` 为本变更同批渲染的静态内容，不存在时序问题；实现中对 `getElementById` 结果为空做静默守卫即可。
- [悬浮位移可能引起相邻卡片视觉抖动] → 仅 translateY 不改变布局占位（transform 不影响文档流），网格间距固定，无回流。
- [GitHub Pages base path 资源路径] → 决策 3 的 ESM 导入天然跟随 Vite base 配置，构建产物验证时检查一次即可。

## Migration Plan

纯前端增量变更，无数据迁移。随下次构建部署 GitHub Pages 即生效；回滚即回退本次提交。
