
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  // 1. 插件
  plugins: [
  react()
  ],
  // 2. 路径别名（最重要！企业项目必用）
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), // @ 指向 src，取消../../
    },
  },

  // 3. 开发服务器
  server: {
    host: true, // 允许局域网访问
    port: 3000, // 固定端口 3000
    open: true, // 自动打开浏览器
    strictPort: false, // 端口被占用自动换一个
    // 4. 跨域代理（联调后端必备）
    proxy: {
      '/api': {
        // target: 'http://localhost:8080', // 后端接口地址
        target: 'https://api.apifox.com', // 后端接口地址
        changeOrigin: true, // 开启跨域
        secure: false,
        // rewrite: (path) => path.replace(/^\/api/, ''),
        // rewrite: (path) => path.replace(/^\/api/, ''),
        // rewrite: (path) => path.replace(/^\/apifox/, ''),
      },
    },
  },

  // 5. 打包优化
  build: {
    outDir: 'dist', // 打包输出目录
    sourcemap: false, // 关闭 sourcemap（线上安全）
    minify: 'esbuild', // 最快压缩
  },
})