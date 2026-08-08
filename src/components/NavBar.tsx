import { siteConfig } from '../site.config'

/** 导航链接常量：href 与页面 section 的锚点 id 一一对应 */
const NAV_ITEMS = [
  { label: '首页', href: '#home' },
  { label: '项目', href: '#projects' },
  { label: '联系我', href: '#contact' },
] as const

/**
 * 顶部固定导航栏：左侧品牌标识（名字），右侧导航链接。
 * 毛玻璃背景（半透明 + backdrop-blur），亮/暗主题各一套配色。
 * z-30 位于 Hero 内容层（z-10）与 ThemeToggle（z-20）之上；
 * 高度 h-16 与目标 section 的 scroll-mt-20、ThemeToggle 的 top-20 联动。
 */
function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 h-16 border-b border-slate-200/60 bg-white/60 backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-950/50">
      <nav
        aria-label="主导航"
        className="mx-auto flex h-full max-w-5xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#home"
          className="rounded-md text-base font-semibold text-(--color-text-strong) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent)"
        >
          {siteConfig.name}
        </a>
        <ul className="flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-(--color-text-muted) transition-colors hover:text-(--color-text-strong) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) sm:px-3"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default NavBar
