<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { infinityTheme, ptoDarkTheme, ptoLightTheme, ThemeServiceInit } from 'devui-theme';
import '@devui/theme/theme-collection/pto-theme/pto-skin.css';
import './gallery.css';

const activeTheme = ref('dark');
const activeThemeLabel = computed(() => (activeTheme.value === 'dark' ? 'PTO Dark' : 'PTO Light'));
let themeService;
let previousTheme = infinityTheme;

const applyTheme = (mode) => {
  activeTheme.value = mode;
  if (themeService) {
    themeService.applyTheme(mode === 'dark' ? ptoDarkTheme : ptoLightTheme);
  }
};

/* Gray scale swatches read the applied theme's primitive values, annotated
   with the semantic surface roles that map onto the corresponding steps. */
const grayRoles = {
  1: 'Background',
  2: 'Elevated',
  3: 'Surface 1',
  4: 'Surface 2',
  5: 'Surface 3',
  6: 'Surface 4',
};
const themeTick = ref(0);

const graySteps = computed(() => {
  void themeTick.value;
  void activeTheme.value;
  return Array.from({ length: 12 }, (_, i) => {
    const name = `--pto-gray-${i + 1}`;
    const color =
      typeof document === 'undefined' ? '' : getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return { n: i + 1, color, role: grayRoles[i + 1] || '' };
  });
});

const inputEmpty = ref('');
const inputFilled = ref('Ascend operator trace');
const inputDisabled = ref('Unavailable in this run');
const inputError = ref('invalid://trace');
const inputReadonly = ref('run-2026-08-17-001');

const checkboxDefault = ref(false);
const checkboxChecked = ref(true);
const tabValue = ref('overview');
const defaultTabValue = ref('d-overview');
const dataTabValue = ref('kernels');

const selectValue = ref('npu-0');
const selectLongValue = ref('long');
const selectDisabledValue = ref('npu-2');
const formBackend = ref('ascend');
const dataFilter = ref('all');
const selectOptions = [
  { name: 'NPU 0 · Primary compute', value: 'npu-0' },
  { name: 'NPU 1 · Communication', value: 'npu-1' },
  { name: 'NPU 2 · Maintenance', value: 'npu-2', disabled: true },
  {
    name: 'A deliberately long accelerator target name used to verify truncation behavior',
    value: 'long',
  },
];

const modalVisible = ref(false);
const formName = ref('profile-run-042');
const formRemember = ref(true);
const searchValue = ref('');

const tableRef = ref();
const tableRows = ref([
  { id: 'op-01', operator: 'FlashAttentionScore', device: 'NPU 0', duration: '1.82 ms', status: 'Ready' },
  { id: 'op-02', operator: 'AllGather · tensor_parallel_group_0', device: 'NPU 1', duration: '3.41 ms', status: 'Selected' },
  {
    id: 'op-03',
    operator: 'GroupedMatMul with a deliberately long operator label for ellipsis QA',
    device: 'NPU 0',
    duration: '5.76 ms',
    status: 'Running',
  },
  { id: 'op-04', operator: 'RmsNorm', device: 'NPU 3', duration: '0.48 ms', status: 'Ready' },
]);

onMounted(async () => {
  const existingService = window.devuiThemeService;
  previousTheme = (existingService && existingService.currentTheme) || infinityTheme;
  themeService =
    existingService ||
    ThemeServiceInit(
      {
        'pto-light-theme': ptoLightTheme,
        'pto-dark-theme': ptoDarkTheme,
      },
      'pto-dark-theme'
    );
  applyTheme('dark');
  await nextTick();
  themeTick.value += 1;
  const tableStore = tableRef.value && tableRef.value.store;
  if (tableStore) {
    tableStore.toggleRowSelection(tableRows.value[1], true, 1);
  }
});

onBeforeUnmount(() => {
  if (themeService) {
    themeService.applyTheme(previousTheme || infinityTheme);
  }
});
</script>

