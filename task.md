# PTO Skin for Vue DevUI

## 0. 项目背景

我们正在为 Vue DevUI 开发一套新的视觉皮肤：**PTO Skin**。

目标不是重新开发一套组件库，也不是修改 Vue DevUI 的组件能力，而是：

> 保留 Vue DevUI 已有组件的 API、交互逻辑和工程实现，通过 Theme Token + scoped style override 等方式，使正式产品能够呈现 PTO Design System 的视觉语言。

项目涉及两个主要仓库：

* Vue DevUI
  `https://github.com/yinyucheng0601/vue-devui`
  本地路径 yin/vue-devui-dev
* PTO Design System
  `https://github.com/yinyucheng0601/pto-design-system`
  本地路径 yin/pto-design-system

PTO Design System 原本主要用于设计师通过 Codex / Claude Code 等 AI coding 工具生成高保真网页 Demo。

现在需要进一步验证：

> PTO 的视觉语言能否稳定映射到 Vue DevUI，并最终形成一套可以在正式产品中使用、持续维护、多人协作扩展的 PTO Skin。

---

# 1. 本项目最重要的原则

## 1.1 不重新实现 Vue DevUI

Vue DevUI 是正式产品的基础组件库。

PTO Skin 只负责：

* Color
* Typography
* Radius
* Border
* Shadow
* Spacing
* Density
* Surface
* Hover
* Pressed
* Selected
* Focus
* Disabled
* Error / Warning / Success
* Overlay
* Component appearance

原则上不要改变：

* Vue DevUI Public API
* Props
* Events
* Slots
* Keyboard behavior
* Focus behavior
* Accessibility behavior
* Component business logic

除非现有 DOM 结构确实无法实现视觉目标，否则不要为了皮肤重构组件。

---

# 2. PTO Skin 的视觉来源优先级

PTO Design System 当前并不要求先补齐所有组件规范。

Codex 在判断一个组件应该长什么样时，按照以下优先级执行：

### Priority 1 — PTO 已有明确规范

优先读取：

* `SKILL.md`
* `DESIGN.md`
* `tokens/`
* `css/style.css`
* `references/`
* `patterns/`
* `design-system-preview.html`

已有 PTO 规则时，不自行重新设计。

---

### Priority 2 — PTO Demo / Pattern 已经出现类似组件

如果 PTO token 中没有完整 component spec，但现有 Demo / Pattern 中已经存在相似 UI，则从这些页面提取视觉规则。

例如：

* toolbar
* tabs
* panel
* inspector
* menu
* floating controls
* badge
* input
* container

不要机械复制单个页面中的偶然样式，需要抽象出共性规则。

---

### Priority 3 — shadcn / shadcn-vue 作为视觉 fallback

PTO 本身的视觉语言部分参考了 shadcn。

当 PTO 没有定义某个基础组件时，可以参考 shadcn / shadcn-vue 对应组件的视觉形式，例如：

* Dialog
* Popover
* Tooltip
* Checkbox
* Radio
* Dropdown
* Select
* Tabs
* Sheet
* Skeleton

参考内容包括：

* hierarchy
* spacing
* radius
* border
* background
* hover
* focus
* selected
* disabled
* shadow
* overlay

但：

**不要直接用 shadcn-vue 替换 Vue DevUI。**

shadcn 只承担视觉参考作用。

最终实现仍然必须落在 Vue DevUI 原组件上。

---

### Priority 4 — 根据 PTO Visual Grammar 推导

如果 PTO 和 shadcn 都没有明确答案，则根据 PTO Foundation / Semantic Token 推导。

不要为了一个缺失组件暂停整个项目。

---

# 3. PTO Skin 的目标架构

目标形成以下架构：

```text
PTO Design System
        │
        │ visual source
        ↓
PTO Visual Grammar
        │
        ├── Foundation
        ├── Semantic Token
        ├── Component Rules
        └── shadcn fallback
        │
        ↓
PTO → DevUI Token Mapping
        │
        ↓
PTO DevUI Theme
        │
        ↓
Scoped Component Overrides
        │
        ↓
Vue DevUI Components
        │
        ↓
PTO Skin Gallery
        │
        ↓
Designer Visual QA
```

Theme 和组件 override 必须尽量解耦。

---

# 4. 迁移范围与批次划分

## 非常重要

