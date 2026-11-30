import type { Meta, StoryObj } from '@storybook/html-vite';
import { initCompat } from '../compat';
import { h } from './sb';

const meta: Meta = {
  title: 'Compat/Legacy Ace markup',
  decorators: [
    (story) => {
      const el = story() as HTMLElement;
      initCompat({ bootstrap: true, ace: true }, el);
      return el;
    }
  ],
  parameters: {
    docs: {
      description: {
        component: [
          'Unchanged Ace / Bootstrap 3 markup styled only by `compat.css` and driven by `initCompat()` — no `ace.min.css`, `bootstrap.min.css` or `bootstrap.js`.',
          '',
          '```ts',
          "import '@apo100l/ace-ui-kit/css';",
          "import '@apo100l/ace-ui-kit/compat.css';",
          "import { initCompat } from '@apo100l/ace-ui-kit/compat';",
          'initCompat(); // { bootstrap: true, ace: false }',
          '```',
          '',
          'Coloured Ace buttons become secondary (colour is for data); `btn-danger` stays destructive except on dropdown toggles.'
        ].join('\n')
      }
    }
  }
};
export default meta;

const confirmModal = (id: string, title: string) => `
  <div id="${id}" class="modal">
    <div class="modal-dialog"><div class="modal-content"><div class="modal-body">
      <div class="row"><div class="col-xs-12"><div class="widget-box">
        <div class="widget-header header-color-blue text-left">
          <h5 class="bigger lighter"><i class="fa fa-trash"></i> Подтвердите операцию удаления</h5>
          <div class="widget-toolbar no-border"><a data-dismiss="modal" class="color-gray" aria-label="Закрыть">×</a></div>
        </div>
        <div class="widget-body"><div class="widget-main">
          <div class="row"><div class="col-sm-12"><p class="text-center">Вы действительно хотите удалить <strong>"${title}"</strong>?</p></div></div>
          <div class="row">
            <div class="col-sm-3 col-sm-offset-6"><button type="button" class="btn btn-danger btn-block" data-dismiss="modal">Удалить</button></div>
            <div class="col-sm-3"><button type="button" class="btn btn-primary btn-block" data-dismiss="modal">Отмена</button></div>
          </div>
        </div></div>
      </div></div></div>
    </div></div></div>
  </div>`;

export const ListInWidget: StoryObj = {
  name: 'List in a widget',
  render: () => {
    const rows = [
      ['О компании', '-1', 'Колонка 1', true],
      ['Новости', '34', 'Колонка 1', true],
      ['Распродажа', '49', 'Колонка 2', false]
    ]
      .map(
        ([name, weight, type, pub], i) => `
        <tr>
          <td class="left"><a href="#">${name}</a></td>
          <td class="right"><span class="label label-info">${weight}</span></td>
          <td class="left"><span class="label label-inverse">@block[menu=${i + 1}]</span></td>
          <td class="left">${type}</td>
          <td class="center">${pub ? '<span class="text-success fa fa-check-circle" title="Опубликовано">✓</span>' : '<span class="text-danger" title="Не опубликовано">✕</span>'}</td>
          <td>
            <a href="#" class="btn btn-xs btn-success" title="Редактировать">редактировать</a>
            <a class="btn btn-danger btn-xs" data-toggle="modal" data-target="#confirm_${i}">Удалить</a>
            ${confirmModal(`confirm_${i}`, String(name))}
          </td>
        </tr>`
      )
      .join('');
    return h(`<div style="max-width:960px">
      <div class="widget-box">
        <div class="widget-header header-color-blue">
          <h5 class="bigger lighter"><i class="fa fa-table"></i> Меню</h5>
          <div class="widget-toolbar no-border">
            <div class="btn-group"><a href="#" class="btn btn-info btn-sm">Добавить</a></div>
            <div class="btn-group">
              <button data-toggle="dropdown" class="btn btn-sm btn-danger dropdown-toggle">Показывать по: 100 ▾</button>
              <ul class="dropdown-menu dropdown-success pull-right"><li><a href="#">20</a></li><li><a href="#">50</a></li><li class="active"><a href="#">100</a></li></ul>
            </div>
          </div>
        </div>
        <div class="widget-body"><div class="widget-main no-padding">
          <div class="table-responsive"><table class="table">
            <thead><tr><td class="left">Название</td><td class="right">Позиция</td><td class="left">Код</td><td class="left">Тип</td><td class="center">Опубл.</td><td></td></tr></thead>
            <tbody>${rows}</tbody>
          </table></div>
          <div class="row"><div class="col-xs-12"><a href="#" class="btn btn-primary btn-sm btn-block">Добавить</a></div></div>
        </div></div>
      </div></div>`);
  }
};

