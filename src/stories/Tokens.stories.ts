import type { Meta, StoryObj } from '@storybook/html-vite';

const meta: Meta = {
  title: 'Foundations/Tokens',
  parameters: {
    docs: { description: { component: 'CSS custom properties on `:root`. A host admin re-skins the kit by overriding them.' } }
  }
};
export default meta;

const readToken = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const COLORS = [
  'primary', 'primary-hover', 'success', 'info', 'warning', 'danger',
  'bg', 'surface', 'surface-muted', 'border', 'text', 'text-muted'
];

export const Colors: StoryObj = {
  render: () => {
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px';
    for (const name of COLORS) {
      const token = `--ak-color-${name}`;
      const card = document.createElement('div');
      card.style.cssText = 'border:1px solid var(--ak-color-border);border-radius:var(--ak-radius);overflow:hidden;background:var(--ak-color-surface)';
      const swatch = document.createElement('div');
      swatch.style.cssText = `height:56px;background:var(${token})`;
      const label = document.createElement('div');
      label.style.cssText = 'padding:6px 8px;font-size:12px';
      label.innerHTML = `<code>${token}</code><br><span style="color:var(--ak-color-text-muted)">${readToken(token)}</span>`;
      card.append(swatch, label);
      grid.append(card);
    }
    return grid;
  }
};

export const Spacing: StoryObj = {
  render: () => {
    const list = document.createElement('div');
    for (const step of [1, 2, 3, 4, 6]) {
      const token = `--ak-space-${step}`;
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:12px;margin-bottom:8px';
      row.innerHTML = `<code style="width:110px">${token}</code><span style="display:inline-block;height:12px;width:var(${token});background:var(--ak-color-primary)"></span><span style="color:var(--ak-color-text-muted)">${readToken(token)}</span>`;
      list.append(row);
    }
    return list;
  }
};
