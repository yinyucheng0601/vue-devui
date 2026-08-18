export type PtoThemeMode = 'light' | 'dark';

export type PtoThemeData = Record<string, string>;

/**
 * PTO foundations shared by light and dark themes.
 *
 * The keys are intentionally namespaced. ThemeService accepts arbitrary keys
 * and serializes them as CSS custom properties, so these become --pto-* at
 * runtime without coupling Vue DevUI to the source design-system package.
 */
export const ptoFoundationThemeData: PtoThemeData = {
  'pto-font-sans': "'Inter', 'Source Han Sans SC', 'PingFang SC', 'Noto Sans SC', sans-serif",
  'pto-font-mono': "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
  'pto-font-size-display-lg': '28px',
  'pto-font-size-title-1': '20px',
  'pto-font-size-title-2': '16px',
  'pto-font-size-body': '14px',
  'pto-font-size-body-sm': '12px',
  'pto-font-size-label': '12px',
  'pto-font-size-micro': '11px',
  'pto-font-size-mono': '12px',
  'pto-font-weight-regular': '400',
  'pto-font-weight-medium': '500',
  'pto-font-weight-semibold': '600',
  'pto-line-height-title': '1.3',
  'pto-line-height-body': '1.5',
  'pto-line-height-label': '1.2',

  'pto-space-1': '4px',
  'pto-space-2': '8px',
  'pto-space-3': '12px',
  'pto-space-4': '16px',
  'pto-space-5': '20px',
  'pto-space-6': '24px',

  'pto-radius-sm': '6px',
  'pto-radius-md': '8px',
  'pto-radius-lg': '12px',
  'pto-radius-xl': '16px',
  'pto-radius-round': '999px',

  // Shadow atoms: length and color are decomposed so the DevUI mapping can
  // compose its own shadow variables from the same source (README contract:
  // "the mapping decomposes PTO shadows accordingly"). Full semantic shadows
  // below combine these atoms; DevUI's shadow-length + shadow-color pairs
  // reference them directly instead of re-hardcoding the values.
  'pto-shadow-length-control': '0 1px 3px 0',
  'pto-shadow-length-overlay': '0 6px 18px 0',
  'pto-shadow-length-modal': '0 12px 30px 0',
  'pto-shadow-color-control': 'rgba(0, 0, 0, 0.28)',
  'pto-shadow-color-overlay': 'rgba(0, 0, 0, 0.34)',
  'pto-shadow-color-modal': 'rgba(0, 0, 0, 0.42)',

  'pto-shadow-control': 'var(--pto-shadow-length-control) var(--pto-shadow-color-control)',
  // SHADCN_REFERENCE: the detached floating panel mirrors Tailwind shadow-md
  // (two-layer, 10% alpha) so it reads clearly in light without a heavy drop.
  // Two-layer shadows cannot be expressed through DevUI's single length+color
  // decomposition, so this stays a page-level literal; the ladder separates
  // dark and a black shadow on near-black is invisible anyway.
  'pto-shadow-panel': '0 4px 6px -1px rgba(0, 0, 0, 0.10), 0 2px 4px -2px rgba(0, 0, 0, 0.10)',
  'pto-shadow-popover': 'var(--pto-shadow-length-overlay) var(--pto-shadow-color-overlay)',
  'pto-shadow-modal': 'var(--pto-shadow-length-modal) var(--pto-shadow-color-modal)',

  'pto-duration-fast': '100ms',
  'pto-duration-base': '200ms',
  'pto-duration-slow': '350ms',
  'pto-easing-default': 'cubic-bezier(0.4, 0, 0.2, 1)',
  'pto-easing-out': 'cubic-bezier(0, 0, 0.2, 1)',

  'pto-control-height-sm': '30px',
  'pto-control-height-md': '36px',
  'pto-control-height-lg': '42px',
  'pto-input-height-md': '34px',
  'pto-table-header-height': '36px',
  'pto-table-row-height': '36px',

  'pto-z-dropdown': '100',
  'pto-z-overlay': '200',
  'pto-z-modal': '300',
  'pto-z-toast': '400',
  'pto-fixed-light': '#ffffff',
  'pto-fixed-dark': '#101010',

  'pto-primary': '#4369ef',
  'pto-primary-hover': '#5a92e6',
  'pto-primary-foreground': '#ffffff',
  'pto-accent': '#7c8db8',
  'pto-success': '#04d793',
  'pto-warning': '#ffaa3b',
  'pto-danger': '#ff4b7b',
};

