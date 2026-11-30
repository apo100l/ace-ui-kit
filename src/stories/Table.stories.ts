import type { Meta, StoryObj } from '@storybook/html-vite';
import { pagesTable, PAGES } from './fixtures';
import { h, ic } from './sb';

const meta: Meta = {
  title: 'Components/Table',
  parameters: {
    docs: {
      description: {
        component: [
          '`.ak-table` inside `.ak-table-wrap` (`--sticky` keeps the header in view). Header 12px grey, sentence case, no band; rules between rows; no zebra.',
          '',
          'Columns: `.ak-table__primary` (identity: widest, never cut, link + grey subline), `.ak-num` (right, tabular), `.ak-table__check`, `.ak-table__actions` (one menu per row). `th[aria-sort]` marks the sorted column; `tr[aria-selected]` a selected row.',
          '',
          'Around it: `.ak-table-toolbar` (total, search, filters), `.ak-table-footer` (range + `.ak-pagination`). States: `.ak-empty` (frame kept, one sentence, first action) and loading with `.ak-skeleton`. Zero prints as 0, missing as `.ak-dash`.'
        ].join('\n')
      }
    }
  }
};
export default meta;

const toolbar = (total: number) => `
  <div class="ak-table-toolbar">
    <span class="ak-total">${total} страниц</span>
    <input class="ak-input ak-input--sm" type="search" placeholder="Название или URL" aria-label="Поиск по страницам">
    <div class="ak-select ak-select--sm"><select aria-label="Тип"><option>Все типы</option><option>Статические страницы</option><option>Новости</option></select></div>
    <div class="ak-table-toolbar__end"><button class="ak-btn ak-btn--sm">${ic('download')} Экспорт</button></div>
  </div>`;

const footer = `
  <div class="ak-table-footer">
    <span class="ak-total">1–5 из 48</span>
    <nav aria-label="Страницы"><ul class="ak-pagination">
      <li><span aria-disabled="true">‹</span></li><li><a href="#" aria-current="page">1</a></li><li><a href="#">2</a></li><li><a href="#">3</a></li><li><span>…</span></li><li><a href="#">10</a></li><li><a href="#" aria-label="Следующая">›</a></li>
    </ul></nav>
  </div>`;

export const InCard: StoryObj = {
  name: 'In a card with toolbar and pagination',
  render: () => h(`<section class="ak-card"><div class="ak-card__body ak-card__body--flush">${toolbar(48)}${pagesTable()}${footer}</div></section>`)
};

export const SelectedRow: StoryObj = {
  name: 'Selected row',
  render: () => h(`<section class="ak-card"><div class="ak-card__body ak-card__body--flush">${pagesTable(PAGES.slice(0, 3), { selected: 1 })}</div></section>`)
};

export const Empty: StoryObj = {
  render: () =>
    h(`<section class="ak-card"><div class="ak-card__body ak-card__body--flush">${toolbar(0)}
      <div class="ak-empty">${ic('file')}<p>Под фильтр «Новости, черновики» страниц нет.</p><button class="ak-btn ak-btn--sm">Сбросить фильтры</button></div>
    </div></section>`)
};

export const Loading: StoryObj = {
  render: () => {
    const row = (w: string) => `<tr><td class="ak-table__primary"><span class="ak-skeleton" style="--w:${w}"></span></td><td><span class="ak-skeleton" style="--w:9em"></span></td><td class="ak-num"><span class="ak-skeleton" style="--w:2em"></span></td><td><span class="ak-skeleton" style="--w:6em"></span></td></tr>`;
    return h(`<section class="ak-card" aria-busy="true"><div class="ak-card__body ak-card__body--flush"><div class="ak-table-wrap"><table class="ak-table">
      <thead><tr><th>Название</th><th>Тип</th><th class="ak-num">Порядок</th><th>Статус</th></tr></thead>
      <tbody>${['14em', '10em', '16em', '8em'].map(row).join('')}</tbody></table></div></div></section>`);
  }
};

export const NumbersAndMissing: StoryObj = {
  name: 'Numbers, zero and missing values',
  render: () =>
    h(`<section class="ak-card" style="max-width:640px"><div class="ak-card__body ak-card__body--flush"><div class="ak-table-wrap"><table class="ak-table ak-table--compact">
      <thead><tr><th>Форма</th><th class="ak-num">Заявок</th><th class="ak-num">Конверсия</th><th class="ak-num">Сумма, ₽</th></tr></thead>
      <tbody>
        <tr><td class="ak-table__primary">Запрос в компанию</td><td class="ak-num">1 284</td><td class="ak-num">3,40%</td><td class="ak-num">1 120 500,00</td></tr>
        <tr><td class="ak-table__primary">Произвольная форма</td><td class="ak-num">36</td><td class="ak-num">0,85%</td><td class="ak-num">48 000,00</td></tr>
        <tr><td class="ak-table__primary">Подписка</td><td class="ak-num">0</td><td class="ak-num">0,00%</td><td class="ak-num"><span class="ak-dash" aria-label="нет данных"></span></td></tr>
      </tbody></table></div></div></section>`)
};

