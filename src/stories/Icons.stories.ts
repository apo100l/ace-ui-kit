import type { Meta, StoryObj } from '@storybook/html-vite';
import manifest from '../icons/icons.json';
import { icon } from '../js/icon';
import { h } from './sb';

const icons = manifest.icons as Record<string, { fa: string[] }>;

const meta: Meta = {
  title: 'Foundations/Icons',
  parameters: {
    docs: {
      description: {
        component: [
          'Lucide outline icons (ISC), bundled as an SVG sprite: `@apo100l/ace-ui-kit/icons.svg`. Add one to `src/icons/icons.json` and run `npm run icons`.',
          '',
          '```html',
          '<svg class="ak-icon" aria-hidden="true"><use href="/assets/icons.svg#save"></use></svg>',
          '```',
          '',
          'or `icon("save")` after `setIconSprite(url)`. Grey, 16px, one set, never inside a coloured circle. The caption shows the Font Awesome classes each one replaces.'
        ].join('\n')
      }
    }
  }
};
export default meta;

export const Gallery: StoryObj = {
  render: () => {
    const grid = h('<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px"></div>');
    for (const [name, { fa }] of Object.entries(icons).sort(([a], [b]) => a.localeCompare(b))) {
      const cell = h(`<div style="display:grid;gap:6px;padding:12px;border:1px solid var(--ak-color-border);border-radius:var(--ak-radius-card);background:var(--ak-color-surface)">
          <span class="slot" style="color:var(--ak-color-text)"></span>
          <code style="font-size:var(--ak-font-size-sm)">${name}</code>
          <span style="font-size:var(--ak-font-size-xs);color:var(--ak-color-faint);line-height:1.3">${fa.join(' ')}</span>
        </div>`);
      cell.querySelector('.slot')!.append(icon(name, { size: 'lg' }));
      grid.append(cell);
    }
    return grid;
  }
};

export const Sizes: StoryObj = {
  render: () => {
    const row = h('<div style="display:flex;gap:16px;align-items:center;color:var(--ak-color-muted)"></div>');
    row.append(icon('settings', { size: 'sm' }), icon('settings'), icon('settings', { size: 'lg' }));
    return row;
  }
};
