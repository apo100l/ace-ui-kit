# Changelog

## 0.12.0 — 2026-12-06

Icons the «Сельская новь» admin needs to drop Font Awesome (sprite: 57 → 69 icons):

- `chevron-right`, `chevron-left` (`fa-angle-right/left`), `arrow-up`, `arrow-down`, `layout-grid`
  (`fa-th-large`), `code`, `network` (`fa-sitemap`), `folder-open`, `history`, `clock`, `undo-2`
  (`fa-undo`), `circle-question-mark` (`fa-question-circle`). Each lists the Font Awesome classes it
  replaces in `icons.json`.

## 0.11.0 — 2026-12-03

What smart-ek's top bar needs to leave the legacy `.navbar` for the kit's `.ak-app` shell:

- `.ak-topbar__start` — the brand cell (menu button + brand): as wide as the sidebar on wide screens, on
  `--ak-topbar-brand-bg` (the darker cell of `ace`, transparent in the other palettes).
- `.ak-topbar__label` > `.ak-topbar__caption` + value — two lines in a top-bar button («Ресурс» /
  smart-ek.ru, «Вы вошли как» / name); the value is cut with an ellipsis, the caption is hidden under 768px.
- Ghost buttons in `.ak-topbar` use the regular weight: they are chrome, not actions.
- Drawer of `.ak-app` under 992px: a backdrop dims the page (a click on it closes the drawer), page
  scroll is locked, focus moves into the drawer on open, widening the window past 992px closes it.
- Storybook: Examples / Screens use the brand cell and a labelled top-bar button.

## 0.10.0 — 2026-12-03

The «rows» navigation for the kit's own `.ak-nav`, so a sidebar menu can leave the legacy `.nav-list`:

- `<html data-ak-nav="rows">` now also restyles `ul.ak-nav` / `a.ak-nav__item` / `details.ak-nav__group`
  (`components/_nav-rows.scss`, in `ace-ui-kit/css`): edge-to-edge rows with hairlines, the current page
  (`aria-current="page"`) as a pale blue band with semibold link-blue text, a group's children on the
  ground tone indented under the parent's text, `.ak-nav__label` as a row, `.ak-sidebar` on the surface
  tone. Same geometry and colours as the compat `.nav-list` rows; light, dark and `ace`.
- `--ak-nav-rows-active-bg` / `--ak-nav-rows-active-fg` moved from `compat.css` to the main stylesheet.
- Compat: a Font Awesome `<i class="fa …">` first in an `.ak-nav__item` is sized and toned like `.ak-icon`
  (menus whose icons still come from config as FA classes).
- Storybook: Components / Navigation → Pills, Rows.

## 0.9.0 — 2026-12-01

Form controls that replace select2 and bootstrap-datepicker in smart-ek (no jQuery):

- Combobox — `<select data-ak-combobox>`: the native select is enhanced by `init()` (or `comboboxes()`)
  with a search field, a listbox popover in the top layer (not clipped by dialogs or scrolling cards,
  flips up near the bottom of the screen), `<optgroup>` headings and a muted second line from
  `data-ak-description` on an option. `multiple` shows the values as chips (Backspace removes the last
  one), `data-ak-combobox="tags"` also lets the user add values (Enter or «,»). The select stays in the
  form and posts the value; its `id` moves to the text input so `<label for>` keeps working;
  `aria-describedby` / `aria-invalid` / `required` move with it. ARIA combobox pattern with
  `aria-activedescendant`; ↓/↑, Enter, Escape (doesn't close a surrounding dialog), Alt+↓/↑.
  After changing the select from code dispatch `change` or call `refreshCombobox(select)`.
- Date — `input[data-ak-date]` in an `.ak-input-group` with a `[data-ak-date-open]` button: the field
  keeps the site format (`dd.mm.yyyy` by default, or the format in `data-ak-date`) and opens the
  browser's own calendar (a hidden `<input type="date">` under the field, so the picker appears right
  below it); Alt+↓ opens it from the keyboard. Typed dates are tidied on change («1.2.26»,
  «01022026» → «01.02.2026»). `dates()`, `openDatePicker()`, `parseDate()`, `formatDate()` are exported.
