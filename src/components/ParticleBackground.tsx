import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import type { Theme } from '../lib/theme'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  colorIndex: 0 | 1
}

interface Palette {
  /** 主色（accent 紫），用于连线与一半粒子 */
  a: [number, number, number]
  /** 辅色（accent-soft 青），用于另一半粒子 */
  b: [number, number, number]
  /** 粒子填充不透明度 */
  opacity: number
}

/** 调色板与 index.css 中的 --color-accent / --color-accent-soft 保持一致 */
const PALETTES: Record<Theme, Palette> = {
  light: { a: [124, 58, 237], b: [6, 182, 212], opacity: 0.5 },
  dark: { a: [167, 139, 250], b: [34, 211, 238], opacity: 0.55 },
}

const MIN_PARTICLES = 24
const MAX_PARTICLES = 110
/** 粒子数密度：每 16000 CSS 像素² 一个粒子 */
const AREA_PER_PARTICLE = 16000
/** 近距连线阈值（CSS 像素） */
const LINK_DISTANCE = 120
/** 基础漂移速度（CSS 像素/秒），实际为 0.5~1.5 倍随机 */
const BASE_SPEED = 16
/** devicePixelRatio 上限：3x 屏收益极小、成本翻倍 */
const MAX_DPR = 2
const RESIZE_DEBOUNCE_MS = 150

/** 订阅 prefers-reduced-motion（含运行时变化） */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  return reduced
}

function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const theme = useTheme()
  const paletteRef = useRef<Palette>(PALETTES[theme])

  // 主题切换时仅替换调色板，不重启粒子系统
  useEffect(() => {
    paletteRef.current = PALETTES[theme]
  }, [theme])

  useEffect(() => {
    // prefers-reduced-motion 命中时不渲染动画（canvas 本身也会被卸载）
    if (reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let particles: Particle[] = []
    let rafId: number | null = null
    let last = 0
    let pageVisible = document.visibilityState === 'visible'
    let inViewport = true
    let resizeTimer: number | undefined

    const createParticle = (width: number, height: number): Particle => {
      const angle = Math.random() * Math.PI * 2
      const speed = BASE_SPEED * (0.5 + Math.random())
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1 + Math.random() * 1.6,
        colorIndex: Math.random() < 0.5 ? 0 : 1,
      }
    }

    /** 按当前尺寸重建画布与粒子（resize / 初始化） */
    const setup = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(
        MAX_PARTICLES,
        Math.max(MIN_PARTICLES, Math.floor((width * height) / AREA_PER_PARTICLE)),
      )
      particles = Array.from({ length: count }, () => createParticle(width, height))
    }

    const draw = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const palette = paletteRef.current
      ctx.clearRect(0, 0, width, height)

      // 近距连线：透明度随距离衰减
      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]!
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.hypot(dx, dy)
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * 0.28
            const [r, g, b] = palette.a
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      }

      // 粒子点
      for (const p of particles) {
        const [r, g, b] = p.colorIndex === 0 ? palette.a : palette.b
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${palette.opacity})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = (now: number) => {
      // dt 上限 64ms：切回前台时不产生大跨步跳变
      const dt = Math.min((now - last) / 1000, 0.064)
      last = now
      const width = canvas.clientWidth
      const height = canvas.clientHeight

      for (const p of particles) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        // 边缘环绕，避免突然消失/出现
        if (p.x < -p.r) p.x = width + p.r
        else if (p.x > width + p.r) p.x = -p.r
        if (p.y < -p.r) p.y = height + p.r
        else if (p.y > height + p.r) p.y = -p.r
      }

      draw()
      rafId = requestAnimationFrame(tick)
    }

    // 双闸门：页面可见 且 Hero 在视口内 才运行
    const start = () => {
      if (rafId === null && pageVisible && inViewport) {
        last = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }
    const stop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === 'visible'
      if (pageVisible) {
        start()
      } else {
        stop()
      }
    }

    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        setup()
        // 即使当前处于暂停（后台/离屏），也补绘一帧防止空白
        draw()
        start()
      }, RESIZE_DEBOUNCE_MS)
    }

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      inViewport = entry.isIntersecting
      if (inViewport) {
        start()
      } else {
        stop()
      }
    })

    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('resize', onResize)
    observer.observe(canvas)

    setup()
    draw()
    start()

    return () => {
      // StrictMode 双挂载安全：卸载时清理全部循环与监听
      stop()
      window.clearTimeout(resizeTimer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('resize', onResize)
      observer.disconnect()
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

export default ParticleBackground
