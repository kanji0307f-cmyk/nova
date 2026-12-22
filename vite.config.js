import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  // Относительные пути работают и в подпапке GitHub Pages.
  base: './',
  plugins: [vue()],
  build: {sourcemap:true, minify:false},
  define: {'process.env.NODE_ENV': JSON.stringify('development')}
});