- Storybook: Components / Form → Combobox, Date.

## 0.8.0 — 2026-12-01

Overview numbers and trends, moved up from smart-ek's monitoring dashboard:

- `.ak-stats` > `.ak-stat` — stat tiles: label, value (24px semibold), a status badge with a word,
  meta text, optional `.ak-stat__list`. The tile stays neutral: state is never a coloured tile or
  stripe, and there is no sparkline inside a KPI tile (PRINCIPLES §3).
- `.ak-trend` — one series over time in its own panel: a 2px line, the min · avg · max · now summary
  as text. With `data-ak-trend` and JSON points (`.ak-trend__points`: `[x, y, "label"]` in viewBox
  units) `init()` adds the hover/keyboard layer: a hairline snapped to the nearest point, a dot, and the
  point's label in the title row; the plot is focusable (←/→, Home/End, Escape). `trends()` is exported.
- Token `--ak-color-chart` — the line colour, checked against the chart rules (OKLCH lightness band,
  ≥ 3:1 on the surface) in every palette and mode: the accent in light and `ace`, `#6399ef` in dark
  (the dark accent `#6ea2f5` is too light for a data line).
- Storybook: Components / Stat & Trend.

## 0.7.0 — 2026-12-01

Moved up from smart-ek's edit forms:

- `.ak-page-header--record` — the record header on edit screens, under the section's h1: the record's
  name at 18px in the text colour, one line with an ellipsis (repeat the name in `title`), status badges
  and actions never squeezed; from md up the row doesn't wrap, so a long name doesn't push them down.
- Copy to clipboard: `[data-ak-copy="text"]` copies the attribute, `[data-ak-copy-from="id"]` copies a
  field's value (or an element's text); a toast «Скопировано: …» confirms (`data-ak-copy-message` to
  override). Falls back to a hidden textarea when the Clipboard API is refused, then to selecting the
  field or a warning toast. Bound by `init()`; `copyText(text)` is exported.
- `.ak-badge--copy` — a badge that is a `<button>`: `copy` cursor, hover tint, focus ring; with
  `--code` it keeps the mono face. For shortcodes in table columns.
- Storybook: Badge / Copy on click, Examples / Screens / Edit: block (record header).

## 0.6.1 — 2026-11-30

- Fix: a `.ak-table-wrap--page-sticky` table wider than its wrap (a 1024–1280px window next to a wide
  sidebar) spilled out of the page, because the wrap gives up its horizontal scroll from md up. `init()`
  now watches these wraps (`stickyTables()`, ResizeObserver) and sets `[data-overflow]` on one that
  doesn't fit — it scrolls sideways again and its header stops sticking.

## 0.6.0 — 2026-11-30

The apo100l.cms sidebar look, opt-in:

- Compat: `<html data-ak-nav="rows">` — legacy sidebar navigation as edge-to-edge rows with hairlines
  between them, the current page as a pale blue band with link-blue semibold text
  (`--ak-nav-rows-active-bg` / `-fg`), submenus on the ground tone indented under the parent's text,
  the sidebar on the surface tone. Any palette and mode; the default stays the grey pills.
- `.ak-sidebar-profile` — the signed-in user at the top of the sidebar: initials avatar
  (`--ak-avatar-bg`, white text ≥ 4.5:1 in every palette and mode), name, an action line. Works in
  `.ak-sidebar` and in the legacy `#sidebar`.
- Storybook: a **Nav** toolbar switch and Legacy compat / Sidebar.

## 0.5.0 — 2026-11-30

Phones and tablets for legacy Ace markup:

- Compat: under md (992px) `#sidebar.sidebar` is a drawer over the content instead of a block above it.
  A `.menu-toggler` / `[data-ak-sidebar-toggle]` button (shown only under md) opens it; a backdrop,
  page scroll lock, focus moved into the drawer; Escape (focus back to the toggle), a click outside or
  widening the window closes it. JS: `bindDrawer()`, on by default in `initCompat()` (`drawer: false`
  to opt out).
- Compat: the top bar fits a phone — the brand cell drops its sidebar width, tighter nav items,
  `.user-info` up to 120px.
