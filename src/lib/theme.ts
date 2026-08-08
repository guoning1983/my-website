export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

const listeners = new Set<() => void>()

/** 事实来源是 <html> 上的 .dark class（与 index.html 防闪烁脚本保持一致） */
export function getTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function setTheme(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // 存储不可用（如隐私模式）时静默降级：当前会话切换仍生效，刷新后回退系统偏好
  }
  listeners.forEach((listener) => listener())
}

export function toggleTheme(): void {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
