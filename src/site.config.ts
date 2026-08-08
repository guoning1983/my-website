/**
 * 站点元数据集中配置。
 * 名字已由需求方提供，职业与一句话介绍可随时替换。
 * 项目列表与「关于我」数据同样集中于此，ProjectsSection / AboutSection 按序渲染。
 *
 * 截图与人像资源使用显式 ?url 导入：保证 Vite 始终输出为独立文件
 * （小体积 SVG 的普通 import 会被内联为 data URL，lazy loading 失效），
 * 产物路径自动拼接 base path 与 hash，兼容 GitHub Pages 部署。
 */
import aboutPortrait from './assets/about/portrait.svg?url'
import auroraUiShot from './assets/projects/aurora-ui.svg?url'
import insightDashboardShot from './assets/projects/insight-dashboard.svg?url'
import markNoteShot from './assets/projects/marknote.svg?url'
import personalWebsiteShot from './assets/projects/personal-website.svg?url'

/** 项目条目：四要素全部必填，缺失任一字段时 TypeScript 编译即报错 */
export interface Project {
  readonly name: string
  readonly description: string
  readonly screenshot: string
  readonly githubUrl: string
}

/** 项目列表：初始 4 条，截图为占位图，GitHub 地址为占位值，可随时替换 */
const projects: readonly Project[] = [
  {
    name: '个人品牌站',
    description:
      '本站。React 19 + Tailwind CSS v4 构建，含 Canvas 粒子背景、亮暗主题切换与 GitHub Pages 自动化部署。',
    screenshot: personalWebsiteShot,
    githubUrl: 'https://github.com/guoning/my-website',
  },
  {
    name: 'Aurora UI 组件库',
    description:
      'TypeScript 编写的 React 组件库，暗色优先、双主题适配，内置 WAI-ARIA 无障碍模式与完善的键盘导航。',
    screenshot: auroraUiShot,
    githubUrl: 'https://github.com/guoning/aurora-ui',
  },
  {
    name: 'Insight 数据看板',
    description:
      '轻量可视化仪表盘，纯 SVG 渲染折线与柱状图表，支持实时数据刷新与响应式布局，无重型图表依赖。',
    screenshot: insightDashboardShot,
    githubUrl: 'https://github.com/guoning/insight-dashboard',
  },
  {
    name: 'MarkNote 笔记应用',
    description:
      '离线可用的 Markdown 笔记应用，基于 localStorage 持久化，支持实时预览与一键导出 .md 文件。',
    screenshot: markNoteShot,
    githubUrl: 'https://github.com/guoning/marknote',
  },
]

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

/** 「关于我」数据：照片为占位图，简介为占位文案，均可随时替换 */
const about: About = {
  photo: aboutPortrait,
  paragraphs: [
    '你好，我是郭宁，一名专注 Web 体验与工程效率的前端开发工程师，喜欢把复杂问题拆解成简洁、可维护的解决方案。',
    '日常深耕 React 与 TypeScript 生态，热衷于性能优化、无障碍设计与设计系统建设，追求像素级还原与代码的长期健康度。',
    '工作之外热爱开源与写作，持续沉淀并分享技术实践。如果你对我的作品感兴趣，欢迎浏览上方的项目或与我联系。',
  ],
  brandTag: nonEmpty('ITOP'),
}

export const siteConfig = {
  siteName: '个人品牌站',
  name: '郭宁',
  role: '前端开发工程师',
  tagline: '用简洁的代码，构建有温度的数字体验。',
  projects,
  about,
} as const
