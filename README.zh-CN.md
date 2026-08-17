<p align="center">
  <strong>🎨 <a href="https://yinyucheng0601.github.io/vue-devui/pto-skin/">打开 PTO Skin 在线 Gallery</a></strong>
</p>

<p align="center">
  <a href="https://devui.design/" target="_blank" rel="noopener noreferrer">
    <img alt="DevUI Logo" src="https://vue-devui.github.io/assets/logo.svg" width="180" style="max-width:100%;">
  </a>
</p>

<h1 align="center">Vue DevUI</h1>

<p align="center">一个基于 <a href="https://devui.design/" target="_blank" rel="noopener noreferrer">DevUI Design</a> 的 Vue3 组件库。</p>

[English](README.md) | 简体中文

🌈 特性：

- 📦 包含 55 个简洁、易用、灵活的高质量组件
- 🔑 支持 TypeScript
- ⛰️ 支持 Nuxt3
- ⚡ 支持按需引入
- 🌍 支持国际化
- 🎨 支持主题定制，并内置 追光 / 蜜糖 / 紫罗兰 等 7 种漂亮的主题

## 🎨 PTO Skin

[PTO Skin](https://yinyucheng0601.github.io/vue-devui/pto-skin/) 是面向正式产品的 Vue DevUI 视觉皮肤。它通过 Theme Token 与 scoped style override 将 PTO Design System 映射到现有组件库，同时保留 Vue DevUI 的 Public API、组件行为、键盘交互和无障碍能力。

设计原则：

- **DevUI 行为优先：**复用 Vue DevUI 原组件，不替换或 fork 组件逻辑。
- **Token 驱动、主题感知：**通过统一的 Light/Dark Token 表达颜色、字体、间距、圆角、密度、表面、阴影和交互状态。
- **作用域隔离、可持续维护：**PTO override 只在 PTO Theme scope 内生效，不影响 Vue DevUI 默认主题。
- **基于证据做视觉映射：**优先遵循 PTO 已有规范和 Pattern；缺失时以 shadcn 作为视觉 fallback，再根据 PTO Visual Grammar 推导。
- **以 Gallery 驱动设计验收：**扩展组件前，先在统一验收页面检查 variants、states、组合场景和明暗主题。

PTO Skin 适用于性能分析工具、IDE 式工作台、模型或系统 Inspector、运维控制台、表单与数据表格等高密度工程和数据产品。当前已验收 MVP 覆盖 Button、Input、Checkbox、Tabs、Select、Modal、Table，以及 Form 和 Data Tool 组合场景。

## 🔧 如何使用

### 1. 安装

```
npm i vue-devui
```

### 2. 引入

在`main.ts`文件中引入`vue-devui`。

```ts
import { createApp } from 'vue';
import App from './App.vue';

// 引入 Vue DevUI 组件库及样式
import DevUI from 'vue-devui';
import 'vue-devui/style.css';

createApp(App).use(DevUI).mount('#app');
```

### 3. 使用

在`App.vue`文件中使用 Vue DevUI 组件。

```vue
<template>
  <d-button>确定</d-button>
</template>
```

## 🖥️ 本地开发

```shell
git clone git@github.com:DevCloudFE/vue-devui.git
cd vue-devui
pnpm i
pnpm dev
```

打开浏览器访问：[http://localhost:3000/](http://localhost:3000/)

或者你也可以运行以下命令：

```sh
pnpm scripts
```

## 开源许可

[MIT](https://github.com/DevCloudFE/vue-devui/blob/dev/LICENSE)