**不要一次性改造全部 Vue DevUI 组件。**

PTO Skin 的迁移由设计师主导、按批次推进，目标是：

> 每个批次跑通完整闭环（实现 → Gallery → 设计师验收），并持续沉淀可以交给其他开发者 / Codex Agent 批量扩展的标准方法。

### Foundation（一次性基础，先行完成）

* PTO Light Theme
* PTO Dark Theme
* PTO → DevUI token mapping
* Component override 基础机制
* PTO Skin Gallery 骨架

### 组件批次（Component Batch）

批次 = §22 Agent 分组中的一个组，每批 5-10 个组件。

每一批的流程完全一致（详见 §11 与 §30）：

```text
取一批组件（§22 分组）
→ 逐个实现（组件 → Gallery → 自检）
→ READY FOR DESIGN QA
→ 设计师验收
→ 更新 §33 执行日志
→ 下一批
```

首批 7 个组件（Button / Input / Checkbox / Tabs / Select / Modal / Table）已于 2026-08-17
完成并全部 APPROVED，是后续所有批次的参考闭环（详见 §33 日志与 `PTO_SKIN_COMPONENTS.md`）。

不要在本批之外顺手扩展其他组件，除非它们是完成本批组件的必要依赖。

---

# 5. 组件形态与验证要点

任何一个组件进入实现前，先判断它属于哪种形态，并对照该形态的验证要点检查实现。

首批 7 个组件分别验证了以下 7 种形态，是后续同类组件的参考实例（对应关系见 §24）。

### 形态 A — 品牌基础动作（参考实例：Button）

验证：

* brand color
* radius
* height
* typography
* hover
* pressed
* disabled
* focus
* variants

属于最基础的 Skin 验证。同类：Pagination（按钮部分）、Dropdown（trigger 部分）等。

---

### 形态 B — 表单控件（参考实例：Input）

验证：

* form control
* border
* background
* placeholder
* focus ring
* disabled
* error
* sizing

同类：Textarea、Input Number、Radio、Switch、Slider 等。

---

### 形态 C — DOM 形态控制（参考实例：Checkbox）

验证：

* DevUI DOM 对自定义视觉形态的控制能力
* checked
* unchecked
* hover
* focus
* disabled

同类：Radio、Switch、Tag Input 等需要改变原生形态的控件。

---

### 形态 D — PTO / shadcn 身份样板（参考实例：Tabs）

这是非常重要的视觉样板。

PTO 的 Tabs 风格接近 shadcn，应优先验证：

> 一个明显具有 PTO / shadcn 视觉特征的组件，是否可以稳定映射到 DevUI。

同类：Menu、Breadcrumb、Steps、Segmented 等带「选中标识」的导航类组件。

---

### 形态 E — 浮层组合（参考实例：Select）

验证复杂度更高的组件：

```text
Trigger
+
Dropdown
+
Option
+
Selected
+
Hover
+
Disabled
+
Overlay
```

用于验证 Skin 是否可以跨浮层（teleport / portal）正常工作。

同类：Dropdown、Cascader、Tree Select、Auto Complete、DatePicker 等带弹出层的组件。

---

### 形态 F — Visual Grammar 衍生新组件（参考实例：Modal）

PTO 未必存在完整 Modal spec。

因此 Modal 用来验证：

> PTO Visual Grammar + shadcn fallback 是否足以生成一个符合 PTO 风格的新组件。

重点观察：

* overlay
* surface
* radius
* shadow
* title
* body
* footer
* close
* spacing

同类：Drawer、Popover、Tooltip、Notification 等 PTO 没有完整 spec 的浮层 / 反馈组件。

---

### 形态 G — 高密度生产数据（参考实例：Table）

用于验证企业产品中最重要的一类高密度组件：

* header
* row
* border
* hover
* selected
* typography
* density
* empty state

同时验证 PTO Skin 是否只适合「漂亮 Demo」，还是可以支撑真实生产工具型界面。

同类：Data Grid、Tree、Timeline、List 等数据展示类组件。

---

# 6. Subtask 0 — Repo Audit

在修改任何代码之前先完成 Repo Audit。

### Git Baseline（Audit 第 0 步）

