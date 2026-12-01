import type { Meta, StoryObj } from '@storybook/html-vite';
import { h } from './sb';

const meta: Meta = {
  title: 'Components/Stat & Trend',
  parameters: {
    docs: {
      description: {
        component:
          '`.ak-stats` > `.ak-stat` — headline numbers on an overview screen: label, value, a status badge with a word (never a coloured tile), meta text, optional list. No sparkline inside a KPI tile; a trend goes into its own `.ak-trend`: one 2px line in `--ak-color-chart`, the min · avg · max · now summary as text, and with `data-ak-trend` + JSON points `init()` adds a hairline, a dot and a tooltip on hover and on keyboard focus (←/→, Home/End, Escape).'
      }
    }
  }
};
export default meta;

const stat = (label: string, value: string, state: [string, string] | null, meta: string, list = '') =>
  `<section class="ak-stat">
    <div class="ak-stat__head"><h3 class="ak-stat__label">${label}</h3>${state ? `<span class="ak-badge ak-badge--dot ak-badge--${state[0]}">${state[1]}</span>` : ''}</div>
    <p class="ak-stat__value">${value}</p>
    <p class="ak-stat__meta">${meta}</p>${list}
  </section>`;

export const Tiles: StoryObj = {
  name: 'Stat tiles',
  render: () =>
    h(`<div class="ak-stats">
      ${stat('Доступность, 28 дн', '99,972%', ['positive', 'В норме'], 'цель 99,9%, остаток бюджета ошибок 72%. Проверки ключевых страниц раз в 30 с.')}
      ${stat('Скорость: страницы быстрее 1 с', '97,4%', ['warning', 'Внимание'], 'у посетителей за 28 дн, цель 98%. По проверкам: 99,1%.')}
      ${stat('Запросы без ошибок 5xx', '99,98%', ['positive', 'В норме'], 'у посетителей за 28 дн, цель 99,9%. Запросов за сутки: 18 617.')}
      ${stat('Заявки за 7 дн', '42', ['negative', 'Проблема'], 'не сохранилось: 1, отклонено антиспамом: 17. Ошибок писем за сутки: 0.')}
      ${stat('Бэкап (ежедневно в 03:30)', 'успех', ['positive', 'В норме'], 'последний успешный: 01.12 03:31 (11 ч назад), архив 1,2 ГБ, база 84 МБ.')}
      ${stat('Активные алерты', '2', ['warning', 'Внимание'], '', '<ul class="ak-stat__list"><li>Медленные ответы /stock/</li><li>Мало места на диске</li></ul>')}
    </div>`)
};

// 7 days hourly, a dip on day 4 — the shape of the smart-ek availability series
const series = Array.from({ length: 168 }, (_, i) => {
  const dip = i > 80 && i < 86 ? 0.006 * (3 - Math.abs(i - 83)) : 0;
  return 1 - dip - (i % 23 === 0 ? 0.0004 : 0);
});

const trend = (title: string, values: number[], floor: number, fmt: (v: number) => string) => {
  const w = 300;
  const hgt = 64;
  const min = Math.min(floor, ...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => [+(i * (w / (values.length - 1))).toFixed(1), +(hgt - 2 - ((v - min) / span) * (hgt - 4)).toFixed(1)]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const start = new Date(2026, 10, 24, 10);
  const label = (i: number) => {
    const t = new Date(start.getTime() + i * 3600e3);
    return `${String(t.getDate()).padStart(2, '0')}.${String(t.getMonth() + 1).padStart(2, '0')} ${String(t.getHours()).padStart(2, '0')}:00 — ${fmt(values[i])}`;
  };
  const json = JSON.stringify(pts.map((p, i) => [p[0], p[1], label(i)]));
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  return `<figure class="ak-trend" data-ak-trend>
    <figcaption class="ak-trend__title">${title}</figcaption>
    <div class="ak-trend__plot"><svg viewBox="0 0 ${w} ${hgt}" preserveAspectRatio="none" role="img" aria-label="${title}"><path class="ak-trend__line" d="${d}"/></svg></div>
    <p class="ak-trend__summary">мин ${fmt(Math.min(...values))} · сред ${fmt(avg)} · макс ${fmt(max)} · сейчас ${fmt(values[values.length - 1])}</p>
    <script type="application/json" class="ak-trend__points">${json}</script>
  </figure>`;
};

const pct = (v: number) => `${(v * 100).toFixed(2).replace('.', ',')}%`;
const sec = (v: number) => `${v.toFixed(2).replace('.', ',')} с`;
const latency = Array.from({ length: 168 }, (_, i) => 0.35 + 0.12 * Math.sin(i / 9) + (i === 120 ? 0.9 : 0));

export const Trends: StoryObj = {
  name: 'Trend',
  render: () =>
    h(`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px">
      ${trend('Доступность по часам, 7 дн', series, 0.99, pct)}
      ${trend('Время ответа ключевых страниц, 7 дн', latency, 0, sec)}
    </div>`)
};
