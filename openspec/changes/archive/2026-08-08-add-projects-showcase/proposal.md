## Why

个人品牌站目前首屏之下只有占位的「项目」区块，访客无法看到实际作品。项目展示是个人品牌站的核心说服力，需要一个可浏览的项目卡片区，并提供从首屏直达该区域的入口。

## What Changes

- 新增项目展示区（Projects Section），位于 Hero Section 正下方，替换 `App.tsx` 中现有的 `#projects` 占位区块：
  - 卡片式布局，每张卡片包含：项目截图、项目名称、项目简介、GitHub 链接
  - 至少展示 4 个项目，项目数据来自集中式站点配置（`site.config.ts`）
  - 截图使用 lazy loading，符合站点性能约束
- 新增悬浮微特效：鼠标悬浮卡片时有轻量动效（如上浮 + 阴影/边框高亮），支持 `prefers-reduced-motion` 降级
- Hero Section 内容层新增一个 CTA 按钮，点击后锚点平滑滚动至项目展示区

## Capabilities

### New Capabilities

- `projects-showcase`: 项目展示区的布局、卡片内容、数据来源、悬浮微特效与响应式、无障碍行为

### Modified Capabilities

- `hero-section`: 新增 CTA 按钮需求——Hero 内容层展示一个 CTA 按钮，点击锚点跳转至项目展示区

## Out-of-scope（严禁开发）

- 项目的详情页（点击卡片不进入任何详情页）
- 项目的搜索功能（不提供搜索、筛选、排序）

## Impact

- **受影响的代码**：
  - `src/App.tsx`：`#projects` 占位区块替换为新的 Projects Section 组件（现有 `scroll-mt-20` 锚点偏移约定需保留，导航栏「项目」链接依赖该锚点）
  - `src/components/HeroSection.tsx`：内容层新增 CTA 按钮
  - `src/site.config.ts`：新增项目列表数据（含截图、名称、简介、GitHub 链接）
  - 新增 `src/components/ProjectsSection.tsx` 与项目卡片组件（PascalCase，TypeScript 函数式组件）
  - 新增项目截图静态资源（放置于 `src/assets` 或 `public`，须兼容 GitHub Pages base path `/my-website/`）
- **对现有功能的影响评估**：
  - NavBar「项目」锚点链接：锚点 id `projects` 保持不变，行为不受影响
  - Hero Section 现有布局：CTA 按钮追加于内容层，不改变 `h1` 唯一性与居中布局；Hero 高度仍为 `min-h-svh`，超矮视口场景行为不变
  - 主题切换：新组件使用既有主题 CSS 变量，亮/暗两套主题均需适配
  - 性能：新增截图资源须 lazy loading，不得拖慢首屏（首屏加载 < 2 秒的预算主要由 Hero 决定，卡片区在首屏之外）
- **依赖**：无新增第三方依赖
