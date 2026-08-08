import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages 部署时站点托管在 /my-website/ 子路径下
  base: '/my-website/',
  plugins: [react(), tailwindcss()],
  build: {
    // 项目展示区的截图为小体积 SVG：默认会被内联为 data URL，
    // 导致 <img loading="lazy"> 的延迟加载失效。强制输出为独立文件，
    // 路径自动跟随 base 配置（GitHub Pages 部署时生效）。
    assetsInlineLimit: 0,
  },
})