/**
 * Primitive neutral color scale (Radix-style `--pto-gray-1..12`), per mode.
 *
 * Step number = role anchor, not a numeric ramp value: gray-1 is the app
 * background and gray-12 is the maximum-contrast neutral. Light and dark
 * resolve each step independently. Semantic surfaces reference these steps;
 * components reference semantic tokens (or an explicit gray step with a
 * comment). Steps 7-12 are the neutral ramp reserved for borders, icons and
 * text consumers; values are the natural progression and stay subject to
 * Designer QA.
 */
export const ptoPrimitiveThemeData: Record<PtoThemeMode, PtoThemeData> = {
  dark: {
    'pto-gray-1': '#0a0a0a',
    'pto-gray-2': '#141414',
    'pto-gray-3': '#1c1c1c',
    'pto-gray-4': '#2a2a2a',
    'pto-gray-5': '#363636',
    'pto-gray-6': '#525252',
    'pto-gray-7': '#686868',
    'pto-gray-8': '#808080',
    'pto-gray-9': '#9a9a9a',
    'pto-gray-10': '#b8b8b8',
    'pto-gray-11': '#d9d9d9',
    'pto-gray-12': '#ffffff',
  },
  light: {
    'pto-gray-1': '#f5f5f5',
    'pto-gray-2': '#ffffff',
    'pto-gray-3': '#ffffff',
    'pto-gray-4': '#f2f2f2',
    'pto-gray-5': '#e6e6e6',
    'pto-gray-6': '#cccccc',
    'pto-gray-7': '#b3b3b3',
    'pto-gray-8': '#999999',
    'pto-gray-9': '#808080',
    'pto-gray-10': '#666666',
    'pto-gray-11': '#3d3d3d',
    'pto-gray-12': '#0a0a0a',
  },
};

/**
 * Theme-dependent PTO semantic values, copied from tokens/semantic.css.
 *
 * Dark surface ladder is tuned so every adjacent content surface is a
 * ≥ 1.15:1 luminance step (measured: bg→s1 1.16, s1→s2 1.19, s2→s3 1.19,
 * s3→s4 1.55; bg→s4 total 2.53) and state indicators reach WCAG 1.4.11
 * (≥ 3:1 where the palette allows): the focus ring is 3.95:1 vs surface-1
 * and a checked checkbox fill is 3.66:1. Pane borders and accent edge
 * strips are banned, so surface separation must come from luminance alone.
 * `background-elevated` is detached by definition and carries the shadow cue
 * instead of a step.
 *
 * Tabs (designer direction): the selected segment stays a dark surface-1
 * (gray-3) chip against a gray-5 tab list, so the dark selection reads
 * clearly against the lighter list without a dedicated list value.
 *
 * Light keeps the original near-white neutrals: the ≥ 1.15:1 step rule is a
 * dark-mode heuristic (luminance compresses near black); in light, adjacent
 * surfaces are separated by absolute luminance difference and stay readable
 * below that ratio.
 *
 * Disabled intentionally lowers contrast on both axes: the surface blends
 * toward the page background (dark: darken, light: lighten) and the text
 * drops to 0.18 alpha (0.10 in dark). Disabled is exempt from WCAG 1.4.11
 * (inactive components).
 */
