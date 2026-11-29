// Sample admin data and markup builders shared by stories (not part of the package).
import { ic } from './sb';

export interface Page {
  id: number;
  title: string;
  url: string;
  type: string;
  order: number;
  published: boolean;
  updated: string;
}

export const PAGES: Page[] = [
  { id: 2764, title: 'Промышленные клавиатуры', url: '/promishlennie-klaviaturi', type: 'Статические страницы', order: 0, published: true, updated: '2026-11-28' },
  { id: 2763, title: 'Сенсорные панели', url: '/sensornye-paneli', type: 'Статические страницы', order: 10, published: true, updated: '2026-11-21' },
  { id: 2751, title: 'Распродажа складских остатков', url: '/rasprodazha', type: 'Новости', order: 20, published: false, updated: '2026-10-30' },
  { id: 2740, title: 'Как заказать', url: '/kak-zakazat', type: 'Статические страницы', order: 50, published: true, updated: '2026-09-14' },
  { id: 2702, title: 'Контакты', url: '/kontakty', type: 'Статические страницы', order: 100, published: true, updated: '2026-06-02' }
];

export const rowMenu = (p: Page) => `
  <button class="ak-btn ak-btn--ghost ak-btn--icon ak-btn--sm" popovertarget="m-${p.id}" aria-haspopup="menu" aria-label="Действия: ${p.title}">${ic('ellipsis')}</button>
  <div class="ak-menu ak-menu--end" id="m-${p.id}" popover role="menu">
    <a class="ak-menu__item" role="menuitem" href="#">${ic('square-pen')} Редактировать</a>
    <a class="ak-menu__item" role="menuitem" href="#">${ic('external-link')} Открыть на сайте</a>
    <button class="ak-menu__item" role="menuitem">${ic('copy')} Копировать</button>
    <hr class="ak-menu__divider">
    <button class="ak-menu__item ak-menu__item--danger" role="menuitem" data-ak-dialog-open="del-${p.id}">${ic('trash-2')} Удалить</button>
  </div>`;

export const deleteDialog = (p: Page) => `
  <dialog class="ak-dialog ak-dialog--sm" id="del-${p.id}" aria-labelledby="del-${p.id}-t">
    <form method="dialog">
      <header class="ak-dialog__header"><h2 class="ak-dialog__title" id="del-${p.id}-t">Удалить страницу «${p.title}»?</h2></header>
      <div class="ak-dialog__body"><p>Страница пропадёт с сайта и из меню. Восстановить её можно только из резервной копии.</p></div>
      <footer class="ak-dialog__footer"><button class="ak-btn ak-btn--primary" value="cancel" autofocus>Отмена</button><button class="ak-btn ak-btn--danger" value="delete">${ic('trash-2')} Удалить</button></footer>
    </form>
  </dialog>`;

export const pagesTable = (pages: Page[] = PAGES, { selected = -1 } = {}) => `
  <div class="ak-table-wrap">
    <table class="ak-table">
      <thead><tr>
        <th class="ak-table__check"><input type="checkbox" aria-label="Выбрать все"></th>
        <th aria-sort="ascending"><button type="button">Название</button></th>
        <th>Тип</th>
        <th class="ak-num"><button type="button">Порядок</button></th>
        <th>Статус</th>
        <th class="ak-num">Изменено</th>
        <th class="ak-table__actions"><span class="ak-sr-only">Действия</span></th>
      </tr></thead>
      <tbody>${pages
        .map(
          (p, i) => `<tr${i === selected ? ' aria-selected="true"' : ''}>
          <td class="ak-table__check"><input type="checkbox" aria-label="Выбрать «${p.title}»"${i === selected ? ' checked' : ''}></td>
          <td class="ak-table__primary"><a href="#">${p.title}</a><small>${p.url}</small></td>
          <td class="ak-muted">${p.type}</td>
          <td class="ak-num">${p.order}</td>
          <td>${p.published ? '<span class="ak-badge ak-badge--dot ak-badge--positive">Опубликована</span>' : '<span class="ak-badge ak-badge--dot">Черновик</span>'}</td>
          <td class="ak-num">${p.updated}</td>
          <td class="ak-table__actions">${rowMenu(p)}${deleteDialog(p)}</td>
        </tr>`
        )
        .join('')}</tbody>
    </table>
  </div>`;
