# Design: add-about-section

## Context

站点当前结构：`NavBar` → `HeroSection` → `ProjectsSection` → `#contact` 占位区，基于 React 19 + Vite + TypeScript + Tailwind CSS v4，部署于 GitHub Pages（base path `/my-website/`），主题由 CSS 变量（`--color-bg` / `--color-text-strong` / `--color-text-muted` / `--color-accent` 等）驱动。

前置变更 `add-projects-showcase`（已归档）沉淀了本变更将直接复用的既定模式：

- Section 容器约定：`scroll-mt-20 px-6 py-16` + `mx-auto max-w-5xl` + h2 标题
- 卡片悬浮微特效词汇表：`transition-all duration-300 hover:-translate-y-1 hover:border-(--color-accent)/50 hover:shadow-lg` + `motion-reduce` 降级
- 图片降级模式：`useState` + `onError` 切换占位背景
- 资源导入约定：`?url` 导入 + 全局 `build.assetsInlineLimit: 0`（保证小体积 SVG 不被内联，lazy loading 生效，产物路径自动拼接 base path）
- 数据集中式配置：`src/site.config.ts`

本变更为纯增量插入：不改动任何既有组件的 props、行为与锚点。

## Goals & Non-Goals

**Goals**

- 完整实现 `about-section` 能力规范的 6 项 Requirement（位置与锚点、内容布局与数据来源、照片懒加载与降级、悬浮微特效、响应式布局、主题适配）
- 零新增第三方依赖，最大化复用既有模式，保持代码库一致性
- 编译期类型约束：简介恰好 3 段、品牌标签非空，均在 TypeScript 类型检查阶段报错

**Non-Goals**

- 联系表单（proposal out-of-scope 红线，严禁实现）
- NavBar 新增「关于我」导航链接（锚点 id 预留，不改导航）
- 真实照片素材（以占位图交付，提供一步替换路径）

## Decisions

### 决策 1：组件结构——单组件 AboutSection.tsx

新增 `src/components/AboutSection.tsx`，TypeScript 函数式组件，无 props，直接读取 `siteConfig.about` 渲染。

**不拆分** Photo / Bio / BrandBadge 子组件：本区域无重复渲染场景（对比 ProjectCard 因 4 卡片复用而独立），拆分属过早抽象。

`App.tsx` 仅在 `<ProjectsSection />` 与 `#contact` 占位区块之间插入 `<AboutSection />`，无其他改动。

Section 容器沿用 ProjectsSection 约定：

```tsx
<section id="about" className="scroll-mt-20 px-6 py-16">
  <div className="mx-auto max-w-5xl">
    <h2 className="text-3xl font-semibold text-(--color-text-strong)">关于我</h2>
    {/* 内容卡片 */}
  </div>
</section>
```

`id="about"` + `scroll-mt-20` 满足锚点定位与固定导航栏（h-16）偏移约定。

### 决策 2：数据建模——site.config.ts 扩展 about 字段

```typescript
/** 编译期非空约束：传入 '' 时参数类型塌缩为 never，TypeScript 报错 */
function nonEmpty<T extends string>(value: T extends '' ? never : T): T {
  return value
}

/** 「关于我」配置：照片 + 固定 3 段简介 + 品牌标签 */
export interface About {
  readonly photo: string
  /** 个人简介，固定 3 段：缺段或多段无法满足元组类型，编译报错 */
  readonly paragraphs: readonly [string, string, string]
  /** 品牌标签，不可为空：赋值须经 nonEmpty() 获得编译期保证 */
  readonly brandTag: string
}

const about: About = {
  photo: aboutPortrait,
  paragraphs: ['第一段…', '第二段…', '第三段…'],
  brandTag: nonEmpty('ITOP'),
}

export const siteConfig = {
  // …既有字段不动
  about,
} as const
```

- **恰好 3 段**：`paragraphs` 采用固定长度元组 `readonly [string, string, string]`。2 段或 4 段数组字面量无法满足元组可分配性，`tsc -b` 阶段即报错——满足规范边界场景「简介段落数非 3 段」。
- **品牌标签非空**：`nonEmpty('ITOP')` 利用条件类型 `T extends '' ? never : T`——传入 `''` 时参数类型塌缩为 `never`，实参 `''` 无法赋给 `never`，编译报错——满足规范边界场景「品牌标签文字不可为空」。
  - 备选方案 A：字面量类型 `'ITOP'`。否决：过度约束，其他非空标签也会被拒绝，超出规范意图。
  - 备选方案 B：运行时校验（模块加载时 throw）。否决：错误暴露时机晚于构建期，且引入运行时分支。
  - 已知权衡：该保证依赖赋值处保留 `nonEmpty()` 包装；若直接赋裸字符串则退化为普通 `string`。鉴于配置文件为单一入口且包装函数自带文档注释，风险可接受。
