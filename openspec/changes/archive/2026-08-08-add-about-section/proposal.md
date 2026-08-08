## Why

站点已有首屏与项目展示，但缺少对「人」的介绍——访客看完作品后无法了解创作者本身。「关于我」区域补齐个人品牌叙事的最后一环（作品 → 人 → 联系），并提供品牌标签的露出位置。

## What Changes

- 新增「关于我」区域（About Section），位于项目展示区正下方、「联系我」占位区之上：
  - 左侧：个人照片（初始为占位图，可替换为真实照片），lazy loading
  - 右侧：个人简介，固定 3 段文字，内容来自集中式站点配置（`site.config.ts`）
  - 内容下方：品牌标签「ITOP」
- 新增悬浮微特效：鼠标悬浮整个关于我区域卡片时有轻量动效（上浮 + 阴影/边框高亮），与项目卡片风格一致，支持 `prefers-reduced-motion` 降级

## Capabilities

### New Capabilities

- `about-section`: 关于我区域的位置、左右布局（照片/简介）、品牌标签、悬浮微特效、数据来源与响应式、无障碍行为

### Modified Capabilities

（无——本变更不改动 hero-section、projects-showcase、top-navbar、theme-switching 的任何既有需求）

## Out-of-scope（严禁开发）

- 联系表单（不做任何形式的联系表单；「联系我」占位区保持现状）
- NavBar 不新增「关于我」导航链接（用户未要求，锚点 id 预留但不改导航）

## Impact

- **受影响的代码**：
  - `src/App.tsx`：在 `ProjectsSection` 与 `#contact` 占位区块之间插入新的 About Section 组件
  - `src/site.config.ts`：新增关于我数据（照片、3 段简介、品牌标签）
  - 新增 `src/components/AboutSection.tsx`（PascalCase，TypeScript 函数式组件）
  - 新增照片占位资源（`src/assets/about/`，沿用项目截图的 `?url` 导入方式，兼容 GitHub Pages base path `/my-website/`）
- **对现有功能的影响评估**：
  - 页面结构：仅插入新 section，Hero、项目展示区、联系我占位区的内容与锚点均不变
  - NavBar：不修改；新 section 沿用 `scroll-mt-20` 锚点偏移约定，为未来导航扩展预留
  - 主题切换：新组件使用既有主题 CSS 变量，亮/暗两套主题均需适配
  - 性能：照片 lazy loading，区域位于首屏之外，不影响首屏加载 < 2 秒预算
- **依赖**：无新增第三方依赖
