# Changelog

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
