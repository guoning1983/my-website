# Tasks: add-hero-section

> 执行规则：按 Phase 顺序实施，**每个 Phase 结束后停下，总结本阶段变更并等待确认**，确认后再进入下一 Phase。所有组件使用 TypeScript 函数式组件 + Tailwind CSS（禁止内联 style），支持 `dark:` 暗色模式，组件文件名 PascalCase。

## 1. Phase 1：清理与主题基础设施

- [x] 1.1 删除模板残留文件：`src/App.css`、`src/assets/react.svg`、`src/assets/vite.svg`、`src/assets/hero.png`、`public/icons.svg`
- [x] 1.2 重写 `src/index.css`：`@import "tailwindcss"` + `@custom-variant dark (&:where(.dark, .dark *));` + `:root`/`.dark` 两套主题 CSS 变量（背景、文字、accent 等）
- [x] 1.3 `index.html`：更新 `<title>` 为站点名；在 `<head>` 加入防闪烁内联脚本（读 `localStorage.theme` → 无则 `prefers-color-scheme` → 设置 `<html>` 的 `.dark` class，全程 try/catch）
- [x] 1.4 新建 `src/site.config.ts`：集中存放占位文案（名字、职业、一句话介绍）与站点名
- [x] 1.5 新建 `src/lib/theme.ts`（主题 store：读写 `<html>` 的 `.dark` class 与 `localStorage`、订阅通知）与 `src/hooks/useTheme.ts`（`useSyncExternalStore` 封装）

⏸ Phase 1 检查点：`npm run build` 通过，总结变更，等待确认后继续。

## 2. Phase 2：Hero 静态层

- [x] 2.1 新建 `src/components/HeroSection.tsx`：`<section class="relative min-h-svh">`，内含渐变底层（两套主题 CSS 变量）、scrim 遮罩层、内容层（flex 居中：`h1` 名字 / `p` 职业 / `p` 一句话，文案取自 `site.config.ts`）
- [x] 2.2 重写 `src/App.tsx`：仅渲染 `HeroSection`，移除全部模板内容
- [x] 2.3 浏览器验证：亮/暗两套主题下渐变与文字对比度、375px 窄屏居中换行、横屏超矮视口内容可撑开滚动

⏸ Phase 2 检查点：静态 Hero 视觉确认，等待确认后继续。

## 3. Phase 3：粒子背景

- [x] 3.1 新建 `src/components/ParticleBackground.tsx`：Canvas 点线网络粒子系统（rAF 循环、粒子数按画布面积计算并设上限、`devicePixelRatio` 缩放且上限 cap 2、缓慢运动 + 近距连线）；画布 `aria-hidden` + `pointer-events: none`
- [x] 3.2 运行闸门与生命周期：`visibilitychange` 与 `IntersectionObserver`（Hero 离屏）双闸门暂停/恢复；`resize` 防抖重建；effect cleanup 中 cancel rAF、disconnect observer、移除全部 listener（StrictMode 下无双挂载残留）
- [x] 3.3 兜底与联动：`prefers-reduced-motion` 命中（含运行时变化）不渲染 Canvas；主题切换时仅替换粒子调色板（由 `useTheme` 传入），不重启粒子系统
- [x] 3.4 浏览器验证：粒子缓慢运动、鼠标穿过无交互反应、切后台/滚出视口动画停止、缩放窗口无拉伸、StrictMode dev 模式无重影

⏸ Phase 3 检查点：粒子行为确认，等待确认后继续。

## 4. Phase 4：主题切换按钮与收尾

- [x] 4.1 新建 `src/components/ThemeToggle.tsx`：Hero 右上角浮动按钮，具备可被辅助技术识别的名称（`aria-label`）、可见的键盘焦点样式；点击调用主题 store 切换；在 `App.tsx` 中挂载
- [x] 4.2 端到端验证：亮→暗→亮切换即时生效且粒子调色板联动不中断；刷新后选择保留且无闪烁；禁用 `localStorage` 场景降级正常；键盘 Tab + Enter 可完成切换
- [x] 4.3 质量收尾：`npm run build`、`npm run lint` 全部通过；核对 specs 中每个 Scenario 均可人工验证通过

⏸ Phase 4 检查点：全部完成后总结，等待验收。