export const EditForm: StoryObj = {
  name: 'Edit form',
  render: () =>
    h(`<form style="max-width:720px" onsubmit="return false">
      <div class="widget-box">
        <div class="widget-header header-color-blue">
          <h5 class="bigger lighter"><i class="fa fa-list"></i> Статические страницы</h5>
          <div class="widget-toolbar no-border"><button class="btn btn-info btn-sm">Сохранить</button></div>
        </div>
        <div class="widget-body">
          <div class="widget-main">
            <div class="form-group"><label class="control-label" for="f1">Название</label><input id="f1" class="form-control" value="Промышленные клавиатуры"></div>
            <div class="form-group has-error"><label class="control-label" for="f2">URL</label><input id="f2" class="form-control" value="kontakty" aria-describedby="f2e"><p class="text-danger help-block" id="f2e">URL уже занят страницей «Контакты»</p></div>
            <div class="form-group"><label class="control-label" for="f3">Тип</label><select id="f3" class="form-control"><option>Статические страницы</option><option>Новости</option></select></div>
            <div class="form-group"><label class="control-label" for="f4">Шаблон</label><input id="f4" class="form-control" value="Статические страницы" disabled></div>
            <div class="form-group"><label class="control-label" for="f5">Мета описание</label><textarea id="f5" class="form-control" rows="3"></textarea></div>
            <div class="form-group"><label for="f6"><input id="f6" type="checkbox" class="ace"><span class="lbl"></span> Индексировать</label></div>
            <div class="form-group"><label class="control-label">Дата начала публикации</label>
              <div class="row"><div class="input-group col-xs-6"><input class="form-control date-picker" placeholder="дд.мм.гггг"><span class="input-group-addon"><i class="fa fa-calendar">📅</i></span></div></div>
            </div>
            <div class="form-group"><label class="control-label">Порядок</label>
              <div class="row"><div class="ace-spinner touch-spinner col-xs-4"><div class="input-group">
                <div class="spinner-buttons input-group-btn"><button type="button" class="btn spinner-down btn-xs btn-danger" aria-label="Меньше">−</button></div>
                <input class="input-mini spinner-input form-control" data-min="-10" data-max="10" value="0">
                <div class="spinner-buttons input-group-btn"><button type="button" class="btn spinner-up btn-xs btn-success" aria-label="Больше">+</button></div>
              </div></div></div>
            </div>
          </div>
          <button class="btn btn-primary btn-sm btn-block">Сохранить</button>
        </div>
      </div></form>`)
};

export const TabsAndAlerts: StoryObj = {
  name: 'Tabs and alerts',
  render: () =>
    h(`<div style="max-width:720px">
      <div class="alert alert-success">Вход выполнен <button type="button" class="close" data-dismiss="alert" aria-label="Закрыть">×</button></div>
      <div class="alert alert-warning">У страницы нет мета-описания</div>
      <div class="alert alert-danger">Не удалось сохранить страницу</div>
      <ul class="nav nav-tabs">
        <li class="active"><a href="#t1" data-toggle="tab">Основное</a></li>
        <li><a href="#t2" data-toggle="tab">SEO</a></li>
        <li><a href="#t3" data-toggle="tab">Публикация</a></li>
      </ul>
      <div class="tab-content">
        <div class="tab-pane active" id="t1">Название, анонс и описание страницы.</div>
        <div class="tab-pane" id="t2">Title, мета-описание и ключевые слова.</div>
        <div class="tab-pane" id="t3">Даты и индексация.</div>
      </div>
    </div>`)
};

export const Sidebar: StoryObj = {
  name: 'Sidebar (pills / rows)',
  parameters: {
    docs: {
      description: {
        story: [
          'The legacy `#sidebar` with `.ak-sidebar-profile` on top. Switch **Nav** in the toolbar: `pills` (default) or `rows` — `<html data-ak-nav="rows">`, the apo100l.cms look: edge-to-edge rows with hairlines, the current page as a pale blue band, submenus on the ground tone.',
          'Under 992px the sidebar is a drawer opened by `.menu-toggler` (see the compat JS `bindDrawer`).'
        ].join('\n\n')
      }
    }
  },
  render: () =>
    h(`<div style="position:relative;height:560px;max-width:320px;border:1px solid var(--ak-color-border)">
      <nav class="sidebar" style="position:absolute;inset:0;width:100%;transform:none;visibility:visible" aria-label="Разделы">
        <div class="ak-sidebar-profile"><a class="ak-sidebar-profile__link" href="#">
          <span class="ak-sidebar-profile__avatar" aria-hidden="true">АА</span>
          <span class="ak-sidebar-profile__text"><span class="ak-sidebar-profile__name">Александр Апостол</span><span class="ak-sidebar-profile__hint">Редактировать профиль</span></span>
        </a></div>
        <ul class="nav nav-list">
          <li><a href="#"><i class="fa fa-home"></i><span class="menu-text">Главная</span></a></li>
          <li><a href="#"><i class="fa fa-send"></i><span class="menu-text">Запросы через формы</span></a></li>
          <li class="active open"><a href="#" role="button" aria-expanded="true" class="dropdown-toggle"><i class="fa fa-list-alt"></i><span class="menu-text">Страницы</span><b class="arrow fa fa-angle-down"></b></a>
            <ul class="submenu" style="display:block">
              <li><a href="#">Новости</a></li>
              <li><a href="#">Продукция</a></li>
              <li class="active"><a href="#" aria-current="page">Статические страницы</a></li>
            </ul>
          </li>
          <li><a href="#" role="button" aria-expanded="false" class="dropdown-toggle"><span class="menu-text">Витрины</span><b class="arrow fa fa-angle-down"></b></a></li>
          <li><a href="#"><i class="fa fa-users"></i><span class="menu-text">Пользователи</span></a></li>
        </ul>
      </nav>
    </div>`)
};
