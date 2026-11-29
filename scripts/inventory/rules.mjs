// Classification rules for the inventory: legacy class -> category + planned kit replacement.
// First matching rule wins, so put exact names before broad patterns.
// Planned kit names follow docs/ROADMAP.md; "—" means "drop, not needed".

import { readFileSync } from 'node:fs';

const R = (pattern, category, replacement) => ({ pattern, category, replacement });

// Font Awesome class -> kit icon, from the sprite manifest (src/icons/icons.json)
const ICONS = JSON.parse(readFileSync(new URL('../../src/icons/icons.json', import.meta.url), 'utf8')).icons;
const FA_TO_ICON = new Map(Object.entries(ICONS).flatMap(([name, { fa }]) => fa.map((cls) => [cls, name])));

export const RULES = [
  // ---- Ace layout shell
  R(/^(main-container(-inner)?|main-content|page-content|page-header)$/, 'ace', '`ak-shell` / `ak-page`'),
  R(/^(navbar|navbar-.+|ace-nav|brand|user-info|user-menu|light-blue)$/, 'ace', '`ak-topbar`'),
  R(/^(sidebar.*|nav-list|submenu|menu-(min|text|icon)|arrow|hsub|menu-toggler)$/, 'ace', '`ak-sidebar`'),
  R(/^(breadcrumbs?(-fixed)?)$/, 'ace', '`ak-breadcrumbs`'),
  R(/^widget-(box|header|body|main|toolbar|title|toolbox|color-.+)$/, 'ace', '`ak-card` (`__header`, `__toolbar`, `__body`)'),
  R(/^header-color-.+$/, 'ace', 'модификатор `ak-card--{tone}`'),
  R(/^(ace|ace-checkbox(-\d)?|ace-switch(-\d)?|lbl)$/, 'ace', '`ak-checkbox` / `ak-switch`'),
  R(/^(ace-spinner|touch-spinner|spinner-.+)$/, 'ace', '`ak-stepper`'),
  R(/^(infobox.*|profile-.+|timeline-.+|itemdiv|dialogs)$/, 'ace', '— (по необходимости)'),
  R(/^dropdown-(success|info|warning|danger|primary|caret|light|lighter|close|navbar|colorpicker)$/, 'ace', '`ak-dropdown` (тон через токены)'),
  R(/^btn-(app|white|light|grey|yellow|purple|pink|inverse|minier|round|flat)$/, 'ace', '`ak-btn` + модификатор'),
  R(/^label-(inverse|grey|light|pink|purple|yellow|lg|xlg|sm)$/, 'ace', '`ak-badge` + тон'),
  R(/^(bigger|smaller|lighter|bolder|normal)(-\d+)?$/, 'utility', 'типографические токены / `ak-text-*`'),
  R(/^(width|height)-(auto|\d+)$/, 'utility', '`ak-w-*` или локальный CSS'),
  R(/^(no-(border|padding|margin|skin|hover)|padding-\d+|(no-)?margin-\d+|align-(left|right|center|top|middle|bottom)|middle|center|left|right|inline|block|position-relative)$/, 'utility', 'утилиты `ak-*` / локальный CSS'),
  R(/^(grey|red|blue|green|orange|purple|pink|dark|white|light-(grey|red|blue|green|orange))$/, 'utility', '`ak-text-{tone}`'),
  R(/^(login-(layout|container|box)|social-login|toolbar|widget-shadow)$/, 'ace', '`ak-login`'),
  R(/^(input-icon(-right|-left)?)$/, 'ace', '`ak-input` с иконкой'),
  R(/^dropdown-(yellow|pink|purple|grey)$/, 'ace', '`ak-dropdown` (тон через токены)'),
  R(/^(space(-\d+)?|hr(-\d+)?|hr-(dotted|double))$/, 'utility', '`ak-stack` gap / `<hr class="ak-divider">`'),
  R(/^lt-ie\d$/, 'utility', '— убрать (условные комментарии IE)'),
  R(/^fa-on-right$/, 'icons', '`ak-icon--end`'),

  // ---- Bootstrap 3 grid & helpers
  R(/^(row|container(-fluid)?|clearfix)$/, 'grid', '`ak-grid` / `ak-stack`'),
  R(/^col-(xs|sm|md|lg)-(offset-|push-|pull-)?\d+$/, 'grid', '`ak-grid` колонки'),
  R(/^(pull-(left|right)|hidden(-(xs|sm|md|lg|print))?|visible-.+|show|hide|sr-only|text-(left|right|center|nowrap))$/, 'grid', 'утилиты `ak-*`'),

  // ---- Bootstrap 3 components
  R(/^(btn|btn-(default|primary|success|info|warning|danger|link|block|xs|sm|lg)|btn-group(-.+)?|btn-toolbar)$/, 'bootstrap', '`ak-btn`, `ak-btn-group`'),
  R(/^(form-(group|control|inline|horizontal|control-static)|control-label|help-block|input-(group(-.+)?|sm|lg|mini|small|medium|large|xlarge|xxlarge)|has-(error|success|warning)|checkbox|radio)$/, 'bootstrap', '`ak-field`, `ak-input`, `ak-input-group`'),
  R(/^(table(-.+)?)$/, 'bootstrap', '`ak-table`'),
  R(/^(label|label-(default|primary|success|info|warning|danger)|badge(-.+)?)$/, 'bootstrap', '`ak-badge`'),
  R(/^(alert|alert-(success|info|warning|danger|block|dismissable))$/, 'bootstrap', '`ak-alert`'),
  R(/^(dropdown(-menu|-toggle|-header|-backdrop)?|dropup|caret|divider)$/, 'bootstrap', '`ak-dropdown` (popover API)'),
  R(/^(nav|nav-(tabs|pills|stacked|justified)|tab-(content|pane)|tabbable)$/, 'bootstrap', '`ak-tabs`'),
  R(/^(modal(-.+)?|close)$/, 'bootstrap', '`ak-modal` на `<dialog>`'),
  R(/^(pagination|pager)$/, 'bootstrap', '`ak-pagination`'),
  R(/^(panel(-.+)?|well(-.+)?)$/, 'bootstrap', '`ak-card`'),
  R(/^(list-(unstyled|inline|group(-item)?))$/, 'bootstrap', 'утилиты `ak-*`'),
  R(/^(progress(-bar)?|tooltip|popover)$/, 'bootstrap', '`ak-progress` / `ak-tooltip`'),
  R(/^text-(muted|primary|success|info|warning|danger)$/, 'bootstrap', '`ak-text-{tone}`'),
  R(/^(lead|small|h[1-6])$/, 'bootstrap', 'типографика kit'),

  // ---- State classes toggled by JS
  R(/^(active|open|disabled|in|fade|collapse|collapsed|selected|checked|no-js|menu-min|navbar-fixed|breadcrumbs-fixed)$/, 'state', 'aria-атрибуты / `is-*` в kit'),

  // ---- Icons
  R(/^(fa|fa-.+|icon-.+|glyphicon(-.+)?)$/, 'icons', '`ak-icon` (SVG-спрайт), временно FA4'),

  // ---- Plugin hooks
  R(/^(select2.*|chosen.*)$/, 'plugin', 'Tom Select-адаптер'),
  R(/^(date-picker|datepicker|daterange.*|timepicker.*|bootstrap-timepicker.*)$/, 'plugin', '`input[type=date/time]` / `ak-date`'),
  R(/^(ckeditor.*|cke_.+)$/, 'plugin', 'CKEditor 5 / TipTap (отдельный трек)'),
  R(/^(CodeMirror.*)$/, 'plugin', 'CodeMirror 6'),
  R(/^(DualListbox|bootstrap-duallistbox.*)$/, 'plugin', '`ak-transfer`'),
  R(/^(tagsInput|tags|tag)$/, 'plugin', 'Tom Select (create)'),
  R(/^(fileManager.*|elfinder.*)$/, 'plugin', 'elFinder (изолированно)'),
  R(/^(colorpicker.*)$/, 'plugin', '`input[type=color]`'),
  R(/^(knob|autosize|limited|input-mask.*)$/, 'plugin', 'нативные средства'),
  R(/^(ui-.+)$/, 'plugin', 'jQuery UI → SortableJS / нативно')
];

