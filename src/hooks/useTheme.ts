import { useSyncExternalStore } from 'react'
import { getTheme, subscribeTheme } from '../lib/theme'
import type { Theme } from '../lib/theme'

/** 订阅当前主题，主题变化时触发组件重渲染 */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribeTheme, getTheme)
}
