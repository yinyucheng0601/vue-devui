import { resolve } from 'path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import svgLoader from 'vite-svg-loader';

export default defineConfig({
  root: __dirname,
  base: process.env.PTO_PAGES_BASE || '/',
  publicDir: resolve(__dirname, '../../public'),
  resolve: {
    alias: [
      { find: '@devui/theme', replacement: resolve(__dirname, '../../../devui-theme/src') },
      { find: '@devui/shared/components', replacement: resolve(__dirname, '../../devui') },
      { find: '@devui', replacement: resolve(__dirname, '../../devui') },
      { find: 'vue-devui', replacement: resolve(__dirname, '../../devui') },
    ],
  },
  define: {
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
  },
  plugins: [vue(), vueJsx({}), svgLoader()],
  build: {
    outDir: resolve(__dirname, '../../../../.pages-dist/pto-skin'),
    emptyOutDir: true,
  },
});
