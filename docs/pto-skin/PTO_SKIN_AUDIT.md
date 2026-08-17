# PTO Skin Audit

> 对应 task.md §6（Subtask 0 — Repo Audit）的产出文档。
> 状态：**COMPLETE** —— Git baseline、架构审计、变量清单、尺寸清单与兼容性决策均已记录。

---

## 0. Git Baseline（Audit 第 0 步）

### 0.1 vue-devui-dev（Skin 宿主仓库）

| 项 | 值 |
| --- | --- |
| 本地基线 commit | `9cc0c31` — `chore: establish git baseline before PTO skin work` |
| 上游 HEAD（对比基准） | `cd30f22bb4eb86d41eeeed973aa5565162202fb4`（2026-01-07，`merge dev into main`） |
| 上游 origin | `https://github.com/DevCloudFE/vue-devui.git`（README.md:68 的 clone 源；package.json 无 `repository` 字段） |
| fork（task.md 引用） | `https://github.com/yinyucheng0601/vue-devui.git` |
| 本地树 vs 上游 | 仅差 `task.md`（1681 行，本地新增），其余 1466 个文件与上游逐字节一致 |

**建立方式**：`git init`（分支 `main`，`git symbolic-ref HEAD refs/heads/main`）+ 注册 `origin`/`fork` 两个 remote + 对当前工作树建立本地基线 commit。

**历史同步说明**：上游以 `--depth 1` 浅抓取（`git fetch --depth 1 origin main`）用于树对比，未做全量历史同步。如需全量历史：`git fetch --unshallow origin`。

### 0.2 pto-design-system（Token 源仓库）

| 项 | 值 |
| --- | --- |
| HEAD commit | `f678b425a02932811335edb1aebb2af3fa72203c`（2026-08-12，`feat: align 3D traffic flow colors with rank endpoints`） |
| origin | `https://github.com/yinyucheng0601/pto-design-system.git` |
| 工作区状态 | `main` 分支：11 个已跟踪文件有未提交改动（+1745 / −2566）；11 个 untracked 文件/目录；**index 存在 2 个文件的未解决冲突残留**（`patterns/model-parallel-rank-deck/pattern.js`、`patterns/patterns.json`，stage 1/2/3 条目） |

**处理方式：记录基线，未 commit、未改动该仓库**。

原因：index 冲突残留 + 在途工作属于仓库所有者，且当前无进行中的 merge/rebase（MERGE_HEAD / REBASE_HEAD / CHERRY_PICK_HEAD 均不存在），直接 commit 会误固化他人未完成的工作。工作区文件本身无冲突标记（`<<<<<<<` 计数为 0），故以快照方式记录：

| 快照产物 | 位置 |
| --- | --- |
| 工作区改动 diff（HEAD → 工作区，204752 字节） | `audit/pto-design-system-baseline.diff` |
| untracked 清单 | `audit/pto-design-system-baseline-untracked.txt` |
| HEAD 信息（hash / 时间 / 标题） | `audit/pto-head.txt` |

**后续引用 tokens 的可复现基准** = HEAD `f678b42` + `audit/pto-design-system-baseline.diff`。
若仓库所有者后续解决冲突并提交，更新本节记录即可；本仓库（vue-devui-dev）不应成为 PTO 在途工作的存储地。

### 0.3 基线注意事项

- vue-devui-dev 是独立初始化（非 clone），`origin/main` 仅为浅层对比引用，**不要**直接 `git pull origin main` 覆盖本地分支（本地 `main` 是基线 commit，无共同历史，需要 rebase/merge 策略时先确认）。
- `docs/pto-skin/audit/` 下保存的是 PTO 工作区快照，属只读参考物；对 PTO 的任何写操作（commit / checkout / reset）都应先在 PTO 仓库内与所有者确认。
- 后续 Phase 0 Variable Inventory 生成的完整变量清单（142 个 `devui-*` + `$devui-size-*` 使用清单）将落在 §8。

---

## 1. Vue DevUI theme architecture

### 1.1 Runtime theme path

- `packages/devui-theme/src/theme/theme-data.ts` 定义基础 Light/Dark/Green 主题；`theme-collection/extend-theme.ts` 通过展开完整主题数据实现 Infinity、Provence、Sweet、Deep 等扩展主题。
- `Theme` 是主题元数据与扁平 `data` 字典的容器。PTO 沿用 `new Theme({ data: { ...base.data, ...overrides } })`，未建立平行主题系统。
- `ThemeServiceInit()` 在全局 context 注册 theme collection 与单例 service；`ThemeService.applyTheme()` 把 `data` 序列化到 `#devuiThemeVariables` 的 `:root` CSS custom properties，同时在 `body` 和 style 元素写入 `ui-theme=<theme-id>`。
- `extraData.cssVariables` / `appendClasses` 是兼容扩展点；PTO 的 Light/Dark scope 已可由 `ui-theme` 完成，因此 MVP 不使用额外 class。

