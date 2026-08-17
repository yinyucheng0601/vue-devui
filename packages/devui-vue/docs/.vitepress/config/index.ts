import { resolve } from 'path'
import { defineConfig } from 'vitepress'
import sidebar from './sidebar'
import head from './head'
import nav from './nav'
import markdown from './markdown'
import lang from './lang'

const config = defineConfig({
  title: 'Vue DevUI',
  description: 'Vue DevUI 组件库',
  head,
  markdown,
  vite: {
    define: {
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
    },
    publicDir: resolve(__dirname, '../../../public'),
    optimizeDeps: {
      // The docs register the complete component library up front. Pre-bundle
      // every dependency reached by that entry so Vite does not invalidate
      // already-loaded dependency URLs while it discovers later components.
      include: [
        '@vue/shared',
        'clipboard',
        'clipboard-copy',
        'codemirror',
        'codemirror/addon/display/placeholder.js',
        'codemirror/mode/markdown/markdown.js',
        'dayjs',
        'diff2html',
        'diff2html/lib/ui/js/diff2html-ui',
        'devui-theme > color',
        'devui-theme > enquirejs-ssr',
        'echarts',
        'highlight.js',
        'lodash',
        'lodash/cloneDeep',
        'markdown-it',
        'markdown-it/lib/token',
        'mermaid/dist/mermaid.js',
        'monaco-editor',
        'uuid',
        'vue',
        'xss'
      ]
    }
  },
  locales: {
    '/': {
      lang: 'zh-CN',
      label: '简体中文'
    },
    '/en-US': {
      lang: 'en-US',
      label: 'English'
    }
  },
  themeConfig: {
    sidebar,
    nav,
    demoblock: lang,
    logo: '../../assets/logo.svg',
    locales: {
      '/': {
        lang: 'zh-CN',
        label: '简体中文'
      },
      '/en-US': {
        lang: 'en-US',
        label: 'English'
      }
    },
    algolia: {
      appId: 'HOQD3NUZNM',
      apiKey: '07456b4a262e8c84eb892088e5cc3791',
      indexName: 'vue-devui'
    }
  }
})

export default config
