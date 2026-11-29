import type { Meta, StoryObj } from '@storybook/html-vite';
import { deleteDialog, PAGES, rowMenu } from './fixtures';
import { h, ic } from './sb';

const meta: Meta = {
  title: 'Components/Dialog, Menu, Tabs',
  parameters: {
    docs: {
      description: {
        component: [
          '**Dialog** — native `<dialog class="ak-dialog">`, opened by `[data-ak-dialog-open="id"]`; focus trap, Escape and focus return come from the platform; backdrop click closes unless `data-ak-static`. Confirmations name the object and default to the safe action.',
          '',
          '**Menu** — Popover API: `<button popovertarget>` + `<div class="ak-menu" popover role="menu">`. Anchored to its trigger (CSS anchor positioning, JS fallback), arrows/Home/End move between items, choosing an item closes it.',
          '',
          '**Tabs** — WAI-ARIA tabs: `role=tablist/tab/tabpanel`, ←/→/Home/End, roving tabindex; the selected tab is underlined in ink.'
        ].join('\n')
      }
    }
  }
};
export default meta;

export const ConfirmDialog: StoryObj = {
  name: 'Dialog: confirm delete',
  render: () => h(`<div><button class="ak-btn ak-btn--danger" data-ak-dialog-open="del-${PAGES[0].id}">${ic('trash-2')} Удалить страницу</button>${deleteDialog(PAGES[0])}</div>`)
};

export const FormDialog: StoryObj = {
  name: 'Dialog: form',
  render: () =>
    h(`<div><button class="ak-btn ak-btn--primary" data-ak-dialog-open="new-user">${ic('plus')} Добавить пользователя</button>
      <dialog class="ak-dialog" id="new-user" aria-labelledby="new-user-t" data-ak-static>
        <form method="dialog">
          <header class="ak-dialog__header"><h2 class="ak-dialog__title" id="new-user-t">Новый пользователь</h2><button class="ak-btn ak-btn--ghost ak-btn--icon" value="cancel" aria-label="Закрыть">${ic('x')}</button></header>
          <div class="ak-dialog__body ak-form">
            <div class="ak-field"><label class="ak-label" for="nu-name">Имя</label><input class="ak-input" id="nu-name" autofocus></div>
            <div class="ak-field"><label class="ak-label" for="nu-mail">Почта</label><input class="ak-input" id="nu-mail" type="email" aria-describedby="nu-mail-h"><p class="ak-hint" id="nu-mail-h">На неё придёт ссылка для входа</p></div>
            <label class="ak-switch"><input type="checkbox" role="switch" checked> Активен</label>
          </div>
          <footer class="ak-dialog__footer"><button class="ak-btn ak-btn--ghost" value="cancel">Отмена</button><button class="ak-btn ak-btn--primary" value="save">Создать</button></footer>
        </form>
      </dialog></div>`)
};

export const Menu: StoryObj = {
  name: 'Menu: row actions and picker',
  render: () =>
    h(`<div style="display:flex;gap:16px;align-items:center;min-height:240px;align-items:flex-start">
      <div>${rowMenu(PAGES[1])}${deleteDialog(PAGES[1])}</div>
      <div>
        <button class="ak-btn ak-btn--sm" popovertarget="lang" aria-haspopup="menu">Язык: Русский ${ic('chevron-down', 'ak-icon--sm')}</button>
        <div class="ak-menu" id="lang" popover role="menu">
          <p class="ak-menu__label">Язык редактирования</p>
          <button class="ak-menu__item" role="menuitemradio" aria-checked="true">Русский</button>
          <button class="ak-menu__item" role="menuitemradio" aria-checked="false">English</button>
        </div>
      </div>
    </div>`)
};

export const Tabs: StoryObj = {
  render: () =>
    h(`<div class="ak-tabs" style="max-width:640px">
      <div class="ak-tabs__list" role="tablist" aria-label="Страница">
        <button class="ak-tabs__tab" role="tab" id="tab-main" aria-controls="panel-main" aria-selected="true">Основное</button>
        <button class="ak-tabs__tab" role="tab" id="tab-seo" aria-controls="panel-seo" aria-selected="false">SEO <span class="ak-badge ak-badge--count ak-badge--warning">2</span></button>
        <button class="ak-tabs__tab" role="tab" id="tab-pub" aria-controls="panel-pub" aria-selected="false">Публикация</button>
      </div>
      <div class="ak-tabs__panel" role="tabpanel" id="panel-main" aria-labelledby="tab-main">Название, анонс и описание страницы.</div>
      <div class="ak-tabs__panel" role="tabpanel" id="panel-seo" aria-labelledby="tab-seo" hidden>Не заполнены мета-описание и ключевые слова.</div>
      <div class="ak-tabs__panel" role="tabpanel" id="panel-pub" aria-labelledby="tab-pub" hidden>Даты публикации и индексация.</div>
    </div>`)
};
