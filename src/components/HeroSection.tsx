import ParticleBackground from './ParticleBackground'
import { siteConfig } from '../site.config'

function HeroSection() {
  return (
    <section id="home" className="relative min-h-svh">
      {/* 渐变底层：配色由主题 CSS 变量驱动，随亮/暗模式切换 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[image:var(--hero-gradient)]"
      />

      {/* 粒子层：装饰性，位于渐变与 scrim 之间 */}
      <ParticleBackground />

      {/* scrim 遮罩层：保证文字在背景上的对比度（WCAG AA） */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[image:var(--hero-scrim)]"
      />

      {/* 内容层：名字 / 职业 / 一句话介绍 / CTA 按钮 */}
      <div className="relative z-10 flex min-h-svh flex-col items-center justify-center px-6 text-center">
        <h1 className="text-5xl font-semibold tracking-tight text-(--color-text-strong) md:text-7xl">
          {siteConfig.name}
        </h1>
        <p className="mt-4 text-xl font-medium text-(--color-accent) md:text-2xl">
          {siteConfig.role}
        </p>
        <p className="mt-3 max-w-xl text-base text-(--color-text-muted) md:text-lg">
          {siteConfig.tagline}
        </p>
        {/* CTA：锚点跳转至项目展示区。平滑滚动由全局 scroll-behavior 驱动，
            prefers-reduced-motion 时自动退化为瞬时跳转（见 index.css） */}
        <button
          type="button"
          onClick={() => document.getElementById('projects')?.scrollIntoView()}
          className="mt-8 rounded-full bg-(--color-accent) px-7 py-3 text-base font-medium text-white transition-colors hover:bg-(--color-accent-soft) hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) dark:text-slate-950"
        >
          查看我的项目
        </button>
      </div>
    </section>
  )
}

export default HeroSection