- `.ak-table-wrap` is positioned: absolutely placed bits inside (`.ak-sr-only` headers) widened the
  page on phones, and the fixed top bar stretched with it.
- Drawers (`.ak-sidebar` and the compat one) become visible at once on open, so focus can move in.

## 0.4.0 — 2026-11-30

Table pieces for server-rendered lists, moved up from smart-ek's admin:

- `.ak-table-wrap--page-sticky` — the header sticks under the page's fixed top bar (`--ak-sticky-top`,
  default `--ak-topbar-height`) while the page scrolls, with no inner scroll box; from md up.
- Sortable headers accept a link as well as a button: `th > a` (server-side `?sort=`) looks like `th > button`.
- `.ak-per-page` (rows per page as links, current one marked) and `.ak-table-footer__end` for the right
  side of the footer.
- `.ak-btn--danger-quiet` — a delete icon repeated on every row: neutral until hover / focus.
- `.ak-table__id`, `.ak-nowrap`, `.ak-tabular`, `.ak-truncate`, `.ak-tags` (badges under a title wrap
  inside the badge instead of widening the column); `.ak-table__primary` sublines cap at 60ch;
  `.ak-table__actions` lays out `> .btn-group` and `> form` inline.
- Fix: the header of `.ak-table-wrap--sticky` was transparent — `.ak-table thead th { background: none }`
  came later in the file and won, so rows showed through.

## 0.3.1 — 2026-11-30

Fixes from a UI/UX audit of an admin running the kit (Lighthouse/axe, Web Interface Guidelines, WCAG 2.2):

- Compat `.label` wraps with `overflow-wrap: break-word` instead of `anywhere` — in tables the column
  shrank to one letter and labels broke letter by letter (regression from 0.2.1).
- Ace palette meets WCAG 1.4.3: primary `#2878bc` (was `#2c86d1`, 3.86:1), coloured buttons and solid
  labels darkened to 4.5:1 with white text, top bar captions `#f0f5fb`; icon-only sidebar shortcuts keep
  the brighter Ace colours at ≥ 3:1 (orange `#dc7800`).
- Compat: CodeMirror line numbers use `--ak-color-faint` (were 2.6:1).

## 0.3.0 — 2026-12-01

- **Light / dark mode switch** independent of the palette: `<html data-ak-mode="dark">`
  (`data-ak-theme="dark"` still works). `[data-ak-mode-toggle]` flips it and stores the choice in a cookie
  (`ak-mode=dark|light`, name configurable) so the server can render the attribute — no flash; without a
  server, `init()` applies the cookie. `[data-ak-mode-icon="light|dark"]` swaps the toggle's icon;
  `getMode()` / `setMode()` exported; icons `moon`, `sun`.
- **Chrome tokens**: `--ak-topbar-*`, `--ak-sidebar-*`, `--ak-nav-active-*`, `--ak-main-bg`,
  `--ak-page-title-*`, `--ak-card-shadow`, `--ak-th-weight`. Neutral by default; the kit shell and the
  compat layout use them.
- **`ace` palette rebuilt on Ace Admin v3 colours**, light and dark: blue top bar with a darker brand
  cell, light grey sidebar with a white active item, white work area, blue page titles; in compat — coloured
  buttons, sidebar shortcuts and solid status labels. It no longer switches the font or the radii.
- **Sign-in screen `ak-auth`**: a card split in two — a picture with brand, place and photo credit on the
  left (fades in when loaded, hidden under 768px), the form on the right; page background
  `--ak-auth-bg` (a blue gradient in the Ace palette).
- Compat: sidebar submenus no longer open via `.open` alone — legacy Ace scripts slide them with jQuery,
  and the CSS rule made the first click close them. The kit's own `initCompat({ ace: true })` marks
  `<html data-ak-ace-nav>` and keeps the class-driven behaviour.
- Compat: CodeMirror follows the kit surface, with readable syntax colours in dark mode.
- Storybook: separate *Palette* and *Mode* toolbar switches; the example screens have the toggle.

## 0.2.1 — 2026-12-01

Fixes found while wiring the kit into a real Ace admin (smart-ek):

- Compat login page: title and form header colours and the login box border now win over Ace's
  `!important` colour / `no-border` utilities.
