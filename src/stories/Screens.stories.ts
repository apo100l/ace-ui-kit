import type { Meta, StoryObj } from '@storybook/html-vite';
import { pagesTable } from './fixtures';
import { h, ic } from './sb';

const meta: Meta = {
  title: 'Examples/Screens',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Whole admin screens assembled from kit components — the target look for the smart-ek partials (stage 5). Shell: `.ak-app` > `.ak-topbar` (`.ak-topbar__start` — the brand cell as wide as the sidebar, darker in `ace`; `.ak-topbar__label` — a caption over the value in a top-bar button) + `.ak-sidebar` (`.ak-nav`, groups on `<details>`, `aria-current="page"`) + `.ak-main` (`.ak-breadcrumbs`, `.ak-page-header`). Under 992px the sidebar becomes a drawer behind `[data-ak-sidebar-toggle]`: focus moves into it, a backdrop dims the page, Escape / a click outside / widening the window closes it.'
      }
    }
  }
};
export default meta;

const nav = (current: string) => {
  const item = (label: string, icon: string, key = label) =>
    `<li><a class="ak-nav__item" href="#"${key === current ? ' aria-current="page"' : ''}>${ic(icon)} ${label}</a></li>`;
  const group = (label: string, icon: string, children: string[], open = false) =>
    `<li><details class="ak-nav__group"${open ? ' open' : ''}><summary class="ak-nav__item">${ic(icon)} ${label}</summary><ul class="ak-nav">${children
      .map((c) => `<li><a class="ak-nav__item" href="#"${c === current ? ' aria-current="page"' : ''}>${c}</a></li>`)
      .join('')}</ul></details></li>`;
  return `<nav class="ak-sidebar" aria-label="Разделы">
    <ul class="ak-nav">
      ${item('Главная', 'house')}
      <li><a class="ak-nav__item" href="#">${ic('send')} Заявки <span class="ak-badge ak-badge--count ak-badge--negative" aria-label="5 новых">5</span></a></li>
      ${item('Локализация', 'map-pin')}
      ${group('Страницы', 'file', ['Новости', 'Продукция', 'Проекты', 'Производители', 'Статические страницы'], true)}
      ${group('Витрины', 'layout-dashboard', ['Витрины', 'Элемент витрины', 'Большой слайдер'])}
      ${group('Документы и ссылки', 'file-text', ['Документы', 'Полезные ссылки'])}
      ${group('Склад', 'table', ['В наличии на складе', 'Выдача склада'])}
    </ul>
    <p class="ak-nav__label">Система</p>
    <ul class="ak-nav">
      ${item('Главное меню', 'list')}
      ${item('Файловый менеджер', 'image')}
      ${item('Пользователи', 'users')}
      ${item('Настройки', 'settings')}
    </ul>
  </nav>`;
};

const shell = (current: string, main: string) =>
  h(`<div class="ak-app">
    <header class="ak-topbar">
      <div class="ak-topbar__start">
        <button class="ak-btn ak-btn--ghost ak-btn--icon ak-topbar__menu" data-ak-sidebar-toggle aria-label="Меню" aria-expanded="false">${ic('menu')}</button>
        <a class="ak-topbar__brand" href="#"><span class="ak-topbar__mark" aria-hidden="true">S</span> Smart-EK</a>
      </div>
      <span class="ak-topbar__scope">Панель управления</span>
      <div class="ak-topbar__end">
        <button type="button" class="ak-btn ak-btn--ghost ak-btn--sm ak-btn--icon" data-ak-mode-toggle aria-label="Тёмная тема" data-ak-label-dark="Тёмная тема" data-ak-label-light="Светлая тема" data-ak-tooltip>${ic('moon').replace('class="ak-icon"', 'class="ak-icon" data-ak-mode-icon="light"')}${ic('sun').replace('class="ak-icon"', 'class="ak-icon" data-ak-mode-icon="dark"')}</button>
        <a class="ak-btn ak-btn--ghost" href="#"><span class="ak-topbar__label"><span class="ak-topbar__caption">Ресурс</span> smart-ek.ru</span></a>
        <button class="ak-btn ak-btn--ghost ak-btn--sm" popovertarget="user-menu" aria-haspopup="menu">${ic('user')} <span class="ak-btn__label">Администратор</span> ${ic('chevron-down', 'ak-icon--sm')}</button>
        <div class="ak-menu ak-menu--end" id="user-menu" popover role="menu">
          <a class="ak-menu__item" role="menuitem" href="#">${ic('user')} Мой профиль</a>
          <hr class="ak-menu__divider">
          <a class="ak-menu__item" role="menuitem" href="#">${ic('log-out')} Выйти</a>
        </div>
      </div>
    </header>
    ${nav(current)}
    <main class="ak-main">${main}</main>
  </div>`);