* `vue-devui-dev` 当前无 `.git`（本地拷贝），先 `git clone` / `git init` 建立基线；以实际 clone 源为准（`package.json` repository 指向 `DevCloudFE/vue-devui`，task 引用 `yinyucheng0601/vue-devui`）。
* `pto-design-system` 当前 `main` 分支有未提交改动，先 commit 或记录基线 commit，保证后续引用的 tokens 可复现。
* 将两个仓库的基线 commit 记录到 `PTO_SKIN_AUDIT.md`。

检查：

### Vue DevUI

重点确认：

* theme package 结构
* theme variable 定义位置
* ThemeService
* ThemeServiceInit
* existing themes
* component styles
* VitePress docs
* component demo architecture
* build scripts

不要假设路径，先根据当前仓库真实代码确认。

---

### PTO Design System

阅读：

```text
SKILL.md
DESIGN.md
tokens/
css/style.css
references/
design-system-preview.html
patterns/
```

重点提取：

* color
* surface
* typography
* radius
* shadow
* spacing
* density
* control height
* border
* interaction state

---

## Audit 输出

创建：

```text
docs/pto-skin/PTO_SKIN_AUDIT.md
```

至少记录：

```text
1. Vue DevUI theme architecture
2. PTO token architecture
3. 可以直接映射的部分
4. 需要 CSS override 的部分
5. 可能需要修改组件 DOM 的部分
6. 风险
7. 推荐实现结构
8. DevUI Theme Variable Inventory：全量列出 142 个 `devui-*` 变量，每个标注
   `mapped` / `candidate` / `unused-in-MVP` / `unknown`；
   同时列出 `$devui-size-*`（12 个文件 52 处）与组件内硬编码尺寸的使用清单
9. Browser Compatibility：正式产品浏览器 / WebView baseline，
   特别记录 `color-mix()` / `backdrop-filter` / CSS custom properties / modern color syntax；
   MVP 以当前开发环境的现代浏览器验证，Production 阶段再决定预计算颜色或 fallback
```

这是后续多人协作的基础资料。

---

# 7. Subtask 1 — 建立 PTO Visual Grammar

不要把 PTO Design System 整套 CSS 直接强耦合进 Vue DevUI。

首先建立一个精简的 Skin Contract。

建议创建：

```text
PTO_SKIN_DESIGN.md
```

它负责回答：

> 一个 Vue DevUI 组件要成为 PTO Skin，必须遵守什么视觉规则？

至少定义：

## Foundation

### Color

* app background
* surface
* elevated surface
* border
* foreground
* muted foreground
* primary
* destructive
* warning
* success

### Typography

* font family
* body
* label
* title
* caption
* code / monospace

### Radius

例如：

```text
small
medium
large
round
```

### Shadow

例如：

```text
none
control
panel
popover
modal
```

### Spacing

定义基础 spacing scale。

### Density

重点记录：

* control height
* component padding
* row height
* toolbar density

PTO 是工具型 / AI Infra 产品视觉，避免组件尺寸被默认放大成 consumer UI。

### Density / Size 特殊处理（MVP 决策点）

Vue DevUI 部分尺寸是编译期 Sass 变量（`$devui-size-sm/md/lg = 24/32/40px`），
且组件内存在硬编码尺寸（如 Input `--sm: 26px`、`--lg: 46px`），运行时 Theme 无法控制。

因此对 §0 背景中的「Theme Token 控制视觉」修正为：

> 颜色 / surface / border 等主要视觉属性可以通过 Theme Token 控制；
> 尺寸 / density 中存在编译期 Sass 值与组件内硬编码，需要通过 scoped override 或底层变量改造解决。

MVP 阶段**不要预设必须修改 DevUI 全局 size foundation**（`_size.scss`），执行顺序：

1. Audit `$devui-size-*` 及硬编码尺寸在首批组件中的实际使用（已完成，2026-08-17）。
2. 优先使用 PTO scoped override 验证目标尺寸是否可实现（例如 button 36px / input 34px / table 行高 36px）。
3. 建立 PTO semantic size token，例如 `control-height-sm/md/lg`、`table-row-height`。
4. 如果多个组件出现大量重复 override，再评估是否值得将 DevUI 公共 size variable CSS-variable 化。
5. 修改共享 `_size.scss` 前必须确认：
   * 无 Sass arithmetic / comparison 依赖（`var()` 无法参与 SCSS 数值运算）
   * 原 DevUI theme 编译正常
   * 原组件视觉无 regression

