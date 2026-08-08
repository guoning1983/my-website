# Design: add-hero-section

## Context

当前代码库仍是 Vite + React 初始模板：`App.tsx` 为默认欢迎页，`index.css` 混有模板样式与 `@import "tailwindcss"`，无任何组件结构。约束条件见 proposal.md：零新增 npm 依赖、首屏 < 2s、GitHub Pages base path `/my-website/`、所有组件 TypeScript 函数式组件 + Tailwind CSS、支持暗色模式。

## Goals / Non-Goals

**Goals:**

- 建立可复用的主题基础设施（后续版块/导航栏直接受益）
- 粒子背景在性能预算内实现科技感，且对无障碍友好
- 组件边界清晰：主题切换按钮独立于 Hero，将来迁移到导航栏零成本

**Non-Goals:**

- 不设计粒子系统的可扩展配置体系（单一效果，够用即可）
- 不抽象通用"页面区块"框架，Hero 就是它自己

## Decisions

### D1: 粒子实现——手写 Canvas，不引入库

手写 `requestAnimationFrame` 粒子系统（点 + 近距连线的经典网络效果，约 100 行）。

- **备选**：tsparticles。效果丰富，但 gzip 后约 40-50KB，且本需求只需一种静态配置的效果，库的配置抽象全是浪费。
- **备选**：纯 CSS 伪元素模拟。做不到粒子间连线与随机运动，科技感不足。
- **理由**：零依赖、体积≈0、行为完全可控，直接满足 < 2s 预算。

### D2: 主题策略——Tailwind v4 class 变体 + `<html>` 挂载 `.dark`

- `index.css` 中声明 `@custom-variant dark (&:where(.dark, .dark *));`，使 `dark:` 工具类由 `.dark` class 驱动而非媒体查询。
- 主题色通过 CSS 自定义属性定义（`:root` 与 `.dark` 各一套），`dark:` 工具类与 CSS 变量并用。
- **防闪烁**：`index.html` `<head>` 内联脚本，读取 `localStorage.theme`（无则 `prefers-color-scheme`），在 bundle 加载前设置 `documentElement` 的 `.dark` class。脚本全部包裹 `try/catch`，存储不可用时静默回退系统偏好。
- **备选**：纯 `prefers-color-scheme` 媒体查询——无法支持手动切换，否决。

### D3: 主题状态管理——轻量外部 store + `useSyncExternalStore`

新建 `src/lib/theme.ts`：唯一数据源是 `<html>` 上的 `.dark` class，store 负责读写 class + `localStorage` 并通知订阅者；React 侧通过 `useSyncExternalStore` 的 hook（`src/hooks/useTheme.ts`）消费。

- **理由**：Canvas 粒子（非 React 渲染逻辑）与按钮都能拿到当前主题；避免 Context 包一层；DOM class 作为事实来源天然与防闪烁脚本一致。
- **备选**：React Context + Provider——对单按钮场景过度；`useState` 提升——Canvas 与 index.html 脚本共享不了状态。

### D4: Hero 分层结构

```
HeroSection <section class="relative min-h-svh">
├── CSS 渐变底        (div, absolute inset-0, 用两套主题的 CSS 变量)
├── ParticleBackground (canvas, absolute inset-0, aria-hidden, pointer-events-none)
├── scrim 遮罩        (div, absolute inset-0, 半透明，保证文字对比度)
└── 内容层            (relative z-10, flex 居中: h1 名字 / p 职业 / p 一句话)
ThemeToggle           (absolute 右上角, z-20)
```

- 全屏高度用 `min-h-svh`（非 `h-screen`），兼容 iOS 地址栏伸缩与超矮视口内容撑开。
- 内容文案从 `src/site.config.ts` 读取（站点文案集中于此，后续版块复用）。

### D5: 粒子系统的运行策略

- **数量**：按画布面积线性计算并设上限（移动端天然少、桌面多）。
- **清晰度**：按 `devicePixelRatio` 缩放画布，DPR 上限 cap 到 2。
- **暂停/恢复**：`document.visibilitychange` + `IntersectionObserver`（Hero 离屏）双闸门，任一不满足即 cancel rAF，恢复时续跑。
- **resize**：监听 `resize` 并防抖重建画布尺寸。
- **主题联动**：主题变化时只替换调色板（从 `useTheme` 传入的 theme prop 推导），不重启粒子系统。
- **`prefers-reduced-motion`**：命中则整个 Canvas 组件不渲染（`matchMedia` 判断 + 监听变化），只留 CSS 渐变。
- **React 生命周期**：effect cleanup 中 cancel rAF、disconnect observer、移除全部 listener——Vite 模板开启了 StrictMode，cleanup 不干净会叠加两个动画循环。

### D6: 文件结构

```
src/
├── site.config.ts                  # 站点元数据（站点文案）
├── lib/theme.ts                    # 主题 store（读写 .dark class + localStorage）
├── hooks/useTheme.ts               # React 订阅
├── components/
│   ├── HeroSection.tsx             # 布局与内容
│   ├── ParticleBackground.tsx      # Canvas 粒子
│   └── ThemeToggle.tsx             # 切换按钮（独立，未来迁入导航栏）
├── App.tsx                         # 渲染 HeroSection + ThemeToggle
└── index.css                       # Tailwind 入口 + dark variant + 主题变量
```

同时删除模板残留：`src/App.css`、`src/assets/react.svg`、`src/assets/vite.svg`、`src/assets/hero.png`、`public/icons.svg`；`index.html` 更新 `<title>` 并加入防闪烁脚本。

## Risks / Trade-offs

- [手写粒子系统无第三方维护] → 效果单一、代码量小（约 100 行），自持成本可接受
- [浮动切换按钮是临时位置] → `ThemeToggle` 保持独立组件与零 Hero 耦合，导航栏变更时直接搬走
- [动态背景下文字对比度不达标] → scrim 遮罩层兜底，亮/暗两套主题分别目视验证
- [StrictMode 下 Canvas 双挂载] → 严格执行 cleanup；dev 环境验证无重影/双速
- [`localStorage` 被禁用] → 所有存储访问 try/catch，回退系统偏好，功能降级不报错

## Migration Plan

绿地开发，无迁移。回滚策略：revert 对应 commit 即恢复模板状态。部署走既有 GitHub Pages 流程，无新增配置。
