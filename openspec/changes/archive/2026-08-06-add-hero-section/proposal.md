# Proposal: add-hero-section

## Why

个人品牌站目前仍是 Vite + React 初始模板（默认欢迎页），无法展示任何个人信息。Hero Section 是访问者进入站点的第一屏，承担"我是谁、我做什么"的核心表达，也是后续所有版块（项目、关于等）的入口基础。同时，亮/暗模式切换是全站级能力，需要随首屏一并建立，避免后续返工。

## What Changes

- 新增全屏高度的 Hero Section：居中显示名字、职业、一句话介绍（文案集中存放于 `site.config.ts`，名字已按需求方要求替换为真实内容）
- 新增科技感背景：CSS 渐变底层 + Canvas 粒子叠加；粒子场可缓慢运动，但**不包含任何入场/滚动/hover 等额外交互动效**
- 新增全站亮/暗模式切换能力：Tailwind v4 class 策略、`localStorage` 持久化、默认跟随系统偏好、`index.html` 内联防闪烁脚本；切换按钮以浮动形式置于 Hero 右上角（因本次不做导航栏）
- 无障碍与性能兜底：`prefers-reduced-motion` 命中时停用粒子动画仅保留静态渐变；Canvas 为纯装饰（`aria-hidden`、`pointer-events: none`）
- 移除初始模板残留内容（默认欢迎页及相关模板资源）

## Capabilities

### New Capabilities

- `hero-section`: 全屏 Hero 的布局与内容展示（名字/职业/一句话）、CSS 渐变 + Canvas 粒子背景、响应式与无障碍行为
- `theme-switching`: 亮/暗主题的定义、切换、持久化、系统偏好回退与防闪烁

### Modified Capabilities

无（`openspec/specs/` 目前为空，本次均为新增能力）

## Out-of-Scope（严禁实现）

- **不做动画效果**：不含入场动画、滚动触发动画、hover 微交互等一切额外交互动效。注意：Canvas 粒子场自身的缓慢运动属于背景渲染行为，不属于本条限制（已与需求方确认）
- **不做导航栏**：主题切换按钮临时以 Hero 右上角浮动按钮形式存在，后续引入导航栏时再迁移
- **不做后端 API**：纯前端静态站点，无任何服务端交互
- **不做 CTA 按钮**：Hero 为纯展示，不含跳转按钮（需求方已确认本次不包含）

## Impact

对现有功能的影响评估：

- **`src/App.tsx`**：模板欢迎页被 Hero Section 完全替换，无保留内容
- **`src/App.css` / `src/index.css`**：模板样式需清理，`index.css` 改为 Tailwind 入口并声明 dark custom variant 与主题 CSS 变量
- **`index.html`**：新增内联主题初始化脚本（防闪烁），`<title>` 同步为站点名
- **模板资源**：`src/assets/react.svg`、`src/assets/vite.svg`、`src/assets/hero.png`、`public/icons.svg` 在模板页移除后不再被引用，予以删除
- **依赖**：不引入任何新的 npm 依赖（粒子为手写 Canvas 实现，守住首屏 < 2s 的性能预算）
- **部署**：GitHub Pages base path（`/my-website/`）不受影响，Canvas 无外部资源引用
- **配置**：新增 `site.config.ts` 集中管理站点元数据（文案），为后续版块复用