- 简介文案为占位内容（延续 `siteConfig` 既有人设：郭宁 / 前端开发工程师），在配置中可随时替换。

### 决策 3：照片资源——占位 SVG + `?url` 导入

- 新增 `src/assets/about/portrait.svg`：竖版 4:5 占位人像图，沿用项目截图的紫/青科技感渐变风格，保持视觉统一。
- 在 `site.config.ts` 以 `import aboutPortrait from './assets/about/portrait.svg?url'` 导入。全局 `build.assetsInlineLimit: 0` 已在前置变更中启用，**无需改动 vite.config.ts**：SVG 输出为带 hash 的独立文件，`loading="lazy"` 生效，产物路径自动拼接 base path（GitHub Pages 兼容）。
- 真实照片替换路径：将照片放入 `src/assets/about/`（如 `portrait.jpg`），修改一行 import 即可，组件零改动。

### 决策 4：布局与悬浮微特效

**布局**（桌面双栏 / 移动单列，由 Tailwind 响应式前缀实现）：

- 卡片外层：`rounded-2xl border p-6 sm:p-10` + 主题化背景边框（同项目卡片色系）
- 双栏网格：`grid gap-8 md:grid-cols-[2fr_3fr]`——左照片 2 份、右简介 3 份；`md` 以下单列堆叠
- 左侧照片：`aspect-[4/5] w-full rounded-xl object-cover`
- 右侧简介：3 段 `space-y-4 leading-relaxed text-(--color-text-muted)`
- 下方品牌标签 ITOP：徽章（badge）样式——`inline-flex items-center rounded-full border border-(--color-accent)/40 px-4 py-1.5 text-sm font-semibold tracking-widest text-(--color-accent)`，置于网格之下

**悬浮微特效**（作用于整个内容卡片，用户已确认范围）：

- 复用项目卡片词汇表：`transition-all duration-300 hover:-translate-y-1 hover:border-(--color-accent)/50 hover:shadow-lg`（暗色主题对应 `dark:hover:` 变体）
- 降级：`motion-reduce:transition-none motion-reduce:hover:translate-y-0`；触屏设备无 hover 态，静态样式完整呈现（CSS hover 天然不触发，无需额外代码）
- 时长 `duration-300`（= 300ms，满足规范上限）；仅使用 transform 与 shadow，不改变布局尺寸，无布局抖动

**照片降级**：复用 ProjectCard 模式——`useState(false)` + `onError` 置位，失败时渲染中性占位背景 `bg-slate-100 dark:bg-slate-800`（规范要求的「中性占位背景」），`aria-hidden="true"`。

### 决策 5：无障碍与主题适配

- 照片 `alt` 使用 `${siteConfig.name} 的个人照片` 形式的描述性文案；`loading="lazy" decoding="async"`
- 全部颜色走主题 CSS 变量与 slate 双色前缀（`dark:`），亮/暗主题文字均满足 WCAG AA
- 区域无交互控件（无按钮/链接），不引入新的键盘导航需求；ITOP 徽章为纯文本展示，无需额外 ARIA

## Risks & Trade-offs

| 风险 / 权衡 | 应对 |
| --- | --- |
| 占位照片与「我帅气的照片」存在差距 | 交付即声明为占位图；替换路径只需「放图 + 改一行 import」，已写入 tasks |
| 大尺寸卡片悬浮位移的视觉晃动感 | 位移仅 4px（`-translate-y-1`）+ 阴影渐强，≤300ms，与项目卡片幅度一致，整页风格统一 |
| `nonEmpty()` 保证依赖调用约定（见决策 2 已知权衡） | 配置文件单一入口 + 函数级 JSDoc 注释；如未来需要更强保证，可升级为自定义 lint 规则 |
| 简介文案为占位内容 | 与 `siteConfig` 既有文案同等对待（集中配置、注释标注可替换），不阻塞功能交付 |
| 3 段文字长度差异导致双栏失衡 | 栏宽比 2:3 为右侧留足空间；`leading-relaxed` 提升可读性；移动端自动退回单列 |