MVP 的目标是证明 PTO density 可以实现，不是立即重构 DevUI 的全局 size architecture。

---

# 8. Subtask 2 — PTO → DevUI Token Mapping

创建明确的 mapping。

例如概念上：

```text
PTO surface
→
DevUI global / base background

PTO foreground
→
DevUI text

PTO border
→
DevUI line

PTO primary
→
DevUI brand

PTO control background
→
DevUI form control background
```

实际变量名称必须以 Vue DevUI 当前源码为准。

不要凭空发明现有 DevUI token。

### Inventory 与 Mapping 分离

* **Inventory（全量，Audit 自动生成）**：列出全部 142 个 `devui-*` 变量，
  每个只标注状态：`mapped` / `candidate` / `unused-in-MVP` / `unknown`。
* **Mapping（按批次增量）**：每批组件交付时完成
  1. PTO Foundation / Semantic core mapping
  2. 本批组件实际依赖变量的 mapping
  3. 其余变量保留 `TODO / Unmapped`，随后续批次组件增量补齐。

不要为了完整性阻塞 Proof of Concept。

PTO 主题采用 `new Theme({ data: { ...devuiLightTheme.data, ...PTO 覆盖 } })` 展开结构
（参考 `provenceTheme` 先例），因此显式映射不是技术必需，Mapping 文档只是协作基础资料。

---

建议建立：

```text
pto-theme/
├── pto-light-theme.ts
├── pto-dark-theme.ts
├── pto-theme-map.ts
└── README.md
```

具体目录可以根据现有 repo architecture 调整。

---

# 9. Subtask 3 — Theme First

先完成：

```text
PTO Light
PTO Dark
```

第一阶段不要做 Glass。

Glass 涉及：

* backdrop-filter
* translucent surface
* gradient
* layering

容易干扰我们判断基础 Skin 路线是否成立。

等 Light / Dark 稳定后再考虑。

---

# 10. Subtask 4 — Component Override Architecture

建立统一 override 方法。

优先级：

```text
1. DevUI existing theme variables
        ↓
2. PTO-specific CSS variables
        ↓
3. scoped component override
        ↓
4. component DOM adjustment
```

第 4 层是最后手段。

---

PTO Skin 必须有明确 scope。

优先使用 Vue DevUI ThemeService 已有的 theme identity 作为 PTO override scope：

```text
body[ui-theme='pto-light-theme'] ...
body[ui-theme='pto-dark-theme'] ...
```

`ui-theme` 属性由 `ThemeService.applyTheme()` 自动设置（见 `theme-service.ts` / `key-config.ts`），
不需要再造第二套与 ThemeService 平行的主题状态机制。

不要：

```text
全局覆盖 .devui-button
```

从而破坏其他 DevUI Theme。

`appendClasses`（extraData 机制，现有 `dark-mode` 先例）仅在 `ui-theme` selector 无法满足需求时使用。

---

# 11. Subtask 5 — 按批次实现组件

批次来源：§22 的 Agent 分组。每个批次内部逐个完成组件。

每完成一个组件，同时更新 Gallery。

不要：

> 一个批次全部写完以后才做展示页面。

推荐循环（首批已验证有效）：

```text
组件 1
→ Gallery
→ check

组件 2
→ Gallery
→ check

组件 3
→ Gallery
→ check
...
```

每个组件的完整处理步骤见 §25 标准任务模板。

---

# 12. 每个组件必须覆盖 State Matrix

不要只实现 Default。

例如 Button：

```text
Default
Hover
Pressed
Focus
Disabled
Loading
```

Input：

```text
Empty
Filled
Placeholder
Hover
Focus
Disabled
Read-only
Error
```

Checkbox：

```text
Unchecked
Checked
Indeterminate
Hover
Focus
Disabled
```

Tabs：

```text
Default
Hover
Active
Focus
Disabled
```

Select：

```text
Closed
Hover
Focus
Open
Option hover
Selected
Disabled
Error
Long text
```

Modal：

```text
Default
Long title
Long body
Footer actions
Close
Overlay
```

Table：

```text
Header
Default row
Hover row
Selected row
Dense data
Empty
Long text
```

---

# 13. Subtask 6 — 建立 PTO Skin Gallery

不要从零开发一个类似 shadcn 官网的大型文档系统。

