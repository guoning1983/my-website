## 1. Phase 1：head meta 与社交标签

- [x] 1.1 编辑 `index.html`：title 改为描述性标题「郭宁 · 前端开发工程师｜个人品牌站」，新增 meta description、canonical（`https://guoning.github.io/my-website/`）与 7 个 OG 标签（og:type / og:title / og:description / og:url / og:image / og:site_name / og:locale），取值对齐 `site.config.ts` 人设信息并附同步约定注释
- [x] 1.2 新增 `public/social-preview.svg`：1200×630 占位分享预览图，紫/青品牌渐变风格，含姓名、职业与站点名文字

## 2. Phase 2：robots.txt

- [x] 2.1 新增 `public/robots.txt`：`User-agent: *` + `Allow: /` 通用允许策略；确认无 `Disallow`、无 `Sitemap` 指令

## 3. Phase 3：语义化 HTML 修复

- [x] 3.1 `src/App.tsx` 以 `<main>` 包裹各内容区块（Hero / 项目 / 联系我；若并行变更 AboutSection 已存在于页面则一并纳入），NavBar 与 ThemeToggle 保持在 `<main>` 之外；确认锚点滚动、`scroll-mt-20` 偏移与 ThemeToggle 定位不受影响

## 4. Phase 4：验证

- [x] 4.1 运行 `npm run lint` 与 `npm run build` 确认通过；检查 `dist/index.html`，title / description / canonical / OG 全部以静态标签直出（无 JS 依赖），description ≤160 字符且无占位残留
- [x] 4.2 `npm run preview` 验证：站点根路径下 `robots.txt` 与 `social-preview.svg` 均返回 200（路径含 base `/my-website/`）；dev 环境下 canonical 与 og:url 仍为生产地址
- [x] 4.3 语义结构自测：全页恰好一个 `<h1>`、区块标题为 `<h2>` 无跳级，banner / navigation / main landmark 齐备且内容区块位于 main 内
