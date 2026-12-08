# @apo100l/ace-ui-kit

Framework-agnostic admin UI kit: CSS design tokens + components (`ak-*`) and small vanilla TS
behaviours, plus an optional compatibility stylesheet for legacy Ace Admin / Bootstrap 3 markup.

> Early development (`0.x`). See [docs/ROADMAP.md](docs/ROADMAP.md) and the design rules in
> [docs/PRINCIPLES.md](docs/PRINCIPLES.md).
>
> **Storybook:** https://apo100l.github.io/ace-ui-kit/ (rebuilt on every push to `main`).
>
> **Wiki (in Russian):** https://github.com/apo100l/ace-ui-kit/wiki — setup, tokens and themes, components,
> `data-ak-*` behaviours, icons, migrating from Ace / Bootstrap 3, releases.

## Install

```bash
npm i @apo100l/ace-ui-kit
```

```ts
import '@apo100l/ace-ui-kit/css';
// optional, while migrating old Ace/Bootstrap 3 templates:
import '@apo100l/ace-ui-kit/compat.css';
import { init } from '@apo100l/ace-ui-kit';

init(); // wires data-ak-* behaviours; call init({ root }) again after injecting HTML
```

### Migrating an Ace / Bootstrap 3 admin

Load the compat layer **instead of** `ace*.css`, `bootstrap.min.css` and `bootstrap.js` — templates keep
their classes:

```ts
import '@apo100l/ace-ui-kit/css';
import '@apo100l/ace-ui-kit/compat.css';
import { initCompat } from '@apo100l/ace-ui-kit/compat';

initCompat(); // dropdown / modal / tab / dismiss; initCompat({ ace: true }) adds sidebar, submenus, spinners
```

`<html data-ak-theme="ace">` keeps the Ace palette while you migrate. See the *Compat* stories in Storybook.

### Markup

```html
<button class="ak-btn ak-btn--primary">
  <svg class="ak-icon" aria-hidden="true"><use href="/assets/ace-ui-kit/icons.svg#save"></use></svg>
  Save
</button>
<div class="ak-alert ak-alert--success">Saved <button data-ak-dismiss aria-label="Close">×</button></div>
```

## Icons

Lucide outline icons in one SVG sprite: copy `@apo100l/ace-ui-kit/icons.svg` to your public folder (or
`import spriteUrl from '@apo100l/ace-ui-kit/icons.svg?url'` in Vite), then use `<use href="…#name">` or
`setIconSprite(spriteUrl); icon('save')`. The list and the Font Awesome classes each icon replaces:
`@apo100l/ace-ui-kit/icons.json`.

## Theming

Two switches on `<html>`:

- `data-ak-theme` — palette: neutral (default) or `ace` (Ace Admin colours: blue top bar, coloured
  buttons and labels);
- `data-ak-mode="dark"` — dark mode, in either palette.

A toggle button stores the mode in a cookie so the server can print the attribute on the next request:

```html
<button type="button" data-ak-mode-toggle aria-label="Тёмная тема"
        data-ak-label-dark="Тёмная тема" data-ak-label-light="Светлая тема">
  <svg class="ak-icon" data-ak-mode-icon="light"><use href="/icons.svg#moon"></use></svg>
  <svg class="ak-icon" data-ak-mode-icon="dark"><use href="/icons.svg#sun"></use></svg>
</button>
```

```php
<html<?= ($_COOKIE['ak-mode'] ?? '') === 'dark' ? ' data-ak-mode="dark"' : '' ?>>
```

Override tokens in your own CSS:

```css
:root {
  --ak-color-primary: #1a73e8;
  --ak-font-family: 'Golos Text Variable', system-ui, sans-serif;
}
```

SCSS sources are shipped too: `@use '@apo100l/ace-ui-kit/scss/tokens';`.

## Development

```bash
npm ci
npm run dev              # Storybook on http://localhost:6006
npm run build            # dist/: ace-ui-kit.js, ace-ui-kit.css, ace-compat.css, *.d.ts
npm run build-storybook  # static Storybook in storybook-static/
```

Stories live in `src/stories` (`@storybook/html-vite`, plain DOM — no framework). *Examples/Screens* shows
whole admin screens built from the kit.

## Components

Shell (`ak-app`, `ak-topbar`, `ak-sidebar` + `ak-nav`, `ak-breadcrumbs`, `ak-page-header`), layouts
(`ak-stack`, `ak-split`), `ak-btn`, `ak-badge`, `ak-alert`, `ak-card`, form controls (`ak-field`,
`ak-input`, `ak-textarea`, `ak-select`, `ak-input-group`, `ak-check`, `ak-switch`, `ak-stepper`, combobox `select[data-ak-combobox]`, date `input[data-ak-date]`), `ak-table`
(toolbar, footer, pagination, empty, loading), `ak-dialog`, `ak-menu`, `ak-tabs`, `ak-icon`. Behaviour is
declarative (`data-ak-*`, `popovertarget`, ARIA roles) and wired by one `init()` call.

## Legacy inventory

`scripts/inventory/inventory.mjs` scans a host project for Ace/Bootstrap 3 classes, `data-*` attributes,
jQuery plugin calls and loaded legacy assets, and maps each to its planned kit replacement
(`scripts/inventory/rules.mjs`). Copy `scripts/inventory/config.example.json` into the host project, then:

```bash
node ../ace-ui-kit/scripts/inventory/inventory.mjs --config docs/admin-ui-inventory/inventory.config.json --root .
```

## Releasing

Bump `version`, merge to `main`, then publish a GitHub Release tagged `vX.Y.Z`.
`.github/workflows/publish.yml` publishes to npm via trusted publishing with provenance
(pre-releases go to the `next` dist-tag).

## License

MIT