优先复用 Vue DevUI 现有 VitePress docs infrastructure。

建立一个独立：

```text
PTO Skin
```

入口。

建议：

```text
PTO Skin
├── Overview
├── Foundation
├── Button
├── Input
├── Checkbox
├── Tabs
├── Select
├── Modal
└── Table
```

MVP 阶段也允许先做一个单页 Gallery，再逐渐拆分页面。

---

# 14. Gallery 是验收工具，不是营销官网

Gallery 的第一目标是：

> 让设计师快速判断 PTO Skin 是否正确。

Gallery 是长期产品资产：**PTO Skin QA Site**（多人开发结果 → 统一提交 → 设计师验收）。
复用现有 VitePress 技术与 `docs/components` 的 demo 构造模式，但不修改 DevUI 官网 nav。
MVP 允许单页 Gallery 起步。

每个组件 specimen 需展示 Visual Source
（`PTO_SPEC` / `PTO_PATTERN` / `SHADCN_REFERENCE` / `GRAMMAR_DERIVED`），
便于设计师区分「实现偏差」与「视觉推导偏差」。

因此优先实现：

### Theme Switch

```text
PTO Light
PTO Dark
```

### Components

左侧或页面目录展示当前已经完成的组件。

### States

所有状态需要同时可见或可以容易触发。

### Variants

有不同 variant / size 的组件必须展示。

### Combination

除了 isolation specimen，再增加少量组合场景。

---

# 15. Gallery 首页建议

顶部：

```text
PTO × Vue DevUI

Theme
[ Light ] [ Dark ]

Status
Approved: 7 / 55 components
Production coverage: TBD after component inventory
```

README 使用 Vue DevUI 官方公开的 55 个组件作为迁移进度分母；分子只统计设计师明确标记为
`APPROVED` 的组件，不统计 Theme、Gallery、Foundation 或组合场景。若后续 Public / Product-relevant
Component Inventory 调整了正式范围，再同步校准分母和历史进度。

下面：

```text
Foundation

Color
Typography
Radius
Shadow
Control Height
```

然后：

```text
Components
```

---

# 16. 增加两个组合验收场景

完成基础组件后，增加两个简单 scene。

## Scene A — Form

包含：

```text
Modal
Input
Select
Checkbox
Button
```

目的：

检查：

* spacing
* vertical rhythm
* density
* component hierarchy
* modal composition

---

## Scene B — Data Tool

包含：

```text
Tabs
Table
Input / Search
Select
Button
```

模拟真实 AI Infra / Tool 产品。

目的：

检查：

* 高密度工具界面
* table hierarchy
* toolbar
* tabs
* interaction controls

不要做复杂业务逻辑。

---

# 17. Designer QA

设计师会通过 PTO Skin Gallery 人工验收。

因此每个组件需要支持三类状态：

```text
TODO
READY FOR DESIGN QA
APPROVED
```

建议建立：

```text
PTO_SKIN_COMPONENTS.md
```

例如：

| Component | Visual Source                  | Engineering | Design QA | Notes      |
| --------- | ------------------------------ | ----------- | --------- | ---------- |
| Button    | PTO_SPEC                       | Done        | Approved  |            |
| Input     | PTO_SPEC                       | Done        | Pending   | focus ring |
| Tabs      | PTO_PATTERN + SHADCN_REFERENCE | Done        | Approved  |            |
| Checkbox  | SHADCN_REFERENCE               | WIP         | -         |            |
| Select    | GRAMMAR_DERIVED                | WIP         | -         |            |
| Modal     | GRAMMAR_DERIVED + SHADCN_REFERENCE | Done     | Revision  | shadow     |
| Table     | PTO_SPEC                       | TODO        | -         |            |

Visual Source 取值固定为：

```text
PTO_SPEC
PTO_PATTERN
SHADCN_REFERENCE
GRAMMAR_DERIVED
```

允许组合（如 `PTO_PATTERN + SHADCN_REFERENCE`）。
标注来源后，设计师看到某个组件「不像 PTO」时，能区分是「实现错误」还是「视觉推导」，
两类问题需要不同处理方式。

---

# 18. 设计验收关注点

Designer QA 主要判断：

### Visual Identity

是否像 PTO，而不是换了一组颜色的 DevUI。

### Consistency

Button / Input / Select 是否：

