# seo-social-basics Specification

## Purpose

定义个人品牌站的 SEO 基础与社交身份支持的可观察行为：静态 HTML 中的 title / meta description / canonical、Open Graph 社交标签与分享预览图、robots.txt 抓取策略、语义化 HTML 结构，保证不执行 JavaScript 的搜索引擎爬虫与社交平台抓取器能直接读取完整的索引与分享信息。

## Requirements

### Requirement: 页面标题与 meta description

站点 HTML 文档 SHALL 包含描述性的 `<title>` 与 `<meta name="description">`，两者 MUST 为静态内容（随 HTML 文档直接下发），且内容 MUST 体现站点所有人身份与定位。

#### Scenario: 静态 HTML 即含标题与描述

- **GIVEN** 一个不执行 JavaScript 的 HTTP 客户端（如搜索引擎爬虫）
- **WHEN** 请求站点首页并获取 HTML 文档
- **THEN** 文档 `<head>` 中直接包含描述性 `<title>`（含所有人与站点定位信息）与非空 `<meta name="description">`，无需执行任何脚本

#### Scenario: 边界——description 长度与可用性

- **GIVEN** 站点首页 HTML 文档
- **WHEN** 检查 `<meta name="description">` 内容
- **THEN** 内容为一句完整可读的中文描述，长度不超过 160 字符，无占位符残留（如模板标记、TODO 文案）

### Requirement: canonical 链接

站点 HTML 文档 SHALL 包含指向生产地址的 `<link rel="canonical">`，其 URL MUST 为绝对地址且在本地开发与构建产物中保持一致。

#### Scenario: canonical 指向生产地址

- **GIVEN** 站点首页 HTML 文档
- **WHEN** 检查 `<link rel="canonical">`
- **THEN** 其 `href` 为站点生产地址的绝对 URL（`https://guoning.github.io/my-website/`）

#### Scenario: 边界——开发环境不被误索引

- **GIVEN** 本地开发环境或预览服务器运行的站点
- **WHEN** 查看页面 `<head>` 中的 canonical
- **THEN** canonical 仍为生产地址，而非 localhost 或预览源，避免开发源被当作规范地址

### Requirement: Open Graph 社交标签

站点 HTML 文档 SHALL 包含一组完整的 Open Graph 标签（og:type、og:title、og:description、og:url、og:image、og:site_name、og:locale），MUST 为静态内容；og:url 与 og:image MUST 为可公网访问的绝对 URL。

#### Scenario: 社交平台抓取到完整卡片信息

- **GIVEN** 一个抓取页面元信息的社交平台爬虫
- **WHEN** 请求站点首页 HTML
- **THEN** 文档包含全部 7 个 Open Graph 标签，og:title / og:description 与页面 title / description 语义一致，og:url 指向生产地址，og:locale 反映站点语言（中文）

#### Scenario: 边界——og:image 资源真实可达

- **GIVEN** og:image 标签指向的绝对 URL
- **WHEN** 对该 URL 发起 HTTP 请求
- **THEN** 返回 200 且内容为图片资源；构建产物中包含该图片文件且路径与 base path 一致

### Requirement: robots.txt 抓取策略

站点 SHALL 在站点根路径提供 robots.txt，其内容 MUST 允许搜索引擎（含 Googlebot）抓取索引，MUST NOT 包含任何阻断抓取的规则。

#### Scenario: robots.txt 可访问且允许索引

- **GIVEN** 站点已部署（或本地预览服务已启动）
- **WHEN** 请求站点根路径下的 `/robots.txt`
- **THEN** 返回 200，内容为允许抓取的规则（覆盖所有爬虫的通用允许策略，Googlebot 自然包含在内）

#### Scenario: 边界——无意外禁抓规则

- **GIVEN** robots.txt 文件内容
- **WHEN** 检查全部规则行
- **THEN** 不存在任何 `Disallow` 规则，也不存在指向不存在资源的 `Sitemap` 引用

#### Scenario: 边界——部署路径跟随 base path

- **GIVEN** 站点以 `/my-website/` 为 base path 部署于 GitHub Pages
- **WHEN** 请求 `https://guoning.github.io/my-website/robots.txt`
- **THEN** 该文件可访问（由构建产物原样提供，路径自动跟随 base）

### Requirement: 语义化 HTML 结构

站点页面 SHALL 具备完整的语义结构：页面主体内容 MUST 位于 `<main>` landmark 内，全页 MUST 恰好一个 `<h1>`，各区块标题按 h2 层级组织，导航 MUST 使用 `<nav>` landmark。

#### Scenario: 辅助技术与爬虫可识别页面骨架

- **GIVEN** 用户或辅助技术浏览站点首页
- **WHEN** 读取页面 landmark 结构
- **THEN** 存在 banner（header）、navigation（nav）、main 三类 landmark，各内容区块位于 main 之内，导航链接位于 nav 之内

#### Scenario: 边界——标题层级无跳级与重复

- **GIVEN** 站点首页渲染完成
- **WHEN** 遍历全部标题元素
- **THEN** 全页恰好一个 `<h1>`，区块标题均为 `<h2>`，不存在 h1 重复或跳级使用（如区块标题误用 h3 以下替代 h2）
