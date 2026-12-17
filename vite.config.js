import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`        -> normal multi-file build in dist/
// `npm run build:single` -> one self-contained index.html in dist-single/
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [vue(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    ...(mode === 'single' ? { assetsInlineLimit: 100000000 } : {})
  }
}))
