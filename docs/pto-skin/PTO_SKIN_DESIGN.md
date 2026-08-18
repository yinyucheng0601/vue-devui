# PTO Skin Visual Grammar

> Status: Phase 1 contract for the PTO Skin MVP. This document defines how a
> Vue DevUI component becomes visually consistent with PTO while retaining its
> existing API, behavior and accessibility semantics.

## 1. Scope and invariants

PTO Skin is a theme and appearance layer over Vue DevUI. It may change color,
surface, type, radius, shadow, spacing, density and visual interaction states.
It must not change public props, events, slots, keyboard behavior, focus order,
ARIA behavior or business logic.

The implementation order is fixed:

1. DevUI theme variable.
2. Shared namespaced `--pto-*` variable.
3. Selector scoped to `body[ui-theme='pto-light-theme']` or
   `body[ui-theme='pto-dark-theme']`.
4. Component DOM adjustment only when the existing DOM cannot express the
   approved visual and accessible state.

All DOM limitations must be recorded before layer 4 is used. The default DevUI
themes must render unchanged when neither PTO theme identity is active.

## 2. Source precedence and provenance

Visual decisions use the following order:

1. `PTO_SPEC`: PTO `SKILL.md`, `references/DESIGN.md`, tokens and base classes.
2. `PTO_PATTERN`: repeated rules in registered PTO patterns.
3. `SHADCN_REFERENCE`: visual fallback only; never a component replacement.
4. `GRAMMAR_DERIVED`: a deduction from this contract when the first three do
   not provide a complete answer.

Each Gallery specimen must expose one or more of these fixed provenance labels.
A derived value remains subject to Designer QA and cannot silently become a
new shared PTO foundation token.

## 3. Product character

The skin is for a developer workstation and AI infrastructure tools. It should
feel calm, precise and dense, with low decoration and high state clarity.
Color communicates action, focus and status; it is not used as large decorative
fill. Hierarchy comes primarily from neutral surfaces, spacing, typography and
controlled elevation. Avoid consumer-dashboard scale, pastel surfaces,
border-heavy cards and nested framed containers.

## 4. Foundation

### 4.1 Color and surface hierarchy

**Neutral Color Scale (primitive, Radix-style).** `--pto-gray-1..12` is the
single neutral palette, resolved per mode. Step number anchors a role, not a
numeric ramp value:

| Step | Dark | Light | Role |
| --- | --- | --- | --- |
| gray-1 | `#0a0a0a` | `#f5f5f5` | App background |
| gray-2 | `#141414` | `#ffffff` | Elevated background |
| gray-3 | `#1c1c1c` | `#ffffff` | Surface 1 / control |
| gray-4 | `#2a2a2a` | `#f2f2f2` | Surface 2 / quiet panel |
| gray-5 | `#363636` | `#e6e6e6` | Surface 3 / hover-emphasis, tab list |
| gray-6 | `#525252` | `#cccccc` | Surface 4 / strong selection |
| gray-7 | `#686868` | `#b3b3b3` | Strong border / focus emphasis |
| gray-8 | `#808080` | `#999999` | Weak icon / fill |
| gray-9 | `#9a9a9a` | `#808080` | Muted text (future consumers) |
| gray-10 | `#b8b8b8` | `#666666` | Secondary text (future consumers) |
| gray-11 | `#d9d9d9` | `#3d3d3d` | Primary text (future consumers) |
| gray-12 | `#ffffff` | `#0a0a0a` | Maximum contrast |

Semantic surfaces reference the scale:

| Role | Dark | Light | Source |
| --- | --- | --- | --- |
| App background | `gray-1` | `gray-1` | PTO_SPEC (dark tuned) |
| Elevated background | `gray-2` | `gray-2` | PTO_SPEC |
| Surface 1 / control | `gray-3` | `gray-3` | PTO_SPEC (dark tuned) |
| Surface 2 / quiet panel | `gray-4` | `gray-4` | PTO_SPEC (dark tuned) |
| Surface 3 / hover-emphasis | `gray-5` | `gray-5` | PTO_SPEC (dark tuned) |
| Surface 4 / strong selection | `gray-6` | `gray-6` | PTO_SPEC (dark tuned) |

