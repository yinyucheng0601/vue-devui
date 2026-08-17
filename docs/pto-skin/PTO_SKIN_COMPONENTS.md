# PTO Skin Component Status

> Engineering scope: PTO Skin MVP for Vue DevUI.
> Design status: all seven components were explicitly **APPROVED** by the designer after reviewing the Gallery on 2026-08-17.

## Status legend

| Status | Meaning |
| --- | --- |
| `TODO` | Engineering has not started. |
| `READY FOR DESIGN QA` | Engineering and automated checks are complete; designer visual approval is pending. |
| `APPROVED` | A designer explicitly accepted the Gallery result. |
| `REVISION REQUIRED` | Designer feedback requires another implementation pass. |

Allowed visual-source labels are `PTO_SPEC`, `PTO_PATTERN`, `SHADCN_REFERENCE`, and `GRAMMAR_DERIVED`. Combined sources keep the same fixed labels.

## MVP matrix

| Component | Visual Source | Engineering | Design QA | Primary implementation | Notes |
| --- | --- | --- | --- | --- | --- |
| Button | `PTO_SPEC` | Done | APPROVED | mapped theme + scoped override | PTO contrast solid action intentionally differs from DevUI brand-primary fill. |
| Input | `PTO_SPEC` | Done | APPROVED | mapped theme + scoped override | Error should be driven by FormItem validation in product use. |
| Checkbox | `PTO_SPEC + SHADCN_REFERENCE` | Done | APPROVED | mapped theme + scoped internal selectors | Existing DOM is sufficient for checked and indeterminate shapes. |
| Tabs | `PTO_PATTERN + SHADCN_REFERENCE` | Done | APPROVED | mapped theme + scoped override | All five DevUI types (`tabs`/`pills`/`options`/`wrapped`/`slider`) unified to the segmented identity; default `tabs` type no longer falls back to the legacy underline style. |
| Select | `PTO_PATTERN + SHADCN_REFERENCE` | Done | APPROVED | mapped theme + scoped trigger/portal override | No standalone public error prop; Gallery wrapper is visual-only. |
| Modal | `GRAMMAR_DERIVED + SHADCN_REFERENCE` | Done | APPROVED | mapped theme + scoped modal/backdrop override | Backdrop opacity and surface hierarchy were accepted in Gallery review. |
| Table | `PTO_SPEC + PTO_PATTERN` | Done | APPROVED | mapped theme + scoped dense-table override | Selected row currently relies on active checkbox + `:has()`. |

## State coverage

### Button

| State/variant | Gallery evidence | Result |
| --- | --- | --- |
| Default / primary / secondary / outline / text / danger | Variants specimen | covered |
| Small / medium / large | Sizes specimen | covered |
| Hover / pressed / keyboard focus | Interactive enabled controls | triggerable |
| Disabled | States specimen | covered |
| Loading | States specimen | covered |
| Icon-only | Search action | covered |

### Input

| State/variant | Gallery evidence | Result |
| --- | --- | --- |
| Empty / placeholder | Empty specimen | covered |
| Filled / clearable | Filled specimen | covered |
| Hover / keyboard focus | Interactive controls | triggerable |
| Disabled | Disabled specimen | covered |
| Read-only | Read-only specimen | covered |
| Error | Error specimen | covered visually; use FormItem validation in products |
| Large size | Large specimen | covered |

### Checkbox

| State | Gallery evidence | Result |
| --- | --- | --- |
| Unchecked / checked | Two live controls | covered |
| Indeterminate | Half-checked specimen | covered |
| Hover / keyboard focus | Live controls | triggerable |
| Disabled unchecked / checked | Disabled specimens | covered |

### Tabs

| State | Gallery evidence | Result |
| --- | --- | --- |
| Default / active | Segmented group | covered |
| Hover / keyboard focus | Enabled tabs | triggerable |
| Disabled | Disabled tab | covered |
| Content switching | Overview/Timeline/Kernels content | covered |

### Select

| State | Gallery evidence | Result |
| --- | --- | --- |
| Closed / hover / focus / open | Live Select | triggerable |
| Option hover / selected | Dropdown options | triggerable |
| Disabled trigger / option | Disabled specimens | covered |
| Error | Visual wrapper specimen | covered visually; API limitation documented |
| Long text | Long selected label | covered |
| Teleported overlay | Dropdown portal | covered by body theme scope |

### Modal

| State/content | Gallery evidence | Result |
| --- | --- | --- |
| Default / overlay / close | Open modal action | triggerable |
| Long title | Modal heading | covered |
| Long body | Modal body copy | covered |
| Footer actions | Cancel/confirm actions | covered |

### Table

| State/content | Gallery evidence | Result |
| --- | --- | --- |
| Header / default row / dense rows | Main table | covered |
| Hover row | Main table | triggerable |
| Selected row | Initially checked row | covered |
| Long text / ellipsis | Long operator name | covered |
| Empty state | Empty table specimen | covered |

## Combination scenes

| Scene | Components | QA purpose | Status |
| --- | --- | --- | --- |
| Form Scene | Modal, Input, Select, Checkbox, Button | spacing, rhythm, density, hierarchy, composition | APPROVED |
| Data Tool Scene | Tabs, Table, Input, Select, Button | workstation density, toolbar, data hierarchy, mixed controls | APPROVED |

## Engineering rules for the next component

1. Read `PTO_SKIN_DESIGN.md`, `PTO_SKIN_AUDIT.md`, this file, and an approved component when one exists.
2. Inspect the existing Vue DevUI API, DOM and theme-variable use before writing styles.
3. Resolve the visual source in order: PTO spec → PTO pattern → shadcn reference → grammar derivation.
4. Prefer existing DevUI variables, then PTO semantic/component variables, then body-theme-scoped overrides.
5. Request a component DOM/API change only when a stable state cannot be expressed through the first three layers.
6. Add a Gallery specimen covering the complete state matrix and both Light/Dark themes.
7. Set engineering to Done and design status to `READY FOR DESIGN QA`; never self-assign `APPROVED`.

For a missing shared token, record a token request with component, problem, why existing semantics are insufficient, and the proposed role. The PTO theme maintainer owns changes to the shared map.