* radius 一致
* control height 一致
* border 一致
* typography 一致

### Density

正式产品属于专业工具界面。

避免：

* 组件过高
* padding 过大
* 信息密度过低

### Surface hierarchy

检查：

```text
background
panel
popover
modal
selected
hover
```

之间层级是否清楚。

### Interaction

重点检查：

```text
hover
focus
selected
disabled
error
```

是否仍残留原 DevUI 风格。

---

# 19. 每个批次的完成条件

探索阶段（首批 MVP）已按以下条件闭环完成（2026-08-17，见 §33 日志）。
此后每个批次交付时，只有以下条件同时满足才算完成：

### Theme

* PTO Light 可运行
* PTO Dark 可运行

### Components

本批全部组件完成并进入验收。

### States

本批每个组件的 State Matrix 已覆盖（§12）。

### Gallery

设计师可以在浏览器独立验收本批组件。

### Architecture

Skin 不依赖修改每个业务页面。

### Isolation

PTO Skin 不破坏 DevUI existing themes。

### Documentation

每次交付同步维护：

```text
PTO_SKIN_DESIGN.md
PTO_SKIN_AUDIT.md
PTO_SKIN_COMPONENTS.md
```

### Handoff

其他工程师 / Codex Agent 能根据已 APPROVED 的参考实现独立继续完成新组件。

### Log

本批结果已登记到 §33 执行日志。

---

# 20. 批次 Stop Condition

**每完成一个批次后停止，等设计师验收，再开启下一批。**

不要在同一轮工作中自动连续推进多个批次：

```text
本批完成
→ 直接开始下一批
→ 再下一批
...
```

正确的节奏是：

```text
本批完成
→ READY FOR DESIGN QA
→ Gallery
→ 设计师验收（APPROVED / REVISION REQUIRED）
→ 登记 §33 日志
→ 开启下一批
```

单个批次的目标是：

> 完整闭环 + 可复用的参考实现

而不是：

> 一次性完成全部 PTO Skin。

---

# 21. Phase 2 — 后续规模化改造

MVP 被设计师确认后，进入多人 / 多 Agent 扩展。

Vue DevUI 组件数量较多，因此后续不建议由单 Agent 串行完成。

需要建立组件分组。

---

# 22. 建议的 Agent 分组

## Agent A — Form Controls

负责：

```text
Input Number
Textarea
Radio
Switch
Slider
Tag Input
Auto Complete
Editable Select
```

---

## Agent B — Navigation / Actions

负责：

```text
Dropdown
Menu
Breadcrumb
Pagination
Steps
Anchor
Accordion
Collapse
```

---

## Agent C — Overlay / Feedback

负责：

```text
Tooltip
Popover
Drawer
Alert
Message
Notification
Loading
Progress
Skeleton
```

---

## Agent D — Data Display

负责：

```text
Badge
Tag
Card
Panel
Timeline
Statistic
List
Avatar
```

---

## Agent E — Complex Data Components

负责：

```text
Data Grid
Tree
Tree Select
Transfer
Cascader
```

---

## Agent F — Date / Time

负责：

```text
Date Picker
Date Picker Pro
Time Picker
Time Select
```

---

## Agent G — Advanced / Domain Components

最后处理：

```text
Gantt
Code Editor
Code Review
Git Graph
ECharts
Drag Drop
Upload
etc.
```

---

# 23. 多 Agent 协作原则

## Shared files 不允许多人随意修改

以下内容指定一个 maintainer：

```text
PTO theme core
token mapping
global override entry
VitePress nav
PTO_SKIN_DESIGN.md
```

其他 Agent 默认不能修改这些 shared foundation。

如果需要新增 token：

记录 request，例如：

```text
TOKEN REQUEST

Component:
Tree

Problem:
需要 tree node selected surface

Existing token insufficient because:
...

Proposed semantic token:
...
```

统一由 maintainer 决定。

避免 Agent A：

```text
--pto-selected-bg
```

Agent B：

```text
--pto-selection-background
```

Agent C：

```text
--pto-active-surface
```

造成 token 无限膨胀。

---

# 24. 每个 Agent 的标准输入

每个 Agent 开始任务前必须阅读：

```text
PTO_SKIN_DESIGN.md
PTO_SKIN_AUDIT.md
PTO_SKIN_COMPONENTS.md
```