export const ptoSemanticThemeData: Record<PtoThemeMode, PtoThemeData> = {
  dark: {
    'pto-background': 'var(--pto-gray-1)',
    'pto-background-elevated': 'var(--pto-gray-2)',
    'pto-surface-1': 'var(--pto-gray-3)',
    'pto-surface-2': 'var(--pto-gray-4)',
    'pto-surface-3': 'var(--pto-gray-5)',
    'pto-surface-4': 'var(--pto-gray-6)',
    'pto-input-bg': 'var(--pto-gray-4)',
    'pto-foreground': 'rgba(255, 255, 255, 0.90)',
    'pto-foreground-secondary': 'rgba(255, 255, 255, 0.60)',
    'pto-foreground-muted': 'rgba(255, 255, 255, 0.50)',
    'pto-foreground-disabled': 'rgba(255, 255, 255, 0.10)',
    'pto-border-subtle': 'rgba(255, 255, 255, 0.06)',
    'pto-border-default': 'rgba(255, 255, 255, 0.10)',
    'pto-border-strong': 'rgba(255, 255, 255, 0.16)',
    'pto-focus-ring': 'rgba(90, 146, 230, 0.80)',
    'pto-state-hover': 'rgba(255, 255, 255, 0.06)',
    'pto-state-pressed': 'rgba(255, 255, 255, 0.10)',
    'pto-state-muted': 'rgba(255, 255, 255, 0.06)',
    'pto-state-selected': 'rgba(67, 105, 239, 0.14)',
    'pto-state-focus': 'rgba(67, 105, 239, 0.20)',
    'pto-surface-disabled': 'rgba(0, 0, 0, 0.10)',
    'pto-border-disabled': 'rgba(255, 255, 255, 0.06)',
  },
  light: {
    'pto-background': 'var(--pto-gray-1)',
    'pto-background-elevated': 'var(--pto-gray-2)',
    'pto-surface-1': 'var(--pto-gray-3)',
    'pto-surface-2': 'var(--pto-gray-4)',
    'pto-surface-3': 'var(--pto-gray-5)',
    'pto-surface-4': 'var(--pto-gray-6)',
    'pto-input-bg': 'var(--pto-gray-4)',
    'pto-foreground': 'rgba(0, 0, 0, 0.90)',
    'pto-foreground-secondary': 'rgba(0, 0, 0, 0.55)',
    'pto-foreground-muted': 'rgba(0, 0, 0, 0.55)',
    'pto-foreground-disabled': 'rgba(0, 0, 0, 0.18)',
    'pto-border-subtle': 'rgba(0, 0, 0, 0.07)',
    'pto-border-default': 'rgba(0, 0, 0, 0.12)',
    'pto-border-strong': 'rgba(0, 0, 0, 0.18)',
    'pto-focus-ring': 'rgba(67, 105, 239, 0.36)',
    'pto-state-hover': 'rgba(0, 0, 0, 0.05)',
    'pto-state-pressed': 'rgba(0, 0, 0, 0.09)',
    'pto-state-muted': 'rgba(0, 0, 0, 0.05)',
    'pto-state-selected': 'rgba(67, 105, 239, 0.10)',
    'pto-state-focus': 'rgba(67, 105, 239, 0.16)',
    'pto-surface-disabled': 'rgba(255, 255, 255, 0.10)',
    'pto-border-disabled': 'rgba(0, 0, 0, 0.07)',
  },
};

/**
 * Component-facing aliases consumed by scoped PTO overrides.
 * These do not modify any Vue DevUI component by themselves.
 */