export const ListScreen: StoryObj = {
  name: 'List: pages',
  render: () =>
    shell(
      'Статические страницы',
      `<nav class="ak-breadcrumbs" aria-label="Хлебные крошки"><ol><li><a href="#">Панель управления</a></li><li aria-current="page">Статические страницы</li></ol></nav>
      <div class="ak-page-header">
        <h1 class="ak-page-header__title">Статические страницы</h1>
        <div class="ak-page-header__actions">
          <button class="ak-btn" popovertarget="lang-l" aria-haspopup="menu">Язык: Русский ${ic('chevron-down', 'ak-icon--sm')}</button>
          <div class="ak-menu ak-menu--end" id="lang-l" popover role="menu"><button class="ak-menu__item" role="menuitemradio" aria-checked="true">Русский</button><button class="ak-menu__item" role="menuitemradio" aria-checked="false">English</button></div>
          <button class="ak-btn">${ic('eraser')} Очистить кэш</button>
          <a class="ak-btn ak-btn--primary" href="#">${ic('plus')} Добавить страницу</a>
        </div>
      </div>
      <section class="ak-card"><div class="ak-card__body ak-card__body--flush">
        <div class="ak-table-toolbar"><span class="ak-total">48 страниц</span><input class="ak-input ak-input--sm" type="search" placeholder="Название или URL" aria-label="Поиск"></div>
        ${pagesTable()}
        <div class="ak-table-footer"><span class="ak-total">1–5 из 48</span><nav aria-label="Страницы"><ul class="ak-pagination"><li><span aria-disabled="true">‹</span></li><li><a href="#" aria-current="page">1</a></li><li><a href="#">2</a></li><li><a href="#">3</a></li><li><a href="#" aria-label="Следующая">›</a></li></ul></nav></div>
      </div></section>`
    )
};

export const EditScreen: StoryObj = {
  name: 'Edit: page',
  render: () =>
    shell(
      'Статические страницы',
      `<nav class="ak-breadcrumbs" aria-label="Хлебные крошки"><ol><li><a href="#">Панель управления</a></li><li><a href="#">Статические страницы</a></li><li aria-current="page">Промышленные клавиатуры</li></ol></nav>
      <form onsubmit="return false">
        <div class="ak-page-header">
          <h1 class="ak-page-header__title">Промышленные клавиатуры</h1>
          <span class="ak-badge ak-badge--positive">Опубликована</span>
          <div class="ak-page-header__actions">
            <a class="ak-btn" href="#">${ic('eye')} Превью</a>
            <button class="ak-btn ak-btn--primary">${ic('save')} Сохранить</button>
          </div>
        </div>
        <div class="ak-split">
          <section class="ak-card"><div class="ak-card__body">
            <div class="ak-tabs">
              <div class="ak-tabs__list" role="tablist" aria-label="Разделы страницы">
                <button class="ak-tabs__tab" role="tab" id="e-main" aria-controls="e-main-p" aria-selected="true">Основное</button>
                <button class="ak-tabs__tab" role="tab" id="e-seo" aria-controls="e-seo-p" aria-selected="false">SEO <span class="ak-badge ak-badge--count ak-badge--warning" aria-label="2 поля не заполнены">2</span></button>
              </div>
              <div class="ak-tabs__panel ak-form" role="tabpanel" id="e-main-p" aria-labelledby="e-main">
                <div class="ak-field"><label class="ak-label" for="e-title">Название</label><input class="ak-input" id="e-title" value="Промышленные клавиатуры"></div>
                <div class="ak-field"><label class="ak-label" for="e-bc">Название для хлебных крошек <span class="ak-label__hint">если отличается</span></label><input class="ak-input" id="e-bc"></div>
                <div class="ak-field"><label class="ak-label" for="e-body">Описание</label><textarea class="ak-textarea" id="e-body" rows="8">Промышленная клавиатура используется для ручного ввода команд в терминалах, измерительных приборах, системах автоматики и контроля доступа.</textarea></div>
              </div>
              <div class="ak-tabs__panel ak-form" role="tabpanel" id="e-seo-p" aria-labelledby="e-seo" hidden>
                <div class="ak-field"><label class="ak-label" for="e-ptitle">Page title</label><input class="ak-input" id="e-ptitle" value="Промышленные клавиатуры — купить металлические и матричные модели"></div>
                <div class="ak-field"><label class="ak-label" for="e-mdesc">Мета-описание</label><textarea class="ak-textarea" id="e-mdesc" maxlength="160" aria-describedby="e-mdesc-h"></textarea><p class="ak-hint" id="e-mdesc-h">До 160 символов</p></div>
              </div>
            </div>
          </div></section>
          <aside class="ak-stack">
            <section class="ak-card"><header class="ak-card__header"><h2 class="ak-card__title">Публикация</h2></header>
              <div class="ak-card__body ak-form">
                <label class="ak-switch"><input type="checkbox" role="switch" checked> Опубликована</label>
                <label class="ak-switch"><input type="checkbox" role="switch" checked> Индексировать</label>
                <div class="ak-field"><label class="ak-label" for="e-from">Показывать с</label><input class="ak-input" id="e-from" type="date"></div>
                <div class="ak-field"><label class="ak-label" for="e-order">Порядок</label><div class="ak-stepper"><button class="ak-btn" type="button" data-ak-step="-1" aria-label="Меньше">${ic('minus')}</button><input id="e-order" type="number" value="0" step="1"><button class="ak-btn" type="button" data-ak-step="1" aria-label="Больше">${ic('plus')}</button></div></div>
              </div></section>
            <section class="ak-card"><header class="ak-card__header"><h2 class="ak-card__title">Адрес</h2></header>
              <div class="ak-card__body ak-form">
                <div class="ak-field"><label class="ak-label" for="e-parent">Родитель</label><div class="ak-select"><select id="e-parent"><option>Нет</option><option>Продукция</option></select></div></div>
                <div class="ak-field"><label class="ak-label" for="e-url">URL</label><input class="ak-input" id="e-url" value="promishlennie-klaviaturi"></div>
                <p class="ak-hint">Полный адрес: /promishlennie-klaviaturi</p>
              </div></section>
            <section class="ak-card"><div class="ak-card__body"><button class="ak-btn ak-btn--danger ak-btn--block" type="button" data-ak-dialog-open="del-edit">${ic('trash-2')} Удалить страницу</button></div></section>
          </aside>
        </div>
      </form>
      <dialog class="ak-dialog ak-dialog--sm" id="del-edit" aria-labelledby="del-edit-t"><form method="dialog">
        <header class="ak-dialog__header"><h2 class="ak-dialog__title" id="del-edit-t">Удалить «Промышленные клавиатуры»?</h2></header>
        <div class="ak-dialog__body"><p>Страница пропадёт с сайта и из меню.</p></div>
        <footer class="ak-dialog__footer"><button class="ak-btn ak-btn--primary" value="cancel" autofocus>Отмена</button><button class="ak-btn ak-btn--danger" value="delete">Удалить</button></footer>
      </form></dialog>`
    )
};

