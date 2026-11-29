# @apo100l/ace-ui-kit

Framework-agnostic admin UI kit: CSS design tokens + components (`ak-*`) and small vanilla TS
behaviours, plus an optional compatibility stylesheet for legacy Ace Admin / Bootstrap 3 markup.

> Early development (`0.x`). See [docs/ROADMAP.md](docs/ROADMAP.md).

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

```html
<button class="ak-btn ak-btn--primary">Save</button>
<div class="ak-alert ak-alert--success">Saved <button data-ak-dismiss aria-label="Close">×</button></div>
```

## Theming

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
npm run dev        # playground (demo/index.html)
npm run build      # dist/: ace-ui-kit.js, ace-ui-kit.css, ace-compat.css, *.d.ts
```

## Releasing

Bump `version`, merge to `main`, then publish a GitHub Release tagged `vX.Y.Z`.
`.github/workflows/publish.yml` publishes to npm via trusted publishing with provenance
(pre-releases go to the `next` dist-tag).

## License

MIT