<template>
  <div
    class="pto-gallery"
    :data-theme-mode="activeTheme"
  >
    <header class="pto-gallery__hero">
      <div>
        <p class="pto-gallery__eyebrow">
          PTO SKIN · DESIGN QA
        </p>
        <h1>PTO × Vue DevUI</h1>
        <p class="pto-gallery__lead">
          A scoped, token-driven production skin proof of concept. Seven representative components preserve Vue DevUI behavior while
          adopting PTO's dense workstation language.
        </p>
      </div>
      <div class="pto-gallery__hero-meta">
        <div
          class="pto-gallery__switch"
          role="group"
          aria-label="PTO theme"
        >
          <d-button
            variant="text"
            color="secondary"
            :class="{ 'is-current': activeTheme === 'light' }"
            :aria-pressed="activeTheme === 'light'"
            @click="applyTheme('light')"
          >
            Light
          </d-button>
          <d-button
            variant="text"
            color="secondary"
            :class="{ 'is-current': activeTheme === 'dark' }"
            :aria-pressed="activeTheme === 'dark'"
            @click="applyTheme('dark')"
          >
            Dark
          </d-button>
        </div>
        <div class="pto-gallery__status">
          <span class="pto-gallery__status-dot" />
          <span>MVP · 7 components approved by Design QA</span>
        </div>
      </div>
    </header>

    <div class="pto-gallery__layout">
      <aside
        class="pto-gallery__rail"
        aria-label="Gallery sections"
      >
        <div class="pto-gallery__rail-theme">
          {{ activeThemeLabel }}
        </div>
        <a href="#foundation">Foundation</a>
        <a href="#button">Button</a>
        <a href="#input">Input</a>
        <a href="#checkbox">Checkbox</a>
        <a href="#tabs">Tabs</a>
        <a href="#select">Select</a>
        <a href="#modal">Modal</a>
        <a href="#table">Table</a>
        <a href="#form-scene">Form Scene</a>
        <a href="#data-scene">Data Tool Scene</a>
      </aside>

      <main class="pto-gallery__main">
        <section
          id="foundation"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                FOUNDATION
              </p>
              <h2>Visual grammar</h2>
            </div>
            <span class="pto-gallery__source">PTO_SPEC</span>
          </div>

          <div class="pto-gallery__foundation-grid">
            <article class="pto-gallery__specimen pto-gallery__type-panel">
              <h3>Typography</h3>
              <p class="is-display">
                Display · 28px / 600 — landing and hero
              </p>
              <p class="is-title-1">
                Title 1 · 20px / 600 — page and section titles
              </p>
              <p class="is-title">
                Title 2 · 16px / 600 — modal and panel titles
              </p>
              <p class="is-body">
                Body · 14px / 400 — prose, help and form copy
              </p>
              <p class="is-body-sm">
                Body small · 12px / 400 — dense tables and metadata
              </p>
              <p class="is-label">
                Label · 12px / 500 — buttons, form labels, tabs
              </p>
              <p class="is-micro">
                Micro · 11px / 500 — badges and eyebrows only
              </p>
              <code>Mono · 12px / 500 — run_042 / kernel_id</code>
            </article>

            <article class="pto-gallery__specimen">
              <h3>Geometry</h3>
              <dl class="pto-gallery__metrics">
                <div><dt>Radius</dt><dd>6 · 8 · 12 · 16</dd></div>
                <div><dt>Spacing</dt><dd>4 · 8 · 12 · 16 · 20 · 24</dd></div>
                <div><dt>Button</dt><dd>30 · 36 · 42</dd></div>
                <div><dt>Input / Select</dt><dd>34px</dd></div>
                <div><dt>Table row</dt><dd>36px</dd></div>
              </dl>
            </article>

            <article class="pto-gallery__specimen pto-gallery__gray-panel">
              <h3>Gray scale · surface roles</h3>
              <div class="pto-gallery__gray-scale">
                <div
                  v-for="g in graySteps"
                  :key="g.n"
                  class="pto-gallery__gray-cell"
                >
                  <div
                    class="pto-gallery__gray-step"
                    :style="{ background: g.color }"
                  >
                    <span class="pto-gallery__gray-name">gray-{{ g.n }}</span>
                    <code class="pto-gallery__gray-hex">{{ g.color }}</code>
                  </div>
                  <span
                    v-if="g.role"
                    class="pto-gallery__gray-role"
                  >
                    {{ g.role }}
                  </span>
                </div>
              </div>
              <div
                class="pto-gallery__semantic-row"
                aria-label="Semantic status colors"
              >
                <span class="is-primary">Primary</span>
                <span class="is-success">Success</span>
                <span class="is-warning">Warning</span>
                <span class="is-danger">Danger</span>
              </div>
            </article>
          </div>
        </section>

        <section
          id="button"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMPONENT 01
              </p><h2>Button</h2>
            </div>
            <span class="pto-gallery__source">PTO_SPEC</span>
          </div>
          <article class="pto-gallery__specimen">
            <h3>Variants</h3>
            <div class="pto-gallery__row">
              <d-button
                variant="solid"
                color="primary"
              >
                Run profile
              </d-button>
              <d-button
                variant="solid"
                color="secondary"
              >
                Save draft
              </d-button>
              <d-button
                variant="outline"
                color="primary"
              >
                Inspect
              </d-button>
              <d-button
                variant="text"
                color="secondary"
              >
                Dismiss
              </d-button>
              <d-button
                variant="solid"
                color="danger"
              >
                Delete run
              </d-button>
            </div>
          </article>
          <div class="pto-gallery__split">
            <article class="pto-gallery__specimen">
              <h3>Sizes</h3>
              <div class="pto-gallery__row is-bottom-aligned">
                <d-button size="sm">
                  Small
                </d-button>
                <d-button>Medium</d-button>
                <d-button size="lg">
                  Large
                </d-button>
              </div>
            </article>
            <article class="pto-gallery__specimen">
              <h3>States</h3>
              <div class="pto-gallery__row">
                <d-button
                  variant="solid"
                  color="primary"
                  loading
                >
                  Loading
                </d-button>
                <d-button
                  variant="solid"
                  color="primary"
                  disabled
                >
                  Disabled
                </d-button>
                <d-button
                  variant="text"
                  color="secondary"
                  icon="search"
                  aria-label="Search"
                />
              </div>
              <p class="pto-gallery__hint">
                Hover, press and keyboard-focus any enabled control.
              </p>
            </article>
          </div>
        </section>

        <section
          id="input"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMPONENT 02
              </p><h2>Input</h2>
            </div>
            <span class="pto-gallery__source">PTO_SPEC</span>
          </div>
          <article class="pto-gallery__specimen">
            <div class="pto-gallery__control-grid">
              <label>
                <span>Empty / placeholder</span>
                <d-input
                  v-model="inputEmpty"
                  placeholder="Search operators…"
                  prefix="search"
                />
              </label>
              <label><span>Filled / clearable</span><d-input
                v-model="inputFilled"
                clearable
              /></label>
              <label><span>Read-only</span><d-input
                v-model="inputReadonly"
                readonly
              /></label>
              <label><span>Disabled</span><d-input
                v-model="inputDisabled"
                disabled
              /></label>
              <label><span>Error</span><d-input
                v-model="inputError"
                error
              /></label>
              <label><span>Large</span><d-input
                v-model="inputEmpty"
                size="lg"
                placeholder="Large input"
              /></label>
            </div>
            <p class="pto-gallery__hint">
              Tab into controls to verify the 3px focus-visible ring.
            </p>
          </article>
        </section>

        <section
          id="checkbox"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMPONENT 03
              </p><h2>Checkbox</h2>
            </div>
            <span class="pto-gallery__source">PTO_SPEC + SHADCN_REFERENCE</span>
          </div>
          <article class="pto-gallery__specimen">
            <div class="pto-gallery__checkbox-grid">
              <d-checkbox
                v-model="checkboxDefault"
                label="Unchecked"
              />
              <d-checkbox
                v-model="checkboxChecked"
                label="Checked"
              />
              <d-checkbox
                :model-value="false"
                :half-checked="true"
                label="Indeterminate"
              />
              <d-checkbox
                :model-value="false"
                disabled
                label="Disabled"
              />
              <d-checkbox
                :model-value="true"
                disabled
                label="Disabled checked"
              />
            </div>
          </article>
        </section>

        <section
          id="tabs"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMPONENT 04
              </p><h2>Tabs</h2>
            </div>
            <span class="pto-gallery__source">PTO_PATTERN + SHADCN_REFERENCE</span>
          </div>
          <article class="pto-gallery__specimen">
            <d-tabs
              v-model="tabValue"
              type="options"
            >
              <d-tab
                id="overview"
                title="Overview"
              >
                <p class="pto-gallery__tab-copy">
                  Neutral segmented selection is the PTO identity checkpoint.
                </p>
              </d-tab>
              <d-tab
                id="timeline"
                title="Timeline"
              >
                <p class="pto-gallery__tab-copy">
                  Timeline content.
                </p>
              </d-tab>
              <d-tab
                id="evidence"
                title="Evidence"
              >
                <p class="pto-gallery__tab-copy">
                  Evidence content.
                </p>
              </d-tab>
              <d-tab
                id="disabled"
                title="Disabled"
                disabled
              >
                <p>Disabled content.</p>
              </d-tab>
            </d-tabs>
          </article>
          <article class="pto-gallery__specimen">
            <p class="pto-gallery__tab-copy">
              Default type (tabs) — unified to the same segmented identity.
            </p>
            <d-tabs v-model="defaultTabValue">
              <d-tab
                id="d-overview"
                title="Overview"
              />
              <d-tab
                id="d-timeline"
                title="Timeline"
              />
              <d-tab
                id="d-disabled"
                title="Disabled"
                disabled
              />
            </d-tabs>
          </article>
        </section>

        <section
          id="select"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMPONENT 05
              </p><h2>Select</h2>
            </div>
            <span class="pto-gallery__source">PTO_PATTERN + SHADCN_REFERENCE</span>
          </div>
          <article class="pto-gallery__specimen">
            <div class="pto-gallery__control-grid">
              <label>
                <span>Default / selected</span>
                <d-select
                  v-model="selectValue"
                  :options="selectOptions"
                  option-disabled-key="disabled"
                  menu-class="pto-gallery-select-menu"
                />
              </label>
              <label>
                <span>Long text</span>
                <d-select
                  v-model="selectLongValue"
                  :options="selectOptions"
                  menu-class="pto-gallery-select-menu"
                />
              </label>
              <label><span>Disabled</span><d-select
                v-model="selectDisabledValue"
                :options="selectOptions"
                disabled
              /></label>
              <label class="pto-gallery__force-select-error">
                <span>Error visual</span>
                <d-select
                  v-model="selectValue"
                  :options="selectOptions"
                />
              </label>
            </div>
            <p class="pto-gallery__hint">
              Open the first menu to inspect option hover, selected, disabled and overlay states.
            </p>
          </article>
        </section>

        <section
          id="modal"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMPONENT 06
              </p><h2>Modal</h2>
            </div>
            <span class="pto-gallery__source">GRAMMAR_DERIVED + SHADCN_REFERENCE</span>
          </div>
          <article class="pto-gallery__specimen pto-gallery__modal-launcher">
            <div>
              <h3>Long title, long body, overlay and footer actions</h3>
              <p>Open the actual teleported DevUI Modal to verify surface hierarchy, close affordance and focus behavior.</p>
            </div>
            <d-button
              variant="solid"
              color="primary"
              @click="modalVisible = true"
            >
              Open modal
            </d-button>
          </article>
          <d-modal
            v-model="modalVisible"
            title="Create profiling snapshot with reproducible runtime evidence"
            :draggable="false"
            style="width: min(540px, calc(100vw - 32px))"
          >
            <p class="pto-gallery__modal-copy">
              This snapshot preserves operator timing, tensor shapes and runtime metadata for later review. The long body validates readable
              14px copy and stable vertical rhythm without turning the dialog into a consumer-scale card.
            </p>
            <template #footer>
              <d-modal-footer>
                <d-button
                  variant="text"
                  color="secondary"
                  @click="modalVisible = false"
                >
                  Cancel
                </d-button>
                <d-button
                  variant="solid"
                  color="primary"
                  @click="modalVisible = false"
                >
                  Create snapshot
                </d-button>
              </d-modal-footer>
            </template>
          </d-modal>
        </section>

        <section
          id="table"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMPONENT 07
              </p><h2>Table</h2>
            </div>
            <span class="pto-gallery__source">PTO_SPEC + PTO_PATTERN</span>
          </div>
          <article class="pto-gallery__specimen pto-gallery__table-wrap">
            <d-table
              ref="tableRef"
              :data="tableRows"
              row-key="id"
              size="sm"
              header-bg
            >
              <d-column
                type="checkable"
                width="42"
              />
              <d-column
                field="operator"
                header="Operator"
                min-width="280"
                show-overflow-tooltip
              />
              <d-column
                field="device"
                header="Device"
                width="120"
              />
              <d-column
                field="duration"
                header="Duration"
                width="110"
              />
              <d-column
                field="status"
                header="Status"
                width="110"
              />
            </d-table>
          </article>
          <div class="pto-gallery__split">
            <article class="pto-gallery__specimen">
              <h3>Empty</h3>
              <d-table
                :data="[]"
                empty="No profiling records yet"
              >
                <d-column
                  field="operator"
                  header="Operator"
                />
              </d-table>
            </article>
            <article class="pto-gallery__specimen">
              <h3>State coverage</h3>
              <ul class="pto-gallery__state-list">
                <li>Header and quiet separators</li>
                <li>36px dense rows</li>
                <li>Hover-enabled row</li>
                <li>Selected row via check state</li>
                <li>Long-text ellipsis and empty state</li>
              </ul>
            </article>
          </div>
        </section>

        <section
          id="form-scene"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMBINATION A
              </p><h2>Form Scene</h2>
            </div>
            <span class="pto-gallery__source">PTO_SPEC + GRAMMAR_DERIVED</span>
          </div>
          <article class="pto-gallery__scene pto-gallery__form-scene">
            <div class="pto-gallery__scene-heading">
              <div><h3>New profiling run</h3><p>Configure a compact runtime capture.</p></div>
              <span>Draft</span>
            </div>
            <div class="pto-gallery__scene-form">
              <label><span>Run name</span><d-input v-model="formName" /></label>
              <label>
                <span>Backend</span>
                <d-select
                  v-model="formBackend"
                  :options="[
                    { name: 'Ascend NPU', value: 'ascend' },
                    { name: 'CUDA GPU', value: 'cuda' },
                  ]"
                />
              </label>
              <d-checkbox
                v-model="formRemember"
                label="Keep runtime evidence after completion"
              />
            </div>
            <div class="pto-gallery__scene-actions">
              <d-button
                variant="text"
                color="secondary"
              >
                Cancel
              </d-button>
              <d-button
                variant="solid"
                color="primary"
                @click="modalVisible = true"
              >
                Review in modal
              </d-button>
            </div>
          </article>
        </section>

        <section
          id="data-scene"
          class="pto-gallery__section"
        >
          <div class="pto-gallery__section-heading">
            <div>
              <p class="pto-gallery__eyebrow">
                COMBINATION B
              </p><h2>Data Tool Scene</h2>
            </div>
            <span class="pto-gallery__source">PTO_PATTERN</span>
          </div>
          <article class="pto-gallery__scene pto-gallery__data-scene">
            <div class="pto-gallery__data-toolbar">
              <d-input
                v-model="searchValue"
                placeholder="Search operators"
                prefix="search"
              />
              <d-select
                v-model="dataFilter"
                :options="[{ name: 'All devices', value: 'all' }, { name: 'NPU 0', value: 'npu0' }]"
              />
              <d-button
                variant="solid"
                color="primary"
              >
                Export trace
              </d-button>
            </div>
            <d-tabs
              v-model="dataTabValue"
              type="options"
              :show-content="false"
            >
              <d-tab
                id="kernels"
                title="Kernels"
              />
              <d-tab
                id="communication"
                title="Communication"
              />
              <d-tab
                id="memory"
                title="Memory"
              />
            </d-tabs>
            <d-table
              :data="tableRows.slice(0, 3)"
              row-key="id"
              size="sm"
              header-bg
            >
              <d-column
                field="operator"
                header="Operator"
                min-width="280"
              />
              <d-column
                field="device"
                header="Device"
                width="120"
              />
              <d-column
                field="duration"
                header="Duration"
                width="110"
              />
            </d-table>
          </article>
        </section>
      </main>
    </div>
  </div>
</template>