Dark values are tuned so every adjacent content surface is a ≥ 1.15:1
luminance step and state indicators reach WCAG 1.4.11 (≥ 3:1) where the
palette allows: focus ring `rgba(90,146,230,.80)` (3.95:1 vs surface-1),
checked checkbox fill (3.66:1). Tabs keep a dark surface-1 (gray-3) selected
chip against a gray-5 tab list — designer direction. The ≥ 1.15 step rule is
dark-only; light relies on absolute luminance difference. Pane borders and
accent edge strips are banned, so surface separation comes from luminance
alone.
| Foreground | `rgba(255,255,255,.90)` | `rgba(0,0,0,.90)` | PTO_SPEC |
| Secondary foreground | `rgba(255,255,255,.60)` | `rgba(0,0,0,.55)` | PTO_SPEC |
| Muted foreground | `rgba(255,255,255,.40)` | `rgba(0,0,0,.42)` | PTO_SPEC |
| Disabled foreground | `rgba(255,255,255,.25)` | `rgba(0,0,0,.25)` | PTO_SPEC |
| Subtle border | `rgba(255,255,255,.06)` | `rgba(0,0,0,.07)` | PTO_SPEC |
| Default border | `rgba(255,255,255,.10)` | `rgba(0,0,0,.12)` | PTO_SPEC |
| Strong border | `rgba(255,255,255,.16)` | `rgba(0,0,0,.18)` | PTO_SPEC |
| Primary | `#4369ef` | `#4369ef` | PTO_SPEC |
| Primary hover | `#5a92e6` | `#5a92e6` | PTO_SPEC |
| Success | `#04d793` | `#04d793` | PTO_SPEC |
| Warning | `#ffaa3b` | `#ffaa3b` | PTO_SPEC |
| Destructive | `#ff4b7b` | `#ff4b7b` | PTO_SPEC |

Surface order is app background → elevated background → surface 1 → surface 2
→ surface 3 → surface 4. Components must not create new neutral hex values when
one of these roles is sufficient.

Large regions use neutral fills. Status colors may tint compact feedback areas
but not whole panels. Table separators, control outlines and pane boundaries
are valid borders; decorative card outlines are not.

### 4.2 Typography

| Role | Contract | Use |
| --- | --- | --- |
| Display | 600, 28px/1.2 | Landing and hero text, empty-state hero |
| Title 1 | 600, 20px/1.3 | Page or major section title |
| Title 2 | 600, 16px/1.3 | Modal and panel titles |
| Body | 400, 14px/1.5 | Input text, descriptions, help, empty states, prose |
| Body small | 400, 12px/1.5 | Dense table content and metadata |
| Label | 500, 12px/1.2 | Buttons, form labels, compact controls |
| Micro | 500, 11px/1.2 | Short badge or eyebrow only |
| Mono | 500, 12px/1.4 | Code, identifiers and numeric metadata |

Sans stack: Inter, Source Han Sans SC, PingFang SC, Noto Sans SC, sans-serif.
Mono stack: JetBrains Mono, Fira Code, Consolas, monospace.

No prose or empty-state copy may be reduced below 14px to solve layout pressure.
Normal controls, tables and form labels must not go below 12px. Do not use page
zoom or root transforms to simulate density.

### 4.3 Radius

| Token | Value | Use |
| --- | --- | --- |
| Small | 6px | Compact chips and local details |
| Medium | 8px | Inputs, checkbox affordances, compact controls |
| Large | 12px | Buttons, tab lists, popovers, panels |
| Extra large | 16px | Modal and major shell surface |
| Round | 999px | Pills only |

Nested components step down one radius level. A tab item inside a 12px tab list
uses 9px, preserving a 3px inset.

### 4.4 Shadow

Shadows are decomposed into length and color atoms so the DevUI mapping
(`devui-shadow-length-*` + `devui-*-shadow`) references the same source
instead of re-hardcoding values.

| Role | Value | Use |
| --- | --- | --- |
| None | `none` | Flat controls, tables, inline panels |
| Length control / color control | `0 1px 3px 0` / `rgba(0,0,0,.28)` | Elevated selected segment or raised control when needed |
| Length overlay / color overlay | `0 6px 18px 0` / `rgba(0,0,0,.34)` | Detached panel, Select/dropdown surface |
| Length modal / color modal | `0 12px 30px 0` / `rgba(0,0,0,.42)` | Modal surface |
| Panel (two-layer, page-level) | `0 4px 6px -1px rgba(0,0,0,.10), 0 2px 4px -2px rgba(0,0,0,.10)` | Detached floating nav panel; SHADCN_REFERENCE `shadow-md` |

