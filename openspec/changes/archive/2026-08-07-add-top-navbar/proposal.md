## Why

个人品牌站目前只有首屏 Hero Section，缺少全局导航。用户无法快速感知站点结构或在各版块间跳转，后续新增"项目""联系我"等版块前需要先建立统一的导航入口。

## What Changes

- 新增固定在页面顶部的导航栏（NavBar）：左侧展示个人 Logo/名字，右侧展示三个导航链接——首页、项目、联系我
- 点击导航链接平滑滚动（smooth scroll）到对应 section，滚动切换时导航栏呈现半透明 + backdrop-blur 的毛玻璃背景效果
- 为"项目""联系我"创建带锚点 id 的最小占位 section（完整内容交由后续变更实现），使平滑滚动目标可用
- 调整 ThemeToggle 按钮的垂直偏移，使其避开固定导航栏，保持 Hero 右上角浮动入口不变

## Out-of-scope（严禁开发）

- 不做搜索功能
- 不做多级下拉菜单
- 不做用户登录和注册
- 不实现"项目""联系我" section 的实际内容（仅创建占位锚点）
- 不迁移主题切换按钮进入导航栏（保留 Hero 右上角原位）

## Capabilities

### New Capabilities

- `top-navbar`: 顶部固定导航栏——品牌标识、导航链接、平滑滚动定位、毛玻璃背景，以及对固定遮挡、响应式与无障碍的边界处理

### Modified Capabilities

（无。theme-switching 的"Hero 右上角浮动按钮"要求不变，ThemeToggle 偏移调整属实现细节，仍在 Hero 右上角区域内。）

## Impact

- **代码**：`src/App.tsx` 引入 NavBar 与两个占位 section；新增 `src/components/NavBar.tsx`（PascalCase、TypeScript 函数式组件、Tailwind 样式、dark: 适配）；`ThemeToggle.tsx` 仅调整定位偏移；`index.css` 补充平滑滚动与锚点 scroll-margin
- **对现有功能的影响**：
  - Hero Section：固定导航栏叠加于页面顶部，MUST NOT 遮挡或阻断 Hero 居中内容的交互与可读性；Hero 的 h1 唯一性与全屏布局不受影响
  - 主题切换：ThemeToggle 保留在 Hero 右上角，仅下移避开导航栏高度，theme-switching 规范行为不变
  - 粒子背景：导航栏为独立层级，不与 ParticleBackground 交互
- **部署**：GitHub Pages base path `/my-website/` 下均为同页锚点跳转，不涉及路由，无部署影响
- **性能与依赖**：不引入新依赖，导航栏为纯 CSS/TSX 实现，不新增图片资源，首屏加载 < 2 秒预算不受影响
