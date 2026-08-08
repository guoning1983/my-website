# Tasks: add-projects-showcase

> 规则提醒：每个 Phase 结束后停下来，等待 review 确认后再进入下一 Phase。

## 1. Phase 1 — 数据与截图资源

- [x] 1.1 在 `src/site.config.ts` 中定义 `Project` 类型（`name` / `description` / `screenshot` / `githubUrl` 全部必填，`readonly`），并新增 `projects` 数组（4 条初始数据）
- [x] 1.2 在 `src/assets/projects/` 下创建 4 张科技感渐变 SVG 占位截图（紫/青配色，含对应项目名文字），`site.config.ts` 通过 ESM import 引用，确认 TypeScript 编译通过

## 2. Phase 2 — 项目卡片组件

- [x] 2.1 新建 `src/components/ProjectCard.tsx`：`article` 卡片渲染截图（`loading="lazy"` + `decoding="async"`）、名称（`h3`）、简介、GitHub 链接（`target="_blank"` + `rel="noopener noreferrer"` + 站点一致的 `focus-visible` 焦点样式），全部使用 Tailwind 与主题 CSS 变量
- [x] 2.2 实现悬浮微特效：`duration-300` 内的上浮 + 阴影/边框高亮过渡，附 `motion-reduce` 降级（无位移）
- [x] 2.3 实现截图加载失败降级：`onError` 状态切换为渐变占位 `div`（`aria-hidden`），卡片其余内容保持可交互

## 3. Phase 3 — 项目展示区与页面集成

- [x] 3.1 新建 `src/components/ProjectsSection.tsx`：`section id="projects"` + `scroll-mt-20`，`h2` 标题，响应式网格（`grid-cols-1 sm:grid-cols-2 gap-6`，`max-w-5xl mx-auto`），渲染 `siteConfig.projects`
- [x] 3.2 在 `src/App.tsx` 中用 `ProjectsSection` 替换 `#projects` 占位区块（保留 `#contact` 占位不动）

## 4. Phase 4 — Hero CTA 按钮

- [x] 4.1 在 `src/components/HeroSection.tsx` 内容层一句话介绍之下新增 CTA 按钮（`<button type="button">`，Tailwind 样式 + `focus-visible` 焦点样式），点击调用 `scrollIntoView()` 跳转至 `#projects`（含元素不存在的静默守卫）
- [x] 4.2 验证 CTA 不破坏既有 Hero 行为：页面仍只有一个 `h1`，超矮视口下内容不被裁剪

## 5. Phase 5 — 验证与回归

- [x] 5.1 运行类型检查与构建（`npm run build`），确认无错误，构建产物中截图资源路径含 base path
- [x] 5.2 本地预览逐项核对 spec 场景：桌面多列 / 移动单列、悬浮微特效与 reduced-motion 降级、键盘焦点、GitHub 链接新标签页打开、亮暗主题配色、导航栏 `#projects` 锚点不被遮挡、CTA 点击滚动
