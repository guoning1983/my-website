import AboutSection from './components/AboutSection'
import HeroSection from './components/HeroSection'
import NavBar from './components/NavBar'
import ProjectsSection from './components/ProjectsSection'
import ThemeToggle from './components/ThemeToggle'

function App() {
  return (
    <div className="relative">
      <NavBar />
      {/* main landmark：包裹全部内容区块（语义化审查修复项） */}
      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />

        <section id="contact" className="min-h-[60vh] scroll-mt-20 px-6 py-16">
          <h2 className="text-3xl font-semibold text-(--color-text-strong)">
            联系我
          </h2>
        </section>
      </main>
      {/* ThemeToggle 为 absolute 定位的浮动控件，不属于内容流，保持在 main 之外 */}
      <ThemeToggle />
    </div>
  )
}

export default App