Shadows indicate detachment, not decoration. Inline cards and tables are flat.

### 4.5 Spacing

The only foundation steps are 4, 8, 12, 16, 20 and 24px. Components may use a
documented optical exception such as the 6px button icon gap or 3px segmented
control inset; new exceptions are component-local and require an explanation.

### 4.6 Density and size

| Role | Small | Medium | Large | Source |
| --- | ---: | ---: | ---: | --- |
| Button/control | 30px | 36px | 42px | PTO_SPEC |
| Input/Select trigger | — | 34px | — | PTO_SPEC |
| Table header | — | 36px | — | PTO_SPEC |
| Table row | — | 36px | — | PTO_SPEC |
| Tab list/item | — | 36px / 30px | — | PTO_SPEC |

DevUI `$devui-size-sm/md/lg` are Sass constants (24/32/40px), and Input/Select
also contain local heights. The PTO values are runtime `--pto-*` properties and
must first be applied by scoped overrides. The MVP does not modify the shared
DevUI Sass size foundation.

### 4.7 Motion and stack order

Fast/base/slow durations are 100/200/350ms. Standard easing is
`cubic-bezier(.4,0,.2,1)`; exit easing is `cubic-bezier(0,0,.2,1)`. Motion may
clarify hover, focus, opening and selection but must not delay tool operation.

PTO's relative stack scale (dropdown 100, overlay 200, modal 300, toast 400) is
translated to DevUI variables by ThemeService. Components must use theme
variables rather than new local z-index ladders.

## 5. Interaction grammar

PTO state colors are overlays on the current surface:

| State | Dark | Light | Rule |
| --- | --- | --- | --- |
| Hover | white 6% | black 5% | Quiet neutral emphasis |
| Pressed | white 10% | black 9% | Stronger than hover |
| Selected | primary 14% | primary 10% | Collection selection |
| Focus surface | primary 20% | primary 16% | Supporting focus emphasis |
| Focus ring | primary at 42% | primary at 36% | 3px outer ring |
| Disabled surface | white 4% | black 4% | Paired with disabled foreground |

`:focus-visible` owns the visual ring; mouse focus does not create a permanent
ring. Focus must never be removed without an equivalent. Disabled controls keep
their recognizable shape, use disabled content/border/surface, reject pointer
interaction and preserve native/ARIA disabled semantics.

Error, warning and success retain semantic color on the icon, border or compact
feedback region. Error must not depend on color alone; existing DevUI text/icon
semantics remain intact.

## 6. MVP component rules

| Component | Visual source | Theme-only coverage | Scoped override responsibility |
| --- | --- | --- | --- |
| Button | PTO_SPEC | Palette, type, radius, motion | 30/36/42 heights; solid/secondary/ghost role form; focus and loading geometry |
| Input | PTO_SPEC | Text, surface, border, disabled/error palette | 34px height, padding, 8px radius, exact 3px focus ring, autofill residue |
| Checkbox | PTO_SPEC + SHADCN_REFERENCE | Brand, text, disabled palette | 16px affordance geometry, check/indeterminate form, hover/focus surface |
| Tabs | PTO_PATTERN + SHADCN_REFERENCE | Text and surface palette | 36px segmented list, 30px item, neutral selected fill, focus and disabled states. All five DevUI types (`tabs`/`pills`/`options`/`wrapped`/`slider`) map to this identity. |
| Select | PTO_PATTERN + SHADCN_REFERENCE | Trigger/list palette and overlay variables | 34px trigger, teleported dropdown scope, option spacing, selected/long-text states |
| Modal | GRAMMAR_DERIVED + SHADCN_REFERENCE | Surface, text, radius and shadow inputs | Backdrop, 16px surface radius, header/body/footer rhythm, close control |
| Table | PTO_SPEC + PTO_PATTERN | Text, separators, hover/selection palette | 36px header/rows, 12px dense type, sticky-cell surface, empty/long-text states |