### 1.2 Component and docs path

- 组件 SCSS 大量通过 `@devui/theme/styles-var/devui-var.scss` 读取 `var(--devui-*)` 包装变量；颜色、边框、阴影、字体和 z-index 可在运行时换肤。
- `$devui-size-sm/md/lg` 是 Sass 编译期常量，组件也存在直接写死的 px 尺寸，不能由 ThemeService 改变。
- Docs 使用 VitePress 0.20.1；组件 demo 由 Markdown/Vue SFC 和全局 DevUI 组件注册构成。PTO Gallery 使用独立 `customLayout` 单页，不修改官网 nav/sidebar。
- 可用构建入口：theme 包 `build:theme`；docs 的 `generate:theme` + VitePress。全站 SSR 当前受既有 `echarts/zrender` 的 `window is not defined` 阻断，见 §6。

## 2. PTO token architecture

审计来源为 `/Users/yin/pto-design-system` 的 `SKILL.md`、`references/DESIGN.md`、`tokens/foundation.css`、`tokens/semantic.css`、`tokens/components.css`、`css/style.css`、preview 与 patterns；可复现版本见 §0.2。

- **Foundation**：字体、字号、字重、间距、圆角、阴影、动效、控制高度、固定色与 z-index。
- **Semantic**：background/surface 层级、foreground 层级、border、hover/pressed/selected/focus/disabled；Light/Dark 在语义层切换。
- **Component**：仅保留稳定且可复用的组件别名；单组件几何不回灌共享 token。
- PTO 当前以 dark-first 工具界面为主要证据，但本 Skin 同时实现 Light。状态背景沿用透明语义色；部分由 `color-mix()` 生成。
- Vue DevUI 只复制所需 token 值与规则，不直接导入 PTO 整套 CSS，避免 pattern/demo selector 泄漏到产品组件。

## 3. 可以直接映射的部分

下列语义可由 `Theme.data` 直接映射，且无需修改组件 DOM：

| PTO role | DevUI role | MVP result |
| --- | --- | --- |
| app/surface hierarchy | `global-bg`, `base-bg`, `block`, `area`, overlay backgrounds | mapped |
| foreground hierarchy | `text`, `text-weak`, `aide-text`, `placeholder`, disabled text | mapped |
| border and form state | `line`, `dividing-line`, `form-control-line*` | mapped |
| brand/status | `brand*`, `primary*`, danger/warning/success/info | mapped |
| list state | `list-item-*`, range hover, label background | mapped |
| typography | body/title sizes, weights, line height | mapped |
| radius/shadow/motion | matching DevUI foundation variables | mapped |
| overlay stack | dropdown/pop-up/modal/full-page z-index | mapped |

完整映射实现位于 `packages/devui-theme/src/theme-collection/pto-theme/pto-theme-map.ts`。PTO Theme 在完整 DevUI base 之上覆盖 126 个变量；不在 MVP 内的变量继续继承原主题，不会消失。

## 4. 需要 CSS override 的部分

统一 override 文件为 `pto-skin.css`，所有 selector 都以 `body[ui-theme='pto-light-theme']` 或 `body[ui-theme='pto-dark-theme']` 为祖先。

| Problem | Why theme data is insufficient | MVP resolution |
| --- | --- | --- |
| Button 30/36/42px 与 PTO solid/secondary/ghost 形式 | Sass size + DevUI variant 语义不同 | scoped geometry and variant rules |
| Input 30/34/42px、3px focus ring、autofill | Sass/hard-coded heights and native pseudo states | scoped state selectors |
| Checkbox 16px、check/indeterminate glyph | 14px geometry and internal pseudo element | scoped internal selectors |
| neutral segmented Tabs | DevUI active indicator/brand text structure | scoped `options`/slider/nav styles |
| Select trigger + teleported menu | trigger size + overlay geometry cross component boundary | body theme scope covers both trigger and overlay |
| Modal spacing/radius/backdrop | component px values; no dedicated PTO backdrop token | scoped modal/overlay rules; backdrop remains derived |
| Table 36px rows, selected/empty hierarchy | padding/line-height are component-owned | scoped header/body/empty selectors |