然后阅读与本批组件同形态的已 APPROVED 参考实现（首批 7 个组件是最初的参考闭环，对应关系见 §5）：

```text
Button   → 形态 A（品牌基础动作）
Input    → 形态 B（表单控件）
Checkbox → 形态 C（DOM 形态控制）
Tabs     → 形态 D（PTO 身份样板）
Select   → 形态 E（浮层组合）
Modal    → 形态 F（Grammar 衍生）
Table    → 形态 G（高密度数据）
```

这些已验收组件是实现参考，新组件优先参考同形态实例。

---

# 25. 每个 Agent 的标准任务模板

每处理一个组件：

```text
1. 阅读现有 Vue DevUI component
2. 检查 DevUI theme variables
3. 检查 PTO 是否已有规范
4. 如果没有，检查 PTO pattern
5. 如果仍没有，参考 shadcn / shadcn-vue
6. 将视觉语义映射到 PTO token
7. 优先 Theme variable
8. 必要时 scoped override
9. 不破坏 API / behavior
10. 添加 Gallery specimen
11. 覆盖 State Matrix
12. 更新 PTO_SKIN_COMPONENTS.md
13. 标记 READY FOR DESIGN QA
```

---

# 26. 每个 Agent 的输出必须可以独立 Review

一次 PR / commit 尽量只包含一个组件或一个紧密相关组件组。

例如：

```text
feat(pto-skin): button
feat(pto-skin): input
feat(pto-skin): tabs
```

避免：

```text
feat(pto-skin): update 25 components
```

因为设计师无法有效逐项验收。

---

# 27. 不允许 Agent 自己宣布“视觉验收通过”

Agent 可以判断：

```text
Engineering Done
```

但不能判断：

```text
Design Approved
```

最终 PTO 风格是否正确，由设计师在 Gallery 中人工判断。

因此标准流程：

```text
Agent Implementation
        ↓
READY FOR DESIGN QA
        ↓
Gallery
        ↓
Designer Review
        ↓
APPROVED
        or
REVISION REQUIRED
```

---

# 28. 后续建议加入 Visual Regression

MVP 可以先人工验收。

当 APPROVED 组件数量开始增加后，建议建立截图 baseline。

例如：

```text
Button / Light
Button / Dark
Tabs / Light
Tabs / Dark
Modal / Light
Modal / Dark
```

后续 PR 自动截图。

目标不是用 pixel diff 判断“设计好不好”，而是防止：

> 修改一个全局 token，意外破坏已经 Approved 的 20 个组件。

Designer Approval 仍然是最终视觉标准。

---

# 29. 代码质量要求

整个 PTO Skin 必须满足：

* 可维护
* scoped
* token-driven
* theme-aware
* light/dark compatible
* 不大量使用 `!important`
* 不在几十个组件中复制同一个 hex color
* 不重复定义 radius
* 不重复定义 shadow
* 不破坏 DevUI 默认 Theme
* 不改变 Public API
* 尽量不 fork component behavior

如果发现必须使用大量 DOM hack 才能达到 PTO 样式，请记录问题，不要继续堆 CSS patch。

---

# 30. 通用执行顺序

请严格按照以下顺序工作。Phase 0-4 是基础，只做一次；Phase 5+ 是组件批次循环，
每批对应 §22 的一个 Agent 分组，重复执行直到全部组件完成：

```text
Phase 0
Repo Audit
（含 Git Baseline + Variable Inventory）

↓

Phase 1
PTO_SKIN_DESIGN.md

↓

Phase 2
PTO → DevUI Token Mapping

↓

Phase 3
PTO Light / Dark Theme

↓

Phase 4
Gallery Skeleton

↓

Phase 5+（组件批次循环，每批重复）

取一批组件（§22 分组）
→ 逐个实现（§25 标准任务模板）
→ Gallery specimen（含 State Matrix + Light/Dark）
→ READY FOR DESIGN QA
→ 设计师验收
→ 更新 §33 执行日志与 PTO_SKIN_COMPONENTS.md
→ 下一批

↓

全部组件完成 → STOP
```

首批执行记录（已完成，2026-08-17，详见 §33 日志）：

```text
Phase 5    Button / Input / Tabs
Phase 6    Checkbox / Select / Modal
Phase 7    Table
Phase 8    Form Scene / Data Tool Scene
Phase 9    更新文档和组件状态
```

