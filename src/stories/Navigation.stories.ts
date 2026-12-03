import type { Meta, StoryObj } from '@storybook/html-vite';
import { h, ic } from './sb';

const meta: Meta = {
  title: 'Components/Navigation',
  parameters: {
    docs: {
      description: {
        component: [
          'Sidebar navigation: `ul.ak-nav` > `li` > `a.ak-nav__item`; the current page carries `aria-current="page"`. A group is `details.ak-nav__group` with `summary.ak-nav__item` and a nested `ul.ak-nav` — native open/close, Enter/Space on the summary; render the group of the current page with `open`. `.ak-nav__label` titles a section.',
          'Two looks, switched on `<html>` (toolbar **Nav**): `pills` (default) — rounded items on the sidebar tone; `rows` — `data-ak-nav="rows"`, the apo100l.cms look: edge-to-edge rows with hairlines, the current page as a pale blue band with semibold link-blue text, children on the ground tone indented under the parent\'s text. The legacy `.nav-list` gets the same rows in the compat layer (Legacy/Compat → Sidebar).',
          'Icons are `.ak-icon` from the sprite; with `compat.css` a Font Awesome `<i class="fa …">` first in the row is sized and toned the same way.'
        ].join('\n\n')
      }
    }
  }
};
export default meta;

const item = (label: string, icon: string, current = false) =>
  `<li><a class="ak-nav__item" href="#"${current ? ' aria-current="page"' : ''}>${icon ? ic(icon) + ' ' : ''}${label}</a></li>`;

const render = () =>
  h(`<div style="height:620px;max-width:320px;border:1px solid var(--ak-color-border);overflow:auto">
    <nav class="ak-sidebar" style="position:static;height:auto;transform:none;visibility:visible" aria-label="Разделы">
      <div class="ak-sidebar-profile"><a class="ak-sidebar-profile__link" href="#">
        <span class="ak-sidebar-profile__avatar" aria-hidden="true">АА</span>
        <span class="ak-sidebar-profile__text"><span class="ak-sidebar-profile__name">Александр Апостол</span><span class="ak-sidebar-profile__hint">Редактировать профиль</span></span>
      </a></div>
      <ul class="ak-nav">
        ${item('Главная', 'house')}
        <li><a class="ak-nav__item" href="#">${ic('send')} Запросы через формы <span class="ak-badge ak-badge--count ak-badge--negative" aria-label="5 новых">5</span></a></li>
        <li><details class="ak-nav__group" open>
          <summary class="ak-nav__item">${ic('file')} Страницы</summary>
          <ul class="ak-nav">
            ${item('Новости', '')}
            ${item('Продукция', '')}
            ${item('Статические страницы', '', true)}
          </ul>
        </details></li>
        <li><details class="ak-nav__group">
          <summary class="ak-nav__item">${ic('layout-dashboard')} Витрины</summary>
          <ul class="ak-nav">${item('Витрины', '')}${item('Большой слайдер', '')}</ul>
        </details></li>
      </ul>
      <p class="ak-nav__label">Система</p>
      <ul class="ak-nav">
        ${item('Пользователи', 'users')}
        ${item('Настройки', 'settings')}
      </ul>
    </nav>
  </div>`);

export const Pills: StoryObj = {
  globals: { nav: 'pills' },
  render
};

export const Rows: StoryObj = {
  globals: { nav: 'rows' },
  parameters: {
    docs: { description: { story: '`<html data-ak-nav="rows">` — the look smart-ek uses.' } }
  },
  render
};