export const ptoComponentThemeData: PtoThemeData = {
  'pto-button-height-sm': 'var(--pto-control-height-sm)',
  'pto-button-height-md': 'var(--pto-control-height-md)',
  'pto-button-height-lg': 'var(--pto-control-height-lg)',
  'pto-button-radius': 'var(--pto-radius-lg)',
  'pto-button-padding-x-sm': 'var(--pto-space-2)',
  'pto-button-padding-x-md': 'var(--pto-space-3)',
  'pto-button-padding-x-lg': 'var(--pto-space-4)',
  'pto-button-solid-bg': 'var(--pto-foreground)',
  'pto-button-solid-fg': 'var(--pto-background)',
  'pto-button-secondary-bg': 'var(--pto-surface-3)',
  'pto-button-secondary-fg': 'var(--pto-foreground)',
  'pto-button-ghost-fg': 'var(--pto-foreground-secondary)',
  'pto-button-disabled-opacity': '0.42',
  'pto-input-height': 'var(--pto-input-height-md)',
  'pto-input-radius': 'var(--pto-radius-md)',
  'pto-input-border': 'var(--pto-border-default)',
  'pto-tab-list-height': '36px',
  'pto-tab-height': '30px',
  'pto-tab-list-radius': 'var(--pto-radius-lg)',
  'pto-tab-radius': '9px',
  'pto-tab-list-bg': 'var(--pto-gray-5)',
  'pto-tab-active-bg': 'var(--pto-surface-1)',
  'pto-tab-active-shadow': 'var(--pto-shadow-control)',
  'pto-overlay-bg': 'var(--pto-surface-1)',
  'pto-overlay-radius': 'var(--pto-radius-lg)',
  'pto-overlay-shadow': 'var(--pto-shadow-popover)',
  'pto-modal-radius': 'var(--pto-radius-xl)',
  'pto-modal-shadow': 'var(--pto-shadow-modal)',
  'pto-table-header-height': '36px',
  'pto-table-row-height': '36px',
  'pto-table-border': 'var(--pto-border-subtle)',
};

/**
 * PTO -> DevUI mapping needed by the semantic core and the seven MVP
 * components. Values not listed here inherit from the matching DevUI base
 * theme until their component enters the skin program.
 */
