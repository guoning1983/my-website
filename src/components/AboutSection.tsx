import { useState } from 'react'
import { siteConfig } from '../site.config'

/**
 * 关于我区域：位于项目展示区正下方、联系我占位区之上。
 * 保留锚点 id="about" 与 scroll-mt-20（预留固定导航栏 h-16 高度）。
 * 内容卡片悬浮微特效与 ProjectCard 风格一致（上浮 + 阴影/边框高亮，
 * motion-reduce 降级）；照片加载失败时降级为中性占位背景。
 */
function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false)
  const { about, name } = siteConfig

  return (
    <section id="about" className="scroll-mt-20 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold text-(--color-text-strong)">
          关于我
        </h2>

        <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-(--color-accent)/50 hover:shadow-lg hover:shadow-slate-300/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-slate-700/60 dark:bg-slate-900/60 dark:hover:border-(--color-accent)/60 dark:hover:shadow-slate-950/80 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[2fr_3fr]">
            {/* 左侧：个人照片（占位图，可替换为真实照片）；加载失败降级为中性占位背景 */}
            <div className="aspect-[4/5] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
              {imgFailed ? (
                <div aria-hidden="true" className="h-full w-full" />
              ) : (
                <img
                  src={about.photo}
                  alt={`${name} 的个人照片`}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* 右侧：3 段个人简介（内容来自 site.config.ts） */}
            <div className="space-y-4 leading-relaxed text-(--color-text-muted)">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* 下方：品牌标签徽章 */}
          <div className="mt-8">
            <span className="inline-flex items-center rounded-full border border-(--color-accent)/40 px-4 py-1.5 text-sm font-semibold tracking-widest text-(--color-accent)">
              {about.brandTag}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
