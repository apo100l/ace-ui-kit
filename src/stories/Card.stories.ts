import type { Meta, StoryObj } from '@storybook/html-vite';
import { h, ic } from './sb';

const meta: Meta = {
  title: 'Components/Card',
  parameters: {
    docs: {
      description: {
        component: [
          '`.ak-card` — a flat panel: 1px border, no shadow. Parts: `__header` (`__title`, `__meta`, `__actions`), `__body` (`--flush` for tables), `__footer` (`--end` for the panel\'s Save).',
          '',
          '| ✅ Do | ❌ Don\'t |',
          '|---|---|',
          '| One title that names the block | Coloured header bars |',
          '| Actions in the header, Save at the bottom right | A second full-width primary button |',
          '| `--flush` body for a table | A table inside padding inside a border |'
        ].join('\n')
      }
    }
  }
};
export default meta;

export const Basic: StoryObj = {
  render: () =>
    h(`<section class="ak-card" style="max-width:560px">
      <header class="ak-card__header"><h2 class="ak-card__title">${ic('settings')} Настройки сайта</h2>
        <div class="ak-card__actions"><button class="ak-btn ak-btn--sm">${ic('refresh-cw')} Сбросить кэш</button></div></header>
      <div class="ak-card__body"><p>Название, контакты и счётчики аналитики. Изменения видны на сайте после сброса кэша.</p></div>
    </section>`)
};

export const WithFooter: StoryObj = {
  name: 'With footer (panel save)',
  render: () =>
    h(`<form class="ak-card" style="max-width:560px" onsubmit="return false">
      <header class="ak-card__header"><h2 class="ak-card__title">Контакты</h2><span class="ak-card__meta">изменено 28.11.2026</span></header>
      <div class="ak-card__body ak-form">
        <div class="ak-field"><label class="ak-label" for="c-phone">Телефон</label><input class="ak-input" id="c-phone" value="+7 (343) 000-00-00"></div>
        <div class="ak-field"><label class="ak-label" for="c-mail">Почта для заявок</label><input class="ak-input" id="c-mail" type="email" value="info@example.ru"></div>
      </div>
      <footer class="ak-card__footer ak-card__footer--end"><button class="ak-btn ak-btn--ghost" type="reset">Отменить</button><button class="ak-btn ak-btn--primary">${ic('save')} Сохранить</button></footer>
    </form>`)
};

export const Muted: StoryObj = {
  render: () =>
    h(`<div class="ak-card ak-card--muted" style="max-width:560px"><div class="ak-card__body">
      <p><strong>Полный URL:</strong> /promishlennie-klaviaturi</p><p class="ak-muted">Собирается из URL страницы и её родителей.</p>
    </div></div>`)
};
