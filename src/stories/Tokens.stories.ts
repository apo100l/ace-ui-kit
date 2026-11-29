import type { Meta, StoryObj } from '@storybook/html-vite';
import { css, h } from './sb';

const meta: Meta = {
  title: 'Foundations/Tokens',
  parameters: {
    docs: {
      description: {
        component:
          'CSS custom properties on `:root` (`--ak-*`). Hosts re-skin by overriding them; switch the toolbar theme to see `dark` and `ace`. Rules: docs/PRINCIPLES.md.'
      }
    }
  }
};
export default meta;

const GROUPS: Record<string, string[]> = {
  Surfaces: ['ground', 'surface', 'raised', 'active'],
  Lines: ['border', 'rule', 'control'],
  Text: ['text', 'muted', 'faint', 'link'],
  Actions: ['primary', 'primary-hover', 'on-primary', 'accent'],
  Status: ['positive', 'positive-bg', 'positive-ink', 'negative', 'negative-bg', 'negative-ink', 'warning-bg', 'warning-ink', 'info-bg', 'info-ink']
};

export const Colors: StoryObj = {
  render: () => {
    const root = h('<div style="display:grid;gap:24px"></div>');
    for (const [group, names] of Object.entries(GROUPS)) {
      const section = h(`<section><h3 style="margin:0 0 8px;font-size:var(--ak-font-size-lg);font-weight:600">${group}</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px"></div></section>`);
      const grid = section.lastElementChild!;
      for (const name of names) {
        const token = `--ak-color-${name}`;
        grid.append(
          h(`<div style="border:1px solid var(--ak-color-border);border-radius:var(--ak-radius-card);overflow:hidden;background:var(--ak-color-surface)">
              <div style="height:48px;background:var(${token});border-bottom:1px solid var(--ak-color-border)"></div>
              <div style="padding:8px 10px;font-size:var(--ak-font-size-sm)"><code>${token}</code><br><span style="color:var(--ak-color-muted)">${css(token)}</span></div>
            </div>`)
        );
      }
      root.append(section);
    }
    return root;
  }
};

const SIZES: [string, string][] = [
  ['3xl', 'Ceiling for app screens'],
  ['2xl', 'Page title · KPI value'],
  ['xl', 'Dialog title'],
  ['lg', 'Card and section title'],
  ['md', 'Body, nav, table cells, controls'],
  ['sm', 'Labels, meta, table headers'],
  ['xs', 'Floor — badges only']
];

export const Typography: StoryObj = {
  render: () => {
    const root = h('<div style="display:grid;gap:12px"></div>');
    for (const [size, role] of SIZES) {
      const token = `--ak-font-size-${size}`;
      root.append(
        h(`<div style="display:grid;grid-template-columns:220px 1fr;align-items:baseline;gap:16px">
            <span style="font-size:var(--ak-font-size-sm);color:var(--ak-color-muted)"><code>${token}</code> · ${css(token)}<br>${role}</span>
            <span style="font-size:var(${token});line-height:var(--ak-line-height-tight)">Заявки за ноябрь 1 284,50 ₽</span>
          </div>`)
      );
    }
    root.append(
      h(`<p style="margin:16px 0 0;font-size:var(--ak-font-size-sm);color:var(--ak-color-muted)">Figures in tables and KPIs use <code>font-variant-numeric: tabular-nums</code>:
          <span style="display:inline-grid;font-variant-numeric:tabular-nums;text-align:right;color:var(--ak-color-text);margin-left:8px">1 111,11<br>8 808,08</span></p>`)
    );
    return root;
  }
};

export const Spacing: StoryObj = {
  render: () => {
    const root = h('<div></div>');
    for (const step of [1, 2, 3, 4, 5, 6, 8, 10, 12, 16]) {
      const token = `--ak-space-${step}`;
      root.append(
        h(`<div style="display:flex;align-items:center;gap:12px;margin-bottom:6px">
            <code style="width:120px">${token}</code>
            <span style="height:12px;width:var(${token});background:var(--ak-color-accent);border-radius:2px"></span>
            <span style="color:var(--ak-color-muted)">${css(token)}</span>
          </div>`)
      );
    }
    return root;
  }
};

export const ShapeAndElevation: StoryObj = {
  name: 'Shape & elevation',
  render: () => {
    const box = (label: string, style: string) =>
      `<div style="display:grid;place-items:center;width:150px;height:84px;background:var(--ak-color-surface);font-size:var(--ak-font-size-sm);text-align:center;${style}">${label}</div>`;
    return h(`<div style="display:flex;flex-wrap:wrap;gap:24px;padding:8px">
      ${box('--ak-radius-chip', 'border:1px solid var(--ak-color-border);border-radius:var(--ak-radius-chip)')}
      ${box('--ak-radius-control', 'border:1px solid var(--ak-color-border);border-radius:var(--ak-radius-control)')}
      ${box('--ak-radius-card<br>at rest: border, no shadow', 'border:1px solid var(--ak-color-border);border-radius:var(--ak-radius-card)')}
      ${box('--ak-shadow-float<br>menus, popovers', 'border-radius:var(--ak-radius-card);box-shadow:var(--ak-shadow-float)')}
      ${box('--ak-shadow-dialog', 'border-radius:var(--ak-radius-card);box-shadow:var(--ak-shadow-dialog)')}
    </div>`);
  }
};

export const Motion: StoryObj = {
  render: () => {
    const rows = [
      ['--ak-duration-press', 'Button press (scale --ak-press-scale)'],
      ['--ak-duration-fast', 'Hover colour, tooltip'],
      ['--ak-duration-base', 'Dropdown, popover'],
      ['--ak-duration-slow', 'Dialog, drawer'],
      ['--ak-ease-out', 'Entering / UI feedback'],
      ['--ak-ease-in-out', 'Moving on screen']
    ]
      .map(([t, use]) => `<tr><td style="padding:6px 16px 6px 0"><code>${t}</code></td><td style="padding:6px 16px 6px 0">${css(t)}</td><td style="color:var(--ak-color-muted)">${use}</td></tr>`)
      .join('');
    return h(`<div><table style="border-collapse:collapse;font-size:var(--ak-font-size-md)">${rows}</table>
      <p style="color:var(--ak-color-muted);font-size:var(--ak-font-size-sm)">No animation on keyboard actions or on anything used dozens of times a day. With <code>prefers-reduced-motion</code> the press scale and the travel are removed.</p></div>`);
  }
};
