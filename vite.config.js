import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    uni({
      vueOptions: {
        template: {
          // 移除 script setup 的编译警告
          compilerOptions: {
            whitespace: 'condense'
          }
        }
      },
      style: {
        preprocessorOptions: {
          scss: {
            additionalData: `
              @import "@/uni.scss";
            `
          }
        }
      }
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  // H5 构建优化
  build: {
    target: 'es2015'
  },
  // 开发服务器配置
  server: {
    host: '0.0.0.0',
    port: 5178,
    hmr: true,
    cors: true
  },
  // 修复 uview-plus 组件无法解析问题
  transpileDependencies: ['uview-plus']
})