---

# 31. 最终交付

全部批次完成后，最终交付至少包括（首批已交付其中全部条目，见 §33 日志）：

```text
PTO Skin Theme
├── PTO Light
└── PTO Dark

Component Skin
├── Button
├── Input
├── Checkbox
├── Tabs
├── Select
├── Modal
└── Table
（后续批次组件按 §33 日志持续追加）

PTO Skin Gallery
├── Foundation
├── Components
├── State Matrix
├── Form Scene
└── Data Tool Scene

Documentation
├── PTO_SKIN_DESIGN.md
├── PTO_SKIN_AUDIT.md
└── PTO_SKIN_COMPONENTS.md
```

---

# 32. 最终需要向我汇报

每个批次完成后，不要只汇报“代码完成”。

请输出：

## 1. 技术路线

说明最终 PTO Skin 如何作用于 Vue DevUI。

## 2. 修改范围

列出主要新增 / 修改文件。

## 3. Theme Mapping

说明 PTO token 如何映射到 DevUI theme。

## 4. Component Strategy

哪些组件只依赖 theme variables。

哪些需要 scoped override。

哪些发现存在 DOM limitation。

## 5. Gallery

提供本地运行方式和验收入口。

## 6. Batch Results

逐项报告本批组件（首批报告了以下 7 个）：

```text
Button
Input
Checkbox
Tabs
Select
Modal
Table
```

## 7. Risks

指出继续扩展到全部 Vue DevUI 时最可能遇到的问题。

## 8. Scale-out Recommendation

根据实际代码，而不是预判，重新建议剩余组件应该如何拆分给多人 / 多 Agent。

---

# 最核心目标

请始终记住：

这次任务不是追求一次性完成 55 个组件。

真正目标是建立：

```text
PTO Visual Grammar
        ↓
可维护的 Vue DevUI Skin architecture
        ↓
一批代表性组件
        ↓
浏览器可视化验收
        ↓
Designer Approval
        ↓
标准化 Agent Workflow
        ↓
多人并行扩展
```

这条链路已在首批验证跑通（2026-08-17，见 §33 日志），后续每个批次都必须走完同一条链路。

---

# 33. 执行日志（Execution Log）

> 每个批次完成并验收后，在此追加一行。Agent 开工前先读本日志，了解已完成批次与可用参考实现。

## 33.1 日志表格

| 日期 | 开发者 | 批次 / 交付内容 | 提交 | 验收 |
| --- | --- | --- | --- | --- |
| 2026-08-17 | yinyucheng | 首批 MVP：PTO Light/Dark Theme、Foundation、Token Mapping、Gallery 骨架、Button、Input、Checkbox、Tabs、Select、Modal、Table、Form Scene、Data Tool Scene、三份文档 | `ace3273b`（+`e3692057`、`68351354`） | DESIGN APPROVED（7 组件 + 2 场景） |

后续批次在此追加。

## 33.2 首批验收结论（2026-08-17）

状态：**DESIGN APPROVED**

组件迁移进度：**7 / 55（12.7%）**

设计师已完成首批组件人工验收，并确认实现质量达到预期：

- Button — APPROVED
- Input — APPROVED
- Checkbox — APPROVED
- Tabs — APPROVED
- Select — APPROVED
- Modal — APPROVED
- Table — APPROVED

已同步验证 PTO Light / Dark、Foundation、组件状态矩阵，以及 Form / Data Tool 组合场景。探索阶段从 `READY FOR DESIGN QA` 正式进入 `APPROVED`，探索阶段 MVP 闭环完成。

## 33.3 交付入口

- 在线 Gallery：`https://yinyucheng0601.github.io/vue-devui/pto-skin/`
- 本地 Gallery：`http://127.0.0.1:4179/pto-skin/`
- PTO 设计规范：`docs/pto-skin/PTO_SKIN_DESIGN.md`
- PTO 映射审计：`docs/pto-skin/PTO_SKIN_AUDIT.md`
- 组件实现状态：`docs/pto-skin/PTO_SKIN_COMPONENTS.md`

GitHub Pages 由 `main` 分支推送触发，PTO Gallery 使用 `/vue-devui/pto-skin/` 生产基路径独立构建；本地 VitePress 开发继续使用 `/`，不依赖 Pages 路径。
