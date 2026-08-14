# PTO Skin Audit

> 对应 task.md §6（Subtask 0 — Repo Audit）的产出文档。
> 状态：**Audit 进行中** —— Git Baseline（第 0 步）已完成，其余章节待 Subtask 0 填写。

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

待填写（Subtask 0）：theme package 结构、ThemeService / ThemeServiceInit、existing themes、组件 SCSS 引用方式。

## 2. PTO token architecture

待填写（Subtask 0）：foundation / semantic / components 三层 token、dark-first 默认、`color-mix()` 使用情况。

## 3. 可以直接映射的部分

待填写（Subtask 0）。

## 4. 需要 CSS override 的部分

待填写（Subtask 0）：如 `$devui-size-*` 非 var() 常量、组件内硬编码尺寸。

## 5. 可能需要修改组件 DOM 的部分

待填写（Subtask 0）。

## 6. 风险

待填写（Subtask 0）：含 PTO 缺 tabs/select/modal/checkbox 规范、浏览器兼容等。

## 7. 推荐实现结构

待填写（Subtask 0）：`packages/pto-skin` vs devui-theme 内实现，决策标准见 task.md。

## 8. DevUI Theme Variable Inventory

待填写（Subtask 0）：全量 142 个 `devui-*` 变量，每个标注 `mapped` / `candidate` / `unused-in-MVP` / `unknown`；`$devui-size-*`（12 文件 52 处）与组件内硬编码尺寸使用清单。

## 9. Browser Compatibility

待填写（Subtask 0）：`color-mix()` / `backdrop-filter` / CSS custom properties / modern color syntax 的浏览器与 WebView baseline；MVP 以当前开发环境现代浏览器验证，Production 阶段再决定预计算颜色或 fallback。
