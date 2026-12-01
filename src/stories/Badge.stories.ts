import type { Meta, StoryObj } from '@storybook/html-vite';
import { h } from './sb';

const meta: Meta = {
  title: 'Components/Badge',
  parameters: {
    docs: {
      description: {
        component:
          '`.ak-badge` — a status pill: pale tint + dark ink of the same hue. `--positive|negative|warning|info`, `--dot` for statuses repeated on many rows, `--code` for shortcodes, `--count` for a queue that needs action, `--copy` on a `<button data-ak-copy="…">` — a click copies the code and confirms with a toast (`init()`). One status mark per row; red is a signal, not a texture.'
      }
    }
  }
};
export default meta;

export const Tones: StoryObj = {
  render: () =>
    h(`<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
      <span class="ak-badge">Черновик</span>
      <span class="ak-badge ak-badge--positive">Опубликовано</span>
      <span class="ak-badge ak-badge--warning">Снято с публикации 1 декабря</span>
      <span class="ak-badge ak-badge--negative">Ошибка отправки</span>
      <span class="ak-badge ak-badge--info">Новая</span>
    </div>`)
};

export const DotCodeCount: StoryObj = {
  name: 'Dot · code · count',
  render: () =>
    h(`<div style="display:grid;gap:12px">
      <div style="display:flex;gap:16px"><span class="ak-badge ak-badge--dot ak-badge--positive">Активен</span><span class="ak-badge ak-badge--dot">Отключён</span><span class="ak-badge ak-badge--dot ak-badge--negative">Заблокирован</span></div>
      <div style="display:flex;gap:8px"><span class="ak-badge ak-badge--code">@block[menu=1]</span><span class="ak-badge ak-badge--code">@form[request]</span></div>
      <div style="display:flex;gap:8px;align-items:center">Новые заявки <span class="ak-badge ak-badge--count ak-badge--negative">5</span> На модерации <span class="ak-badge ak-badge--count">12</span></div>
    </div>`)
};

export const Copy: StoryObj = {
  name: 'Copy on click',
  render: () =>
    h(`<div style="display:grid;gap:12px;max-width:360px">
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="ak-badge ak-badge--code ak-badge--copy" data-ak-copy="@block[slider=7]" aria-label="Копировать @block[slider=7]" data-ak-tooltip="Копировать">@block[slider=7]</button>
        <button type="button" class="ak-badge ak-badge--code ak-badge--copy" data-ak-copy="@i18n[main]" aria-label="Копировать @i18n[main]" data-ak-tooltip="Копировать">@i18n[main]</button>
      </div>
      <div class="ak-field">
        <label class="ak-label" for="sb-embed">Код для вставки</label>
        <div class="ak-input-group">
          <input class="ak-input" id="sb-embed" value="@block[slider=7]" readonly style="font-family:var(--ak-font-mono)">
          <button type="button" class="ak-btn" data-ak-copy-from="sb-embed">Копировать</button>
        </div>
      </div>
    </div>`)
};