export const EditRecordScreen: StoryObj = {
  name: 'Edit: block (record header)',
  render: () =>
    shell(
      'Слайдеры',
      `<nav class="ak-breadcrumbs" aria-label="Хлебные крошки"><ol><li><a href="#">Панель управления</a></li><li><a href="#">Большой слайдер</a></li><li aria-current="page">Изменить</li></ol></nav>
      <div class="ak-page-header"><h1 class="ak-page-header__title">Большой слайдер</h1></div>
      <form onsubmit="return false">
        <div class="ak-page-header ak-page-header--record">
          <h2 class="ak-page-header__title" title="Помощь в разработке проектов. Подбор аналогов продукции западных производителей, ушедших с российского рынка.">Помощь в разработке проектов. Подбор аналогов продукции западных производителей, ушедших с российского рынка.</h2>
          <span class="ak-badge ak-badge--dot ak-badge--positive">Опубликован</span>
          <div class="ak-page-header__actions"><button class="ak-btn ak-btn--primary">${ic('save')} Сохранить</button></div>
        </div>
        <div class="ak-split">
          <section class="ak-card"><div class="ak-card__body ak-form">
            <div class="ak-field"><label class="ak-label" for="r-title">Название</label><input class="ak-input" id="r-title" value="Помощь в разработке проектов"></div>
            <div class="ak-field"><label class="ak-label" for="r-link">Ссылка</label><input class="ak-input" id="r-link" value="/order-custom/"></div>
          </div></section>
          <aside class="ak-stack">
            <section class="ak-card"><header class="ak-card__header"><h3 class="ak-card__title">Свойства</h3></header>
              <div class="ak-card__body ak-form">
                <div class="ak-field"><label class="ak-label" for="r-code">Код для вставки</label>
                  <div class="ak-input-group"><input class="ak-input" id="r-code" value="@block[bigSlider=7]" readonly style="font-family:var(--ak-font-mono)"><button type="button" class="ak-btn ak-btn--icon" data-ak-copy-from="r-code" aria-label="Копировать код" data-ak-tooltip>${ic('copy')}</button></div>
                  <p class="ak-hint">Вставьте в содержимое страницы — блок выведется на её месте.</p></div>
              </div></section>
          </aside>
        </div>
      </form>`
    )
};