MVP override 未使用全局 `.devui-*` 裸 selector，也未修改 public props/events/slots/keyboard behavior。

## 5. 可能需要修改组件 DOM 的部分

MVP **没有修改任何组件 DOM**。已确认的能力边界如下，留给后续正式化评估：

- Select 没有独立 public `error` prop；真实产品应由 DevUI FormItem validation 驱动内部 error class。Gallery 的 Error specimen 仅用 wrapper 展示视觉状态，不新增伪 API。
- Table 没有通用 selected-row class API；MVP 用行内 active checkbox 的 `:has()` 呈现选中背景。若产品存在无 checkbox 的 selection，需要新增官方 row-class/state hook，而不是继续叠 selector。
- Modal backdrop 没有独立语义 token；当前为 `GRAMMAR_DERIVED + SHADCN_REFERENCE`。设计确认后才应提升为共享 token。
- Teleported overlay 可由 body theme identity 覆盖，当前无需把 scope class 穿透到组件；若未来出现 iframe/shadow-root portal，需扩展 theme propagation。

## 6. 风险

- **Source completeness**：PTO 对 Tabs/Select/Checkbox/Modal 的完整 component spec 不齐，当前分别使用 pattern、shadcn 视觉参考与 grammar 推导；设计师可能要求 revision。
- **Selector durability**：override 依赖 DevUI 当前内部 class/DOM；升级 Vue DevUI 时必须对 7 个组件做视觉回归。
- **Density architecture**：Sass size 与硬编码 px 普遍存在；规模化后重复 override 可能促使公共 size foundation CSS-variable 化，但需先审计 Sass arithmetic。
- **Modern CSS**：`color-mix()` 与 `:has()` 被 MVP 使用；未给出正式产品 WebView baseline 前不能声明 production compatible。
- **Theme transition**：ThemeService 每次切换临时给 `*` 注入颜色 transition，复杂数据页可能有切换性能成本。
- **Build baseline**：theme bundle 成功；VitePress client/server bundles 成功，但全站 prerender 在既有 `echarts@5.3.3`/zrender 检测阶段访问 `window` 而失败。该失败发生在通用临时 app import，不由 PTO SFC 引入。
- **PTO source dirty state**：token 来源包含未提交 patch 与 index 冲突快照；源仓库整理提交后应重新核对映射。

## 7. 推荐实现结构

采用现有 monorepo 内聚方案，而非新增 `packages/pto-skin` 包：

```text
packages/devui-theme/src/theme-collection/pto-theme/
├── index.ts
├── pto-light-theme.ts
├── pto-dark-theme.ts
├── pto-theme-map.ts
├── pto-skin.css
└── README.md

packages/devui-vue/docs/pto-skin/
├── index.md
├── PtoSkinGallery.vue
└── gallery.css

docs/pto-skin/
├── PTO_SKIN_AUDIT.md
├── PTO_SKIN_DESIGN.md
└── PTO_SKIN_COMPONENTS.md
```

理由：Theme/ThemeService 属于 `devui-theme` 的既有职责，override 与主题 id 强绑定；Gallery 属于 docs 验收资产。该结构保持主题、组件视觉与 QA 页面解耦，同时不引入新的发布包和版本边界。

## 8. DevUI Theme Variable Inventory

Inventory 口径：`devuiLightTheme.data` 的 141 个键，加 `devuiInitialThemeData` 独有的 `devui-nav-expand-bg`，共 **142**。状态含义：`mapped` = PTO core/MVP 已显式映射；`candidate` = 保留 base 值，待对应组件进入 Phase 2；`unused-in-MVP` = 明确不被本轮使用；当前没有 `unknown`。

汇总：**126 mapped / 13 candidate / 3 unused-in-MVP / 0 unknown**。

