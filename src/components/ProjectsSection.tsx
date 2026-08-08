import { siteConfig } from '../site.config'
import ProjectCard from './ProjectCard'

/**
 * 项目展示区：位于 Hero Section 正下方。
 * 保留锚点 id="projects" 与 scroll-mt-20（预留固定导航栏 h-16 高度），
 * NavBar「项目」链接与 Hero CTA 均依赖该锚点。
 */
function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold text-(--color-text-strong)">
          项目
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {siteConfig.projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
