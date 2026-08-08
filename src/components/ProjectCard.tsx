import { useState } from 'react'
import type { Project } from '../site.config'

/**
 * 单个项目卡片：截图（lazy loading + 加载失败降级）、名称、简介、GitHub 链接。
 * 悬浮微特效为纯 CSS transition（≤300ms），prefers-reduced-motion 时禁用位移。
 */
function ProjectCard({ project }: { project: Project }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-(--color-accent)/50 hover:shadow-lg hover:shadow-slate-300/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-slate-700/60 dark:bg-slate-900/60 dark:hover:border-(--color-accent)/60 dark:hover:shadow-slate-950/80">
      {/* 截图区域：固定 16:9，加载失败时切换为渐变占位层 */}
      <div className="aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
        {imgFailed ? (
          <div
            aria-hidden="true"
            className="h-full w-full bg-[image:var(--hero-gradient)]"
          />
        ) : (
          <img
            src={project.screenshot}
            alt={`${project.name} 项目截图`}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-semibold text-(--color-text-strong)">
          {project.name}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-(--color-text-muted)">
          {project.description}
        </p>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} 的 GitHub 仓库（新标签页打开）`}
          className="mt-1 inline-flex w-fit items-center gap-1 rounded-md text-sm font-medium text-(--color-accent) transition-colors hover:text-(--color-accent-soft) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent)"
        >
          GitHub 仓库
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
