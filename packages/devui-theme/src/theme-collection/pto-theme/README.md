# PTO theme mapping

This directory is the translation boundary between the PTO visual grammar and
Vue DevUI. It does not import the full PTO Design System CSS and it does not
replace any Vue DevUI component.

## Contract

`pto-theme-map.ts` publishes five layers:

1. `ptoFoundationThemeData`: stable typography, spacing, radius, shadow,
   motion, density and z-index values.
2. `ptoPrimitiveThemeData`: the Radix-style neutral color scale
   (`--pto-gray-1..12`, per mode). Step number anchors a role; light and
   dark resolve each step independently.
3. `ptoSemanticThemeData`: light/dark surfaces, content colors, borders and
   interaction states, referencing the primitive gray steps.
4. `ptoComponentThemeData`: component-facing aliases for scoped overrides.
5. `ptoDevuiThemeMap`: DevUI variables required by the core theme and the
   seven MVP components.

`createPtoMappedThemeData(mode)` returns these layers as one flat ThemeService
data object. `ptoLightTheme` and `ptoDarkTheme` merge it over the matching
complete DevUI base theme:

```ts
data: {
  ...devuiLightTheme.data,
  ...createPtoMappedThemeData('light'),
}
```

The base spread is required. Variables outside the MVP mapping continue to use
the supported DevUI defaults instead of disappearing from the theme.

## Mapping summary

| PTO role | DevUI variables | MVP consumers | Result |
| --- | --- | --- | --- |
| App/background surfaces | `devui-global-bg`, `devui-global-bg-normal`, `devui-base-bg`, `devui-block`, `devui-area` | Gallery, Tabs, Modal, Table | Direct theme mapping |
| Foreground hierarchy | `devui-text`, `devui-text-weak`, `devui-aide-text`, `devui-placeholder` | All MVP components | Direct theme mapping |
| Borders | `devui-line`, `devui-dividing-line`, `devui-form-control-line*` | Input, Select, Tabs, Table | Direct theme mapping |
| Brand and focus | `devui-brand*`, `devui-primary*`, `devui-form-control-interactive-outline` | Button, Input, Checkbox, Tabs, Select | Mapping plus scoped state correction |
| Collection states | `devui-list-item-*` | Tabs, Select, Table | Direct semantic mapping |
| Disabled | `devui-disabled-*`, `devui-primary-disabled`, `devui-icon-fill-active-disabled` | All interactive MVP components | Direct theme mapping |
| Overlay surfaces | `devui-connected-overlay-bg`, `devui-fullscreen-overlay-bg`, overlay shadow tokens | Select, Modal, Table filter | Theme mapping plus scoped geometry |
| Typography | `devui-font-size*`, weights, line height | All MVP components | Base mapping; dense Table override remains component-owned |
| Radius/shadow | `devui-border-radius*`, `devui-shadow*` | All MVP components | Direct mapping; Modal/Popover geometry remains scoped |
| Density | `$devui-size-*`, hard-coded component heights | Button, Input, Checkbox, Select, Table | Not runtime-themeable; use `--pto-*` aliases in scoped overrides |

## Known non-1:1 mappings

- PTO's primary action is a high-contrast solid control (`foreground` fill on
  `background` text), while DevUI's `primary` token represents the blue brand
  color. The global mapping preserves blue brand semantics. The PTO Button
  override must map the actual solid variant to `--pto-button-solid-*`.
- PTO Tabs follow the shadcn segmented hierarchy: a `surface-2` list with a
  raised `surface-1` selection. DevUI uses brand text/indicator in several tab
  types, so the final tab shape and selected shadow require a scoped override.
- PTO interaction states are translucent overlays. DevUI often assigns them as
  a complete `background-color`; this works over the current surface but must be
  visually checked for teleported Select menus and Table sticky cells.
- `devui-font-size` maps to PTO body text (14px). Dense table content remains
  12px through the Table scoped override; globally reducing body copy is not
  allowed by the PTO typography contract.
- DevUI composes shadows from separate length and color variables. The mapping
  decomposes PTO shadows accordingly; component aliases keep the canonical full
  shadow for scoped overrides.

## Intentionally deferred

- Variables unused by the semantic core or MVP inherit from
  `devuiLightTheme`/`devuiDarkTheme` and remain Phase 2 follow-up work.
- `$devui-size-sm/md/lg` are compile-time Sass values (24/32/40px) and are not
  mapped here.
- Input/Select autofill uses Sass palette constants (`$devui-gray-5` and
  `$devui-gray-10`); it requires scoped selectors if the browser exposes those
  states during QA.
- Modal backdrop opacity has no PTO source token. It stays a
  `GRAMMAR_DERIVED + SHADCN_REFERENCE` component decision and must not be added
  to the shared map without design review.
- `color-mix()` is retained for status tone backgrounds because the PTO source
  uses it. Production fallback policy is deferred to the browser baseline
  decision documented in the audit.

## Governance

Add a new `pto-*` token only when at least two components share the semantic
need, or when the PTO source already defines it. Component-only geometry stays
in the scoped override. Changes to this file are shared-foundation changes and
must be reviewed against both light and dark Gallery states.
