## Context

站点当前仅有全屏 `HeroSection` 与浮动的 `ThemeToggle`（`absolute right-4 top-4`，注释已标注"后续引入导航栏时迁移"，本次按用户决定保留原位仅调整偏移）。主题体系由 `index.css` 中的 CSS 变量驱动（`--color-bg`、`--color-text-strong`、`--color-accent` 等），暗色采用 class 策略（`html.dark`）。动机动机与范围见 proposal.md，行为契约见 specs/top-navbar/spec.md。

## Goals / Non-Goals

**Goals:**
- 用最小依赖（纯 CSS + TSX）实现固定导航栏、平滑滚动与毛玻璃效果
- 平滑滚动对"点击链接""带 hash 直达""浏览器前进后退"三种入口一致生效
- 与现有主题变量、dark class 策略无缝衔接

**Non-Goals:**
- 不引入路由、状态管理或第三方滚动/导航库
- 不实现 scroll-spy 高亮当前 section（spec 未要求）
- 不做移动端折叠菜单（三个短链接在 375px 宽度下可完整排布）

## Decisions

### 1. 平滑滚动：原生锚点 + CSS `scroll-behavior`，而非 JS `scrollIntoView`

- **做法**：链接使用真实 `href="#home|#projects|#contact"`；在 `index.css` 中对 `html` 设置 `scroll-behavior: smooth`，并用 `@media (prefers-reduced-motion: no-preference)` 包裹，reduced-motion 环境自动降级为瞬时跳转
- **备选**：JS 监听点击 + `scrollIntoView({ behavior: 'smooth' })`——需要额外事件处理、且需手动兼容 reduced-motion 与 hash 直达场景
- **理由**：原生方案对点击、hash 直达、前进后退三种入口天然一致，零 JS 代码，URL 会同步 hash 也正好满足"带 hash 访问定位正确"的边界场景

### 2. 遮挡规避：目标 section 使用 `scroll-margin-top`

- **做法**：导航栏高度固定为 `h-16`（64px），三个目标 section 统一加 `scroll-mt-20`（80px，预留 16px 呼吸空间）
- **备选**：JS 计算偏移——引入测量逻辑，无必要
- **取舍**：`h-16` 与 `scroll-mt-20` 存在隐式耦合，在代码注释中显式标注，后续改导航栏高度须同步修改

### 3. 毛玻璃：`backdrop-blur` + 主题半透明背景，常驻启用

- **做法**：导航栏使用 `bg-white/60 dark:bg-slate-950/50 backdrop-blur-md`，外加 `border-b` 细线增强层次；亮/暗各一套半透明配色，随 `dark` class 切换
- **备选**：按滚动位置切换透明/毛玻璃两态——用户已确认选择常驻毛玻璃方案，无需 scroll 监听

### 4. 组件结构：`NavBar.tsx` 独立组件，导航项为组件内常量

- **做法**：`<header>` 包裹 `<nav aria-label="主导航">`；品牌标识为 `<a href="#home">` 展示 `siteConfig.name`；导航项以 `[{ label, href }]` 常量数组渲染三个链接
- **备选**：把导航项放入 `site.config.ts`——导航结构属于组件自身契约，站点配置聚焦身份信息，避免配置膨胀
- **z-index**：导航栏 `z-30`（高于 Hero 内容层 `z-10` 与 ThemeToggle `z-20`）

### 5. 占位 section 与 ThemeToggle 偏移

- **做法**：`App.tsx` 中为 Hero 增加 `id="home"`，新增两个最小占位 `<section id="projects">`、`<section id="contact">`（含 `h2` 标题与 `scroll-mt-20`，`min-h-[60vh]` 保证滚动可感知；不写实际内容，遵守 h1 唯一性——占位仅用 `h2`）
- **ThemeToggle**：`top-4` 调整为 `top-20`，保持在 Hero 右上角区域且不与 `h-16` 导航栏重叠，其余样式与行为不变

## Risks / Trade-offs

- [毛玻璃常驻，Hero 顶部区域被半透明条覆盖] → Hero 内容垂直居中，与导航栏无视觉冲突；半透明度高，科技感渐变仍可透出
- [导航栏高度与 `scroll-mt`、ThemeToggle `top` 两处隐式耦合] → 代码注释标注联动关系；后续如需抽为共享变量再做
- [原生 `scroll-behavior` 在极旧浏览器不生效] → 降级为瞬时跳转，功能不受损
- [占位 section 内容后续由独立变更实现] → 占位结构保持最小（仅 id + h2），避免返工

## Migration Plan

纯前端新增，无数据/部署迁移。发布走既有 GitHub Pages 流程；回滚即 revert 本次变更的提交。