PTO Button's canonical solid action is foreground fill with background-colored
text. Blue remains the primary brand/focus semantic, not the default large-area
button fill. DevUI's public variants stay unchanged; the PTO scoped layer maps
their appearance to the closest PTO roles.

Tabs are the identity checkpoint: a `surface-2` list contains a raised
`surface-1` active segment, not merely blue text or an underline. All five
DevUI tab types (`tabs`/`pills`/`options`/`wrapped`/`slider`) are unified to
this segmented identity, so a default `<d-tabs>` (type `tabs`) renders the
same PTO shape instead of the legacy underline. Table is the
density checkpoint: flat rows, quiet separators and 36px rhythm must remain
readable in both themes.

Select dropdowns and Modal content may be teleported outside the Gallery mount.
Their scope must therefore use the ThemeService body identity selector, not a
local wrapper class.

## 7. Theme and override boundary

Theme variables own reusable semantic values: surface, text, border, brand,
status, disabled, radius, shadow, type, motion and z-index. Scoped component CSS
owns DOM-specific geometry and selectors: height, padding, internal alignment,
variant translation, pseudo-elements and teleported overlay class structure.

The mapping implementation is
`packages/devui-theme/src/theme-collection/pto-theme/pto-theme-map.ts`. It is a
flat ThemeService-compatible contract but does not construct a Theme. Phase 3
must merge it over the complete matching DevUI base data before creating PTO
Light and PTO Dark themes.

Do not import PTO `tokens/*.css` or `css/style.css` into Vue DevUI. That would
couple two release lifecycles, leak generic classes such as `.btn`, and create a
second theme state. Values are deliberately translated into namespaced
`--pto-*` properties instead.

## 8. Scope and isolation

All overrides begin with one of these selectors:

```css
body[ui-theme='pto-light-theme'] { /* ... */ }
body[ui-theme='pto-dark-theme'] { /* ... */ }
```

They may be combined with `:is()` to avoid duplication. Global unscoped rules
for `.devui-*` are forbidden. `appendClasses` is reserved for a case that cannot
be expressed through the body theme identity; no such case is approved in the
MVP contract.

## 9. Browser and fallback policy

The MVP targets the current modern development browser. CSS custom properties,
`:focus-visible` and `color-mix()` are allowed for the proof of concept.
`backdrop-filter` and Glass are outside the Light/Dark MVP. Production browser
and embedded WebView baselines must be decided before release; if they require
it, status tone colors will be precomputed or receive static fallbacks.

Modal backdrop opacity is not defined by the PTO source. It must stay a
component-level derived decision until the Modal specimen is reviewed; it is
not promoted to Foundation during Phase 1.

## 10. Token governance

A shared token may be added only when it exists in PTO or represents a semantic
need shared by at least two components. New visual tokens require a source,
consumer list and light/dark values. Synonyms are rejected; use one selected
surface, one focus ring and one control-height scale.

If a component needs a new token, record:

```text
TOKEN REQUEST
Component:
Problem:
Existing token insufficient because:
Proposed semantic token:
Visual source:
```

## 11. Engineering and QA checklist

For every component:

- Preserve API, DOM behavior, keyboard operation and accessibility.
- Confirm source provenance before styling.
- Use a DevUI variable before adding a PTO variable or override.
- Cover the complete state matrix in both themes.
- Check focus-visible, disabled and error semantics with keyboard operation.
- Check teleported overlays under the body theme identity.
- Verify default DevUI Light/Dark are unchanged.
- Record DOM limitations instead of accumulating selector hacks.
- Mark Engineering Done as `READY FOR DESIGN QA`; only a designer may mark it
  `APPROVED`.

## 12. Phase 1 decisions

1. Light and Dark share one visual grammar; Glass is excluded.
2. The translation boundary lives inside `devui-theme/theme-collection`, while
   component geometry will live in one scoped PTO override entry.
3. PTO source CSS is not copied or imported.
4. Density is implemented through namespaced variables and scoped overrides,
   not by changing `_size.scss` in the MVP.
5. Button, Tabs, Select and Modal require more than theme-variable substitution;
   this is expected and does not imply a component fork.
6. Any required DOM change is a stop-and-document event during component work.