export const ptoDevuiThemeMap: PtoThemeData = {
  // Application and surface hierarchy
  'devui-global-bg': 'var(--pto-background)',
  'devui-glass-morphism-bg': 'var(--pto-background-elevated)',
  'devui-global-bg-normal': 'var(--pto-background-elevated)',
  'devui-base-bg': 'var(--pto-surface-1)',
  'devui-base-bg-dark': 'var(--pto-fixed-dark)',
  'devui-block': 'var(--pto-surface-1)',
  'devui-area': 'var(--pto-surface-2)',

  // Brand and semantic status
  'devui-brand': 'var(--pto-primary)',
  'devui-brand-foil': 'var(--pto-state-selected)',
  'devui-brand-hover': 'var(--pto-primary-hover)',
  'devui-brand-active': 'var(--pto-primary)',
  'devui-brand-active-focus': 'var(--pto-primary)',
  'devui-contrast': 'var(--pto-danger)',
  'devui-danger': 'var(--pto-danger)',
  'devui-warning': 'var(--pto-warning)',
  'devui-waiting': 'var(--pto-accent)',
  'devui-success': 'var(--pto-success)',
  'devui-info': 'var(--pto-primary)',
  'devui-initial': 'var(--pto-state-muted)',
  'devui-unavailable': 'var(--pto-surface-disabled)',

  // Text
  'devui-text': 'var(--pto-foreground)',
  'devui-text-weak': 'var(--pto-foreground-secondary)',
  'devui-aide-text': 'var(--pto-foreground-muted)',
  'devui-aide-text-hover': 'var(--pto-foreground)',
  'devui-aide-text-stress': 'var(--pto-foreground-secondary)',
  'devui-placeholder': 'var(--pto-foreground-muted)',
  'devui-disabled-text': 'var(--pto-foreground-disabled)',
  'devui-light-text': 'var(--pto-fixed-light)',
  'devui-dark-text': 'var(--pto-fixed-dark)',
  'devui-link': 'var(--pto-primary)',
  'devui-link-active': 'var(--pto-primary-hover)',
  'devui-link-light': 'var(--pto-primary-hover)',
  'devui-link-light-active': 'var(--pto-primary-foreground)',

  // Borders, icons and controls
  'devui-line': 'var(--pto-border-default)',
  'devui-dividing-line': 'var(--pto-border-subtle)',
  'devui-icon-text': 'var(--pto-foreground-secondary)',
  'devui-icon-bg': 'var(--pto-surface-1)',
  'devui-icon-fill': 'var(--pto-foreground-secondary)',
  'devui-icon-fill-weak': 'var(--pto-foreground-muted)',
  'devui-icon-fill-hover': 'var(--pto-foreground)',
  'devui-icon-fill-active': 'var(--pto-primary)',
  'devui-icon-fill-active-hover': 'var(--pto-primary-hover)',
  'devui-shape-icon-fill': 'var(--pto-foreground-muted)',
  'devui-shape-icon-fill-hover': 'var(--pto-foreground-secondary)',
  'devui-shape-icon-fill-active': 'var(--pto-foreground-secondary)',
  'devui-shape-icon-fill-disabled': 'var(--pto-surface-disabled)',
  'devui-form-control-line': 'var(--pto-border-default)',
  'devui-form-control-bg': 'var(--pto-surface-1)',
  'devui-form-control-line-hover': 'var(--pto-border-strong)',
  'devui-form-control-line-active': 'var(--pto-primary)',
  'devui-form-control-line-active-hover': 'var(--pto-primary-hover)',
  'devui-form-control-interactive-outline': 'var(--pto-focus-ring)',

  // Collection states
  'devui-list-item-active-bg': 'var(--pto-state-selected)',
  'devui-list-item-active-text': 'var(--pto-foreground)',
  'devui-list-item-active-hover-bg': 'var(--pto-state-selected)',
  'devui-list-item-hover-bg': 'var(--pto-state-hover)',
  'devui-list-item-hover-text': 'var(--pto-foreground)',
  'devui-list-item-selected-bg': 'var(--pto-state-selected)',
  'devui-list-item-strip-bg': 'var(--pto-state-muted)',
  'devui-range-item-hover-bg': 'var(--pto-state-hover)',
  'devui-label-bg': 'var(--pto-state-muted)',

  // Disabled states
  'devui-disabled-bg': 'var(--pto-surface-disabled)',
  'devui-disabled-line': 'var(--pto-border-disabled)',
  'devui-primary-disabled': 'var(--pto-surface-disabled)',
  'devui-icon-fill-active-disabled': 'var(--pto-foreground-disabled)',

  // Overlay surfaces
  'devui-connected-overlay-bg': 'var(--pto-surface-1)',
  'devui-connected-overlay-line': 'var(--pto-border-default)',
  'devui-fullscreen-overlay-bg': 'var(--pto-surface-1)',
  'devui-feedback-overlay-bg': 'var(--pto-surface-3)',
  'devui-feedback-overlay-text': 'var(--pto-foreground)',
  'devui-embed-search-bg': 'var(--pto-surface-2)',
  'devui-embed-search-bg-hover': 'var(--pto-surface-3)',
  'devui-gray-form-control-bg': 'var(--pto-surface-2)',
  'devui-gray-form-control-hover-bg': 'var(--pto-surface-3)',

  // Button roles. Scoped overrides still own PTO solid/secondary/ghost form.
  'devui-primary': 'var(--pto-primary)',
  'devui-primary-hover': 'var(--pto-primary-hover)',
  'devui-primary-active': 'var(--pto-primary)',
  'devui-contrast-hover': 'var(--pto-danger)',
  'devui-contrast-active': 'var(--pto-danger)',
  'devui-contrast-disabled': 'var(--pto-surface-disabled)',
  'devui-btn-common-bg': 'var(--pto-surface-2)',
  'devui-btn-common-bg-hover': 'var(--pto-surface-3)',
  'devui-btn-common-bg-active': 'var(--pto-state-pressed)',
  'devui-btn-common-color-hover': 'var(--pto-foreground)',
  'devui-btn-common-color-active': 'var(--pto-foreground)',
  'devui-btn-common-border-color': 'var(--pto-border-subtle)',
  'devui-btn-common-border-color-hover': 'var(--pto-border-default)',
  'devui-btn-common-border-color-active': 'var(--pto-border-default)',

  // Status feedback
  'devui-danger-line': 'var(--pto-danger)',
  'devui-danger-bg': 'color-mix(in srgb, var(--pto-danger) 14%, transparent)',
  'devui-warning-line': 'var(--pto-warning)',
  'devui-warning-bg': 'color-mix(in srgb, var(--pto-warning) 16%, transparent)',
  'devui-info-line': 'var(--pto-primary)',
  'devui-info-bg': 'color-mix(in srgb, var(--pto-primary) 16%, transparent)',
  'devui-success-line': 'var(--pto-success)',
  'devui-success-bg': 'color-mix(in srgb, var(--pto-success) 14%, transparent)',
  'devui-primary-line': 'var(--pto-primary)',
  'devui-primary-bg': 'var(--pto-state-selected)',
  'devui-default-line': 'var(--pto-border-default)',
  'devui-default-bg': 'var(--pto-background)',

  // Typography
  'devui-font-size': 'var(--pto-font-size-body)',
  'devui-font-size-card-title': 'var(--pto-font-size-title-2)',
  'devui-font-size-page-title': 'var(--pto-font-size-title-2)',
  'devui-font-size-modal-title': 'var(--pto-font-size-title-2)',
  'devui-font-size-price': 'var(--pto-font-size-title-1)',
  'devui-font-size-data-overview': 'var(--pto-font-size-display-lg)',
  'devui-font-size-icon': 'var(--pto-font-size-title-2)',
  'devui-font-size-sm': 'var(--pto-font-size-body-sm)',
  'devui-font-size-md': 'var(--pto-font-size-body)',
  'devui-font-size-lg': 'var(--pto-font-size-title-2)',
  'devui-font-title-weight': 'var(--pto-font-weight-semibold)',
  'devui-font-content-weight': 'var(--pto-font-weight-regular)',
  'devui-line-height-base': 'var(--pto-line-height-body)',

  // Radius and shadow
  'devui-border-radius': 'var(--pto-radius-md)',
  'devui-border-radius-feedback': 'var(--pto-radius-lg)',
  'devui-border-radius-card': 'var(--pto-radius-lg)',
  'devui-border-radius-full': 'var(--pto-radius-round)',
  'devui-shadow': 'var(--pto-shadow-color-modal)',
  'devui-light-shadow': 'var(--pto-shadow-color-control)',
  'devui-connected-overlay-shadow': 'var(--pto-shadow-color-overlay)',
  'devui-feedback-overlay-shadow': 'var(--pto-shadow-color-overlay)',
  'devui-shadow-length-base': 'var(--pto-shadow-length-control)',
  'devui-shadow-length-connected-overlay': 'var(--pto-shadow-length-overlay)',
  'devui-shadow-length-hover': 'var(--pto-shadow-length-overlay)',
  'devui-shadow-length-feedback-overlay': 'var(--pto-shadow-length-overlay)',
  'devui-shadow-length-fullscreen-overlay': 'var(--pto-shadow-length-modal)',

  // Motion and stack order
  'devui-animation-duration-fast': 'var(--pto-duration-fast)',
  'devui-animation-duration-base': 'var(--pto-duration-base)',
  'devui-animation-duration-slow': 'var(--pto-duration-slow)',
  'devui-animation-ease-in-smooth': 'var(--pto-easing-default)',
  'devui-animation-ease-in': 'var(--pto-easing-default)',
  'devui-animation-ease-out': 'var(--pto-easing-out)',
  'devui-animation-ease-in-out': 'var(--pto-easing-default)',
  'devui-animation-ease-in-out-smooth': 'var(--pto-easing-default)',
  'devui-z-index-function-widget': '10',
  'devui-z-index-dropdown': 'var(--pto-z-dropdown)',
  'devui-z-index-pop-up': 'var(--pto-z-overlay)',
  'devui-z-index-modal': 'var(--pto-z-modal)',
  'devui-z-index-full-page-overlay': 'var(--pto-z-toast)',
};

/**
 * Produces only PTO-owned variables and mapped DevUI overrides. Phase 3 is
 * responsible for merging this over devuiLightTheme/devuiDarkTheme and
 * constructing the Theme instance.
 */
export const createPtoMappedThemeData = (mode: PtoThemeMode): PtoThemeData => ({
  ...ptoFoundationThemeData,
  ...ptoPrimitiveThemeData[mode],
  ...ptoSemanticThemeData[mode],
  ...ptoComponentThemeData,
  ...ptoDevuiThemeMap,
});
