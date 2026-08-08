## 1. Phase 1：数据层与资源

- [x] 1.1 新增 `src/assets/about/portrait.svg` 占位人像图：竖版 4:5 比例，沿用项目截图的紫/青科技感渐变风格
- [x] 1.2 扩展 `src/site.config.ts`：新增 `nonEmpty` 编译期非空辅助函数与 `About` 接口（`paragraphs` 为固定元组 `readonly [string, string, string]`）；新增 `about` 配置（照片以 `?url` 导入、3 段占位简介、`brandTag: nonEmpty('ITOP')`）并挂入 `siteConfig`

## 2. Phase 2：组件实现

- [x] 2.1 新增 `src/components/AboutSection.tsx`：section 容器 `id="about"` + `scroll-mt-20 px-6 py-16` + `mx-auto max-w-5xl` + h2 标题「关于我」
- [x] 2.2 实现内容卡片整体悬浮微特效：`transition-all duration-300 hover:-translate-y-1` + 边框/阴影高亮（含暗色变体）、`motion-reduce` 降级；卡片内双栏网格 `md:grid-cols-[2fr_3fr]`，移动端单列堆叠
- [x] 2.3 实现左侧照片：`aspect-[4/5]` + `loading="lazy" decoding="async"` + 描述性 alt；`useState` + `onError` 失败时降级为中性占位背景（复用 ProjectCard 模式）
- [x] 2.4 实现右侧 3 段简介（`space-y-4 leading-relaxed`，主题文字色）与网格下方 ITOP 品牌徽章（`rounded-full` 胶囊、`tracking-widest`、accent 配色）

## 3. Phase 3：页面集成

- [x] 3.1 在 `src/App.tsx` 中于 `<ProjectsSection />` 与 `#contact` 占位区块之间插入 `<AboutSection />`，确认页面结构顺序为 项目 → 关于我 → 联系我，既有区块与锚点不受影响

## 4. Phase 4：验证

- [x] 4.1 运行 `npm run lint` 与 `npm run build`（含 tsc 类型检查）确认全部通过；并做负向类型验证：临时将简介改为 2 段、品牌标签改为 `''`，确认 `tsc` 均报错后恢复原状
- [x] 4.2 `npm run preview` 人工自测：位置顺序与 `#about` 锚点滚动偏移、桌面双栏/移动单列、整体卡片悬浮微特效与 `prefers-reduced-motion` 降级、照片懒加载与加载失败降级、ITOP 标签展示、亮/暗主题切换
- [x] 4.3 验证构建产物：照片为独立文件（未内联为 data URL）；以 `npx vite build --base=/my-website/` 临时构建确认资源路径拼接 base path 后，用默认 base 重新构建恢复 dist
