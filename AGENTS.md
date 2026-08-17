# AGENTS.md — PTO Skin for Vue DevUI

本文件是仓库内所有 AI 编码代理（Codex / Claude Code / 其他 Agent）的入口。
开始任何 PTO Skin 工作前，先按顺序阅读：

## 必读顺序

1. `task.md` — PTO Skin 迁移 Playbook（**唯一权威执行依据**）
2. `docs/pto-skin/PTO_SKIN_DESIGN.md` — PTO 视觉语法（Visual Grammar）
3. `docs/pto-skin/PTO_SKIN_AUDIT.md` — Repo Audit 与 token 映射
4. `docs/pto-skin/PTO_SKIN_COMPONENTS.md` — 组件实现状态与参考实例
5. `task.md` §33 执行日志 — 已完成批次与可用参考实现

## 执行规则

- 按 `task.md` §30 通用执行顺序工作；组件批次取自 §22 Agent 分组，每批 5-10 个组件。
- 每个组件按 §25 标准任务模板处理，覆盖 §12 State Matrix，Light / Dark 双主题都要验证。
- 视觉来源优先级（§2）：PTO spec → PTO pattern → shadcn 参考 → Grammar 推导，禁止自行重新设计。
- 实现只允许标记 `READY FOR DESIGN QA`，**严禁自宣 `APPROVED`**（§27）；验收由设计师在 Gallery 人工完成。
- 一次 commit 只包含一个组件或一个紧密相关组件组（§26），便于独立 Review。
- 批次完成后，在 `task.md` §33 执行日志追加一行（日期 / 开发者 / 交付内容 / 提交 / 验收状态）。

## 铁律

- 不重新实现 Vue DevUI 组件（§1.1）：不改 Public API / Props / Events / Slots / 键盘与无障碍行为。
- 视觉实现优先序：Theme token → scoped override → 才考虑 DOM / API 变更（§8、§10）。
- 不破坏 DevUI 现有主题（Isolation，§19）。
- 遇到必须 DOM hack 才能达到的视觉目标，记录问题并上报，不要堆 CSS patch（§29）。