export function classify(name) {
  if (FA_TO_ICON.has(name)) return { category: 'icons', replacement: `\`ak-icon\` \`#${FA_TO_ICON.get(name)}\`` };
  if (/^(fa|icon)-/.test(name) && !/^fa-(\dx|lg|fw|spin|on-right)$/.test(name)) return { category: 'icons', replacement: '⚠ нет в спрайте — добавить в src/icons/icons.json' };
  for (const rule of RULES) if (rule.pattern.test(name)) return { category: rule.category, replacement: rule.replacement };
  return { category: 'project', replacement: 'проверить вручную' };
}

// jQuery-style plugin method names to look for in JS (`.name(`).
export const PLUGINS = {
  select2: { lib: 'Select2', replacement: 'Tom Select-адаптер' },
  datepicker: { lib: 'bootstrap-datepicker', replacement: '`input[type=date]` / `ak-date`' },
  daterangepicker: { lib: 'daterangepicker', replacement: '`ak-date` (диапазон)' },
  timepicker: { lib: 'bootstrap-timepicker', replacement: '`input[type=time]`' },
  colorpicker: { lib: 'bootstrap-colorpicker', replacement: '`input[type=color]`' },
  bootstrapDualListbox: { lib: 'bootstrap-duallistbox', replacement: '`ak-transfer`' },
  ace_spinner: { lib: 'Ace / FuelUX spinner', replacement: '`ak-stepper`' },
  spinner: { lib: 'FuelUX spinner', replacement: '`ak-stepper`' },
  knob: { lib: 'jQuery Knob', replacement: '— убрать' },
  inputlimiter: { lib: 'jquery.inputlimiter', replacement: '`maxlength` + счётчик `ak-field`' },
  autosize: { lib: 'jquery.autosize', replacement: 'CSS `field-sizing: content`' },
  mask: { lib: 'maskedinput', replacement: 'imask' },
  typeahead: { lib: 'typeahead-bs2', replacement: '— убрать / Tom Select' },
  elfinder: { lib: 'elFinder', replacement: 'оставить изолированно' },
  sortable: { lib: 'jQuery UI Sortable', replacement: 'SortableJS' },
  draggable: { lib: 'jQuery UI Draggable', replacement: 'SortableJS / нативный DnD' },
  dialog: { lib: 'jQuery UI Dialog', replacement: '`ak-modal`' },
  datepickerUi: { lib: 'jQuery UI Datepicker', replacement: '`ak-date`' },
  tooltip: { lib: 'Bootstrap tooltip', replacement: '`ak-tooltip`' },
  popover: { lib: 'Bootstrap popover', replacement: '`ak-popover` (popover API)' },
  modal: { lib: 'Bootstrap modal', replacement: '`ak-modal` на `<dialog>`' },
  tab: { lib: 'Bootstrap tab', replacement: '`ak-tabs`' },
  dropdown: { lib: 'Bootstrap dropdown', replacement: '`ak-dropdown`' },
  collapse: { lib: 'Bootstrap collapse', replacement: '`<details>` / `ak-collapse`' },
  tagsInput: { lib: 'jquery.tagsinput', replacement: 'Tom Select (create)' },
  chosen: { lib: 'Chosen', replacement: 'Tom Select-адаптер' },
  'CKEDITOR.replace': { lib: 'CKEditor 4', replacement: 'CKEditor 5 / TipTap' },
  'CodeMirror.fromTextArea': { lib: 'CodeMirror 5', replacement: 'CodeMirror 6' },
  CodeMirror: { lib: 'CodeMirror 5', replacement: 'CodeMirror 6' },
  Sortable: { lib: 'SortableJS', replacement: 'оставить' },
  Swiper: { lib: 'Swiper', replacement: '—' }
};
