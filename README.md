<p align="center">
  <strong><a href="https://yinyucheng0601.github.io/vue-devui/pto-skin/">在线查看 PTO Skin Gallery</a></strong>
</p>

# PTO Skin for Vue DevUI

PTO Skin 是 Vue DevUI 的正式产品视觉皮肤：保留 Vue DevUI 已有的 Public API、交互、键盘行为和无障碍能力，通过 Theme Token 与作用域样式，将 [PTO Design System](https://github.com/yinyucheng0601/pto-design-system) 的视觉语言逐步迁移到 55 个 Vue DevUI 组件。

这不是一套新的组件库，也不会用 shadcn-vue 替换 Vue DevUI。PTO Design System 是设计规范源，Vue DevUI 仍是组件行为与工程实现的唯一载体。

## 当前进展

**7 / 55 个组件已完成设计验收（12.7%）**

| 状态 | 组件 |
| --- | --- |
| `APPROVED` | Button、Input、Checkbox、Tabs、Select、Modal、Table |
| 待迁移 | 其余 48 个 Vue DevUI 组件 |

PTO Light、PTO Dark、Token Mapping、作用域 Override 基础设施、Gallery，以及 Form / Data Tool 组合场景均已完成。本页的进度分子只统计设计师明确标记为 `APPROVED` 的组件，不把主题、基础设施或组合场景计入组件数量。

- [在线 Gallery](https://yinyucheng0601.github.io/vue-devui/pto-skin/)
- [完整迁移任务与 Phase 定义](task.md)
- [视觉规范](docs/pto-skin/PTO_SKIN_DESIGN.md)
- [仓库与 Token Mapping 审计](docs/pto-skin/PTO_SKIN_AUDIT.md)
- [组件状态与验收矩阵](docs/pto-skin/PTO_SKIN_COMPONENTS.md)

## 设计原则

- **DevUI 行为优先：**复用原组件，不改变 Props、Events、Slots、键盘交互、焦点行为、无障碍语义和业务逻辑。
- **Token 驱动：**颜色、字体、间距、圆角、密度、表面、阴影和状态优先通过 Light / Dark Theme Token 表达。
- **作用域隔离：**组件级补充样式只能位于 `pto-light-theme` / `pto-dark-theme` scope 内，不能影响 DevUI 默认主题。
- **视觉决策可追溯：**每个组件都必须标明来自 PTO 规范、PTO Pattern、shadcn 参考或 Visual Grammar 推导。
- **先验收再扩展：**组件必须在 Gallery 中覆盖 variants、states、组合场景与明暗主题，再进入设计验收。
- **系统先行：**如果发现 PTO Design System 缺少可复用规则，先走 preview 与设计确认，再回填共享 token / pattern；不在业务组件里长期堆积私有视觉规则。

## 视觉来源优先级

迁移时按以下顺序寻找依据，前一层已有答案时不重新设计：

1. `PTO_SPEC`：`pto-design-system/SKILL.md`、`references/DESIGN.md`、`tokens/` 与 `css/style.css`。
2. `PTO_PATTERN`：`patterns/patterns.json` 及匹配的 `patterns/<pattern-id>/pattern.json`、预览和实现。
3. `SHADCN_REFERENCE`：仅作为缺失基础组件规范时的视觉参考，不替换 Vue DevUI 组件。
4. `GRAMMAR_DERIVED`：前三层没有完整答案时，根据已确认的 PTO Visual Grammar 推导，并等待设计验收。

PTO 源仓库的 CSS 不会整包导入本项目。迁移只提取当前组件需要的视觉语义并映射到 DevUI Theme，从而避免 Pattern、Demo 或页面级 selector 泄漏，也避免形成运行时仓库依赖。

## 迁移架构

```text
pto-design-system
  SKILL / DESIGN / tokens / components / patterns
                    │ 视觉取证
                    ▼
          PTO Visual Grammar
                    │
                    ▼
         PTO → DevUI Token Mapping
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
     PTO Light Theme     PTO Dark Theme
          └─────────┬─────────┘
                    ▼
         Scoped Component Overrides
                    ▼
         原生 Vue DevUI Components
                    ▼
         Gallery → Designer QA
```

Theme 与组件 Override 保持解耦。实现顺序固定为：已有 DevUI 变量 → 共享 `--pto-*` 语义变量 → PTO Theme scope 内的组件 selector → 确有 DOM 限制时才调整组件结构。

## 按 `task.md` 逐步迁移

### 1. 同步并审计两个仓库

将两个仓库放在相邻目录，并在每批迁移开始前记录各自基线：

```text
workspace/
├── pto-design-system/  # 视觉规范源
└── vue-devui/          # Skin 实现仓库
```

先阅读 PTO Design System 的 `SKILL.md`、`references/DESIGN.md`、`references/quick-reference.md`、`tokens/`、`css/style.css` 和 `patterns/patterns.json`；再审计目标 DevUI 组件的 API、DOM、Theme Variables、Portal 行为和硬编码尺寸。审计结论记录到 `PTO_SKIN_AUDIT.md`，不要直接复制某个 Demo 的偶然样式。

### 2. 建立 Visual Grammar 与 Token Mapping

按照 `task.md` Phase 1–2，将 PTO 的 Foundation / Semantic / Component 语义整理进 `PTO_SKIN_DESIGN.md`，再映射到 DevUI Theme。先复用 DevUI 已有变量；无法表达的稳定语义才新增 namespaced `--pto-*` 变量；未进入本批组件范围的变量保留继承或标记为待映射。

### 3. Theme First

按照 Phase 3，先维护 PTO Light / Dark Theme，再写组件 override。核心实现位于：

```text
packages/devui-theme/src/theme-collection/pto-theme/
├── pto-theme-map.ts
├── pto-light-theme.ts
├── pto-dark-theme.ts
└── pto-skin.css
```

默认 DevUI Theme 必须保持不变；Teleport 到 `body` 的 Select、Modal 等浮层也必须正确继承当前 PTO Theme scope。

### 4. 按组件批次迁移

按照 Phase 5–7 以及 `task.md` 后续组件分组，每个组件都执行同一闭环：

1. 从 PTO Spec / Pattern 中取证并标记 Visual Source。
2. 检查 DevUI API、DOM 与现有 Theme Variables，列出完整 State Matrix。
3. 优先完成 Token Mapping，再增加最小范围的 scoped override。
4. 在 Gallery 中展示 variants、sizes、default、hover、pressed、focus、disabled、error、loading、empty、long text 等适用状态。
5. 同时验证 PTO Light / Dark，以及与其他组件组成的真实工作台场景。
6. 运行定向 lint、typecheck、build 和浏览器 smoke test。
7. 工程完成后标记 `READY FOR DESIGN QA`；只有设计师验收后才能改为 `APPROVED` 并计入进度。

### 5. 统一验收并回写状态

Gallery 是设计 QA 工具，不是营销页面。新增组件时同步更新：

- `packages/devui-vue/docs/pto-skin/PtoSkinGallery.vue`：可交互 specimen 与状态矩阵。
- `docs/pto-skin/PTO_SKIN_COMPONENTS.md`：工程状态、视觉来源、限制和 QA 结果。
- `task.md`：对应 Phase / 批次完成情况。
- 本 README：仅在设计师批准后更新 `x / 55`。

## 下一阶段

首批 7 个代表性组件已经跑通完整闭环。后续 48 个组件按 `task.md` 中的 Form Controls、Navigation / Actions、Overlay / Feedback、Data Display、Complex Data、Date / Time、Advanced / Domain 分组推进。共享 Theme Map、`pto-skin.css` 和 Gallery 骨架由单一维护者协调，组件实现可以按组并行，避免多人同时改动共享文件。

## 本地开发

```sh
pnpm install
pnpm --filter vue-devui dev
```

本地 Gallery：`http://127.0.0.1:4179/pto-skin/`

构建 GitHub Pages 版本：

```sh
PTO_PAGES_BASE=/vue-devui/pto-skin/ pnpm --filter vue-devui run build:pto-pages
```

## License

[MIT](LICENSE)
