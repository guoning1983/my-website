## 1. Phase 1：滚动基础与占位 section

- [x] 1.1 在 `src/index.css` 为 `html` 添加 `scroll-behavior: smooth`，并用 `@media (prefers-reduced-motion: no-preference)` 包裹（reduced-motion 下自动降级为瞬时跳转）
- [x] 1.2 在 `src/App.tsx` 为 HeroSection 增加 `id="home"`，并新增 `#projects`、`#contact` 两个最小占位 section：含 `h2` 标题、`scroll-mt-20`、`min-h-[60vh]`，不写实际内容（保持页面唯一 `h1`）
- [x] 1.3 调整 `src/components/ThemeToggle.tsx` 定位偏移（`top-4` → `top-20`），避开导航栏高度，其余样式与行为不变

## 2. Phase 2：NavBar 组件

- [x] 2.1 新建 `src/components/NavBar.tsx`（TypeScript 函数式组件）：`<header>` 包裹 `<nav aria-label="主导航">`，`fixed top-0 inset-x-0 z-30 h-16`；左侧品牌链接展示 `siteConfig.name` 并指向 `#home`；右侧以常量数组渲染"首页/项目/联系我"三个链接；毛玻璃样式 `bg-white/60 dark:bg-slate-950/50 backdrop-blur-md` + `border-b` 细线；链接具备 `focus-visible` 可见焦点样式与亮/暗主题文字配色（使用既有主题变量，对比度满足 WCAG AA）
- [x] 2.2 在 `src/App.tsx` 顶部引入 `NavBar`，确认层级与 Hero、ThemeToggle 无遮挡冲突

## 3. Phase 3：验证

- [x] 3.1 手动验证 spec 场景：点击三个链接平滑滚动且定位不被导航栏遮挡；带 `#projects` 的 URL 直达定位正确；滚动经过时导航栏呈毛玻璃且文字清晰；亮/暗主题切换联动；键盘 Tab + Enter 可操作且焦点可见；375px 宽度下布局不溢出；系统开启减少动态效果时为瞬时跳转
- [x] 3.2 运行 TypeScript 编译与 `vite build`，确认无错误无警告
