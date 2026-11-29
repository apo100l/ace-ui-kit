import type { Meta, StoryObj } from '@storybook/html-vite';
import { toast } from '../js/toast';
import { h, ic } from './sb';

const meta: Meta = {
  title: 'Components/Toast, Tooltip, File',
  parameters: {
    docs: {
      description: {
        component: [
          '**Toast** — `toast(message, { tone, duration, action })` confirms an outcome ("Страница сохранена"). Server flash messages: `<template data-ak-toast="positive">Вход выполнен</template>` — `init()` shows each once. Bottom right; timers pause on hover, focus and hidden tab; negative toasts stay until closed. Errors that need fixing stay inline (`ak-alert`) next to what failed.',
          '',
          '**Tooltip** — `data-ak-tooltip` on icon-only controls (text from the attribute, or `aria-label`). 500 ms delay, then instant for neighbours; on keyboard focus at once; Escape hides. Never the only copy of important information.',
          '',
          '**File** — `.ak-file` turns a native `<input type="file">` into a drop zone and lists the chosen files; `data-max-size` (bytes) flags files over the limit and blocks the form via `setCustomValidity`. Show the limits next to the field.'
        ].join('\n')
      }
    }
  }
};
export default meta;

export const Toasts: StoryObj = {
  render: () => {
    const el = h(`<div style="display:flex;flex-wrap:wrap;gap:8px;min-height:280px;align-items:flex-start">
      <button class="ak-btn" data-t="neutral">Нейтральный</button>
      <button class="ak-btn" data-t="positive">Сохранено</button>
      <button class="ak-btn" data-t="warning">Предупреждение</button>
      <button class="ak-btn" data-t="negative">Ошибка с действием</button>
    </div>`);
    const messages: Record<string, () => void> = {
      neutral: () => toast('Кэш страниц сброшен'),
      positive: () => toast('Страница «Контакты» сохранена', { tone: 'positive' }),
      warning: () => toast('Страница сохранена без мета-описания', { tone: 'warning' }),
      negative: () => toast('Не удалось отправить письмо', { tone: 'negative', action: { label: 'Повторить', onClick: () => toast('Отправляем ещё раз…') } })
    };
    el.addEventListener('click', (e) => {
      const key = (e.target as HTMLElement).closest<HTMLElement>('[data-t]')?.dataset.t;
      if (key) messages[key]();
    });
    return el;
  }
};

export const FlashFromServer: StoryObj = {
  name: 'Toast from server flash',
  render: () =>
    h(`<div style="min-height:160px"><p class="ak-muted">Laravel выводит flash-сообщение шаблоном — <code>init()</code> показывает его как toast:</p>
      <pre style="font-size:12px">&lt;template data-ak-toast="positive"&gt;Вход выполнен&lt;/template&gt;</pre>
      <template data-ak-toast="positive">Вход выполнен</template></div>`)
};

export const Tooltips: StoryObj = {
  render: () =>
    h(`<div style="display:flex;gap:4px;padding:48px 8px">
      <button class="ak-btn ak-btn--icon ak-btn--ghost" aria-label="Редактировать" data-ak-tooltip>${ic('square-pen')}</button>
      <button class="ak-btn ak-btn--icon ak-btn--ghost" aria-label="Копировать" data-ak-tooltip>${ic('copy')}</button>
      <button class="ak-btn ak-btn--icon ak-btn--ghost" aria-label="Открыть на сайте" data-ak-tooltip>${ic('external-link')}</button>
      <button class="ak-btn ak-btn--icon ak-btn--ghost" aria-label="Удалить" data-ak-tooltip="Удалить без возможности восстановления">${ic('trash-2')}</button>
    </div>`)
};

export const FileDrop: StoryObj = {
  name: 'File drop zone',
  render: () =>
    h(`<div class="ak-form" style="max-width:480px">
      <div class="ak-field">
        <span class="ak-label" id="doc-l">Документы</span>
        <label class="ak-file">
          <input type="file" accept=".pdf,.docx" multiple data-max-size="10485760" aria-labelledby="doc-l" aria-describedby="doc-h">
          ${ic('upload', 'ak-icon--lg')}
          <span class="ak-file__prompt">Перетащите файлы или <u>выберите</u></span>
          <span class="ak-file__list" aria-live="polite"></span>
        </label>
        <p class="ak-hint" id="doc-h">PDF или DOCX, до 10 МБ каждый</p>
      </div>
    </div>`)
};