| Variable | Status |
| --- | --- |
| `devui-global-bg` | mapped |
| `devui-glass-morphism-bg` | mapped |
| `devui-global-bg-normal` | mapped |
| `devui-base-bg` | mapped |
| `devui-base-bg-dark` | mapped |
| `devui-brand` | mapped |
| `devui-brand-foil` | mapped |
| `devui-brand-hover` | mapped |
| `devui-brand-active` | mapped |
| `devui-brand-active-focus` | mapped |
| `devui-contrast` | mapped |
| `devui-text` | mapped |
| `devui-text-weak` | mapped |
| `devui-aide-text` | mapped |
| `devui-aide-text-hover` | mapped |
| `devui-aide-text-stress` | mapped |
| `devui-placeholder` | mapped |
| `devui-light-text` | mapped |
| `devui-dark-text` | mapped |
| `devui-link` | mapped |
| `devui-link-active` | mapped |
| `devui-link-light` | mapped |
| `devui-link-light-active` | mapped |
| `devui-line` | mapped |
| `devui-dividing-line` | mapped |
| `devui-block` | mapped |
| `devui-area` | mapped |
| `devui-danger` | mapped |
| `devui-warning` | mapped |
| `devui-waiting` | mapped |
| `devui-success` | mapped |
| `devui-info` | mapped |
| `devui-initial` | mapped |
| `devui-unavailable` | mapped |
| `devui-shadow` | mapped |
| `devui-light-shadow` | mapped |
| `devui-connected-overlay-shadow` | mapped |
| `devui-feedback-overlay-shadow` | mapped |
| `devui-icon-text` | mapped |
| `devui-icon-bg` | mapped |
| `devui-icon-fill` | mapped |
| `devui-icon-fill-weak` | mapped |
| `devui-icon-fill-hover` | mapped |
| `devui-icon-fill-active` | mapped |
| `devui-icon-fill-active-hover` | mapped |
| `devui-shape-icon-fill` | mapped |
| `devui-shape-icon-fill-active` | mapped |
| `devui-shape-icon-fill-hover` | mapped |
| `devui-shape-icon-fill-disabled` | mapped |
| `devui-form-control-line` | mapped |
| `devui-form-control-bg` | mapped |
| `devui-form-control-line-hover` | mapped |
| `devui-form-control-line-active` | mapped |
| `devui-form-control-interactive-outline` | mapped |
| `devui-form-control-line-active-hover` | mapped |
| `devui-list-item-active-bg` | mapped |
| `devui-list-item-active-text` | mapped |
| `devui-list-item-active-hover-bg` | mapped |
| `devui-list-item-hover-bg` | mapped |
| `devui-list-item-hover-text` | mapped |
| `devui-list-item-selected-bg` | mapped |
| `devui-list-item-strip-bg` | mapped |
| `devui-disabled-bg` | mapped |
| `devui-disabled-line` | mapped |
| `devui-disabled-text` | mapped |
| `devui-primary-disabled` | mapped |
| `devui-icon-fill-active-disabled` | mapped |
| `devui-label-bg` | mapped |
| `devui-connected-overlay-bg` | mapped |
| `devui-connected-overlay-line` | mapped |
| `devui-fullscreen-overlay-bg` | mapped |
| `devui-feedback-overlay-bg` | mapped |
| `devui-feedback-overlay-text` | mapped |
| `devui-embed-search-bg` | mapped |
| `devui-embed-search-bg-hover` | mapped |
| `devui-float-block-shadow` | candidate |
| `devui-highlight-overlay` | candidate |
| `devui-range-item-hover-bg` | mapped |
| `devui-primary` | mapped |
| `devui-primary-hover` | mapped |
| `devui-primary-active` | mapped |
| `devui-contrast-hover` | mapped |
| `devui-contrast-active` | mapped |
| `devui-danger-line` | mapped |
| `devui-danger-bg` | mapped |
| `devui-warning-line` | mapped |
| `devui-warning-bg` | mapped |
| `devui-info-line` | mapped |
| `devui-info-bg` | mapped |
| `devui-success-line` | mapped |
| `devui-success-bg` | mapped |
| `devui-primary-line` | mapped |
| `devui-primary-bg` | mapped |
| `devui-default-line` | mapped |
| `devui-default-bg` | mapped |
| `devui-font-size` | mapped |
| `devui-font-size-card-title` | mapped |
| `devui-font-size-page-title` | mapped |
| `devui-font-size-modal-title` | mapped |
| `devui-font-size-price` | unused-in-MVP |
| `devui-font-size-data-overview` | unused-in-MVP |
| `devui-font-size-icon` | unused-in-MVP |
| `devui-font-size-sm` | mapped |
| `devui-font-size-md` | mapped |
| `devui-font-size-lg` | mapped |
| `devui-font-title-weight` | mapped |
| `devui-font-content-weight` | mapped |
| `devui-line-height-base` | mapped |
| `devui-border-radius` | mapped |
| `devui-border-radius-feedback` | mapped |
| `devui-border-radius-card` | mapped |
| `devui-border-radius-full` | mapped |
| `devui-shadow-length-base` | mapped |
| `devui-shadow-length-slide-left` | candidate |
| `devui-shadow-length-slide-right` | candidate |
| `devui-shadow-length-connected-overlay` | mapped |
| `devui-shadow-length-hover` | mapped |
| `devui-shadow-length-feedback-overlay` | mapped |
| `devui-shadow-length-fullscreen-overlay` | mapped |
| `devui-animation-ease-in-smooth` | mapped |
| `devui-animation-duration-slow` | mapped |
| `devui-animation-duration-base` | mapped |
| `devui-animation-duration-fast` | mapped |
| `devui-animation-ease-in` | mapped |
| `devui-animation-ease-out` | mapped |
| `devui-animation-ease-in-out` | mapped |
| `devui-animation-ease-in-out-smooth` | mapped |
| `devui-animation-linear` | candidate |
| `devui-z-index-full-page-overlay` | mapped |
| `devui-z-index-pop-up` | mapped |
| `devui-z-index-dropdown` | mapped |
| `devui-z-index-modal` | mapped |
| `devui-z-index-drawer` | candidate |
| `devui-z-index-framework` | candidate |
| `devui-menu-item` | candidate |
| `devui-menu-item-sub` | candidate |
| `devui-menu-item-hover` | candidate |
| `devui-menu-disabled` | candidate |
| `devui-icon-active-color` | candidate |
| `devui-gray-form-control-bg` | mapped |
| `devui-gray-form-control-hover-bg` | mapped |
| `devui-nav-expand-bg` | candidate |