// Server-rendered list (smart-ek): sorting and paging by links, inline row actions, header sticking
// under the page's top bar.
const ROWS = [
  { id: 2764, title: 'Промышленные клавиатуры', tags: [], order: 0, date: '07.09.2026 13:50', on: true },
  { id: 1335, title: 'Почему системные дизайнеры выбирают NSP2340BA24E', tags: ['nuvoton news'], order: 0, date: '21.10.2026 15:31', on: true },
  { id: 2749, title: 'Аксессуары для монтажа корпусов', tags: ['BAHAR', 'Корпуса'], order: 12, date: '20.08.2026 18:27', on: false }
];
const iconBtn = (icon: string, label: string, extra = '') =>
  `<button type="button" class="ak-btn ak-btn--sm ak-btn--icon${extra}" aria-label="${label}" data-ak-tooltip>${ic(icon)}</button>`;

export const ServerList: StoryObj = {
  name: 'Server-rendered list (link sort, per page, inline actions)',
  parameters: {
    docs: {
      description: {
        story: [
          'Sorting and paging are links (`?sort=&dir=`, `?per_page=`), so `th > a` gets the same look as `th > button`.',
          '`.ak-table-wrap--page-sticky` keeps the header under the fixed top bar while the page scrolls (from md up; `--ak-sticky-top` moves it).',
          'Row actions are icon buttons with `aria-label` + `data-ak-tooltip`; the delete one is `.ak-btn--danger-quiet` — neutral until hover or focus.',
          'Also: `.ak-table__id`, `.ak-nowrap` + `.ak-tabular` for dates, `.ak-badge--code` for shortcodes, `.ak-tags` under a title, `.ak-per-page` and `.ak-table-footer__end` in the footer.'
        ].join('\n\n')
      }
    }
  },
  render: () =>
    h(`<section class="ak-card"><div class="ak-card__body ak-card__body--flush">
      <div class="ak-table-wrap ak-table-wrap--page-sticky"><table class="ak-table">
        <thead><tr>
          <th class="ak-table__id ak-num"><a href="#">ID</a></th>
          <th class="ak-table__primary">Название</th>
          <th class="ak-num"><a href="#">Порядок</a></th>
          <th>Код вставки</th>
          <th class="ak-nowrap" aria-sort="descending"><a href="#">Изменено</a></th>
          <th>Статус</th>
          <th class="ak-table__actions"><span class="ak-sr-only">Действия</span></th>
        </tr></thead>
        <tbody>${ROWS.map(
          (r) => `<tr>
            <td class="ak-table__id ak-num">${r.id}</td>
            <td class="ak-table__primary"><a href="#">${r.title}</a>${r.tags.length ? `<small class="ak-tags">${r.tags.map((t) => `<span class="ak-badge">${t}</span>`).join('')}</small>` : ''}</td>
            <td class="ak-num">${r.order}</td>
            <td><code class="ak-badge ak-badge--code">@block[list=${r.id}]</code></td>
            <td class="ak-nowrap ak-tabular"><time title="Создано: ${r.date}">${r.date}</time></td>
            <td>${r.on ? '<span class="ak-badge ak-badge--dot ak-badge--positive">Опубликовано</span>' : '<span class="ak-badge ak-badge--dot">Скрыто</span>'}</td>
            <td class="ak-table__actions">${iconBtn('external-link', 'Открыть на сайте')}${iconBtn('pencil', 'Редактировать')}${iconBtn('copy', 'Копировать')}${iconBtn('trash-2', 'Удалить', ' ak-btn--danger-quiet')}</td>
          </tr>`
        ).join('')}</tbody>
      </table></div>
      <div class="ak-table-footer">
        <span class="ak-total">1–3 из 230</span>
        <div class="ak-table-footer__end">
          <nav class="ak-per-page" aria-label="Строк на странице"><span>Показывать по</span><span aria-current="true">100</span><a href="#">200</a><a href="#">500</a></nav>
          <nav aria-label="Страницы"><ul class="ak-pagination"><li><span aria-disabled="true">‹</span></li><li><span aria-current="page">1</span></li><li><a href="#">2</a></li><li><a href="#">3</a></li><li><a href="#" aria-label="Следующая страница">›</a></li></ul></nav>
        </div>
      </div>
    </div></section>`)
};
