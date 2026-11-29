# Changelog

## Unreleased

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