### 8.1 Sass size inventory

`$devui-size-sm/md/lg = 24/32/40px`。在 `packages/devui-vue/devui` 中共 **12 个文件、52 处引用**：

1. `auto-complete/src/auto-complete.scss`
2. `button/src/button.scss`
3. `checkbox/src/checkbox-button.scss`
4. `checkbox/src/checkbox.scss`
5. `editable-select/src/editable-select.scss`
6. `input/src/input.scss`
7. `radio/src/radio-button.scss`
8. `radio/src/radio.scss`
9. `search/src/search.scss`
10. `select/src/select.scss`
11. `styles-var/private/_size.scss`（定义）
12. `switch/src/switch.scss`

MVP 直接受影响：Button、Input、Checkbox、Select。Tabs、Modal、Table 不引用 `$devui-size-*`，但各自存在 px 几何。

### 8.2 MVP hard-coded size inventory

| Component | Existing hard-coded evidence | PTO target |
| --- | --- | --- |
| Button | 24/32/40px heights, 56/64/72px min-width, icon widths | 30/36/42px |
| Input | default Sass 32px; small 26px; large 46px | 30/34/42px |
| Checkbox | 14px box,部分模式 16px/28px | 16px box |
| Tabs | 26/28/30px line heights, 16px horizontal padding, 2px indicator | 36px list / 30px tab |
| Select | 24/32/40px trigger, 28px arrow, 36px option min-height | 34px trigger / 32px option |
| Modal | 300px default width, 46px header, 20/32px paddings | responsive width, PTO 16/20/24 spacing |
| Table | 36px header line-height, multiple 7–16px cell paddings, 24/32px body line heights | 36px header/row |

结论：MVP 继续使用 `--pto-control-*` 与 scoped override；不修改 `_size.scss`。Phase 2 只有在多个新增组件重复相同 override 且确认无 Sass arithmetic/comparison 风险后，才评估 CSS-variable 化。

## 9. Browser Compatibility

### MVP baseline

- 验收目标：本机当前 Chromium 内核浏览器，Gallery 的 Light/Dark、交互、Select portal、Modal overlay 和 Table states 均需实际 smoke test。
- CSS custom properties 是主题运行机制的硬依赖；不支持它们的浏览器不在范围内。
- `color-mix()` 用于状态浅色背景，`:has()` 用于 MVP Table selection，`backdrop-filter` **未进入** Light/Dark MVP（Glass 明确延期）。
- 本次执行中开发服务 `/pto-skin/` 返回 200，SFC 定向 typecheck 通过；运行环境未暴露可连接的内置浏览器实例，因此截图、主题点击、Select portal 与 Modal 的最终交互式 smoke test 留在 Designer QA 阶段执行，未被虚假标记为通过。

### Production gate

正式产品浏览器/WebView 的最低版本清单尚未提供，因此当前结论是 **MVP-compatible, production baseline pending**。进入 production 前必须：

1. 收集桌面浏览器与内嵌 WebView 版本矩阵；
2. 对 `color-mix()`、`:has()` 和 custom properties 做真实运行验证；
3. 不支持 `color-mix()` 时提供预计算 rgba fallback；
4. 不支持 `:has()` 时由 Table selection API 输出稳定 class，而不是牺牲 selected state；
5. Glass 阶段再单独评估 `backdrop-filter`、透明 surface 与性能。