- Compat `.label` wraps long text (Ace uses it for whole sentences) instead of clipping it or
  stretching table columns; `.ak-badge` and `.badge` stay one line.
- Compat: a modal holding elFinder is 900px wide so the file manager's toolbar stays on one row.

## 0.2.0 — 2026-11-30

- Toast: `toast(message, { tone, duration, action })` and server flash messages via `[data-ak-toast]`
  (shown by `init()`); timers pause on hover, focus and hidden tab; negative toasts stay until closed.
- Tooltip: `data-ak-tooltip` for icon-only controls — 500 ms delay, instant for neighbours, on keyboard
  focus at once, Escape hides, `aria-describedby` while shown.
- File drop zone `.ak-file` on a native `<input type="file">`: drag-over state, file list with sizes,
  `data-max-size` flags and blocks oversized files.
- Shared mixins (`scss/mixins/form|table|card|badge|menu`); the compat layer now renders `.form-control`,
  `.table`, `.widget-*`, `.label`/`.badge` and `.dropdown-menu` with the same rules as the kit components.
- Components: `ak-card`, `ak-badge`, form controls (`ak-field`, `ak-input`, `ak-textarea`, `ak-select`,
  `ak-input-group`, `ak-check`, `ak-switch`, `ak-stepper`, `ak-form`), `ak-table` with toolbar, footer,
  pagination, empty and loading states, `ak-dialog` (native `<dialog>`), `ak-menu` (Popover API), `ak-tabs`
  (WAI-ARIA), app shell (`ak-app`, `ak-topbar`, `ak-sidebar`/`ak-nav`, `ak-breadcrumbs`, `ak-page-header`),
  layouts `ak-stack` and `ak-split`.
- `init()` now wires dialogs, menus, tabs, steppers and the sidebar drawer; exports `openDialog`,
  `closeDialog`, `selectTab`, `stepBy`.
- Icons: `ellipsis`, `ellipsis-vertical`.
- Compat: bare-element base rules use `:where()` so kit components always win when both are loaded.
- `.ak-card + .ak-card` margin removed — spacing comes from layouts (`ak-stack`, `ak-split`).
- Storybook: stories for every component and state; example screens (list, edit).

## 0.1.0 — 2026-11-30

- **Compat layer** for legacy Ace 1.x / Bootstrap 3 markup, on kit tokens and without Tailwind:
  `@apo100l/ace-ui-kit/compat.css` (base, grid, buttons, forms, tables, navigation, alerts, labels, modals,
  widgets, page shell, login, Ace utilities, Select2 / datepicker / CodeMirror skins) and
  `@apo100l/ace-ui-kit/compat` (`initCompat()` replacing bootstrap.js: dropdown, modal, tab, dismiss,
  keyboard access, jQuery event and plugin shims; optional Ace layout behaviours).
- Button and alert styles moved to side-effect-free mixins (`scss/mixins/*`) shared with the compat layer.
- **Breaking (0.x):** tokens rebuilt on the design principles (docs/PRINCIPLES.md): neutral chrome,
  near-black primary, status pairs, type scale 11–32, space, radii, sizes, elevation, z-index, motion.
  `--ak-color-bg` → `--ak-color-ground`; old `--ak-font-size`, `--ak-radius`, `--ak-transition` kept as aliases.
- Themes via `data-ak-theme`: `dark` and `ace` (legacy Ace palette for migrations).
- Button: secondary by default, `--primary`, `--ghost`, `--danger`, `--icon`, `aria-busy`; tone variants removed.
- Alert: `--positive|info|warning|negative` (old `--success`/`--danger` kept as aliases).
- Icons: Lucide sprite (`@apo100l/ace-ui-kit/icons.svg`), `ak-icon`, `icon()`, `setIconSprite()`.
- SCSS breakpoints and `hover` mixin (`scss/breakpoints`).
- Storybook: theme switcher, token pages, icon gallery.

## 0.0.2

- First release published from CI via npm trusted publishing (OIDC) with provenance.
- `.idea/` added to `.gitignore`.

## 0.0.1

- Project scaffold: tokens, `ak-btn`, `ak-alert`, compat stylesheet stub, CI and npm publish workflow.
