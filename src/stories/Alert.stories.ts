import type { Meta, StoryObj } from '@storybook/html-vite';
import { dismissible } from '../js/dismissible';

type Tone = 'positive' | 'info' | 'warning' | 'negative';
interface AlertArgs {
  text: string;
  tone: Tone;
  dismissible: boolean;
}

const renderAlert = (args: AlertArgs): HTMLElement => {
  const alert = document.createElement('div');
  alert.className = `ak-alert ak-alert--${args.tone}`;
  alert.setAttribute('role', args.tone === 'negative' ? 'alert' : 'status');
  alert.textContent = args.text;
  if (args.dismissible) {
    const close = document.createElement('button');
    close.type = 'button';
    close.dataset.akDismiss = '';
    close.setAttribute('aria-label', 'Закрыть');
    close.textContent = '×';
    alert.append(close);
    dismissible(alert);
  }
  return alert;
};

const meta: Meta<AlertArgs> = {
  title: 'Components/Alert',
  render: renderAlert,
  argTypes: { tone: { control: 'inline-radio', options: ['positive', 'info', 'warning', 'negative'] } },
  args: { text: 'Страница сохранена', tone: 'positive', dismissible: true },
  parameters: {
    docs: {
      description: {
        component:
          '`.ak-alert--{positive|info|warning|negative}` — a pale tint with dark ink of the same hue, inside the block it is about (never a full-screen error). `[data-ak-dismiss]` closes it once `init()` has run.'
      }
    }
  }
};
export default meta;
type Story = StoryObj<AlertArgs>;

export const Playground: Story = {};

export const Tones: Story = {
  render: (args) => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:grid;gap:8px;max-width:640px';
    const texts: Record<Tone, string> = {
      positive: 'Страница сохранена',
      info: 'Изменения появятся на сайте после сброса кэша',
      warning: 'У страницы нет мета-описания — поисковики возьмут первый абзац',
      negative: 'Не удалось сохранить: URL уже занят страницей «Контакты»'
    };
    for (const tone of Object.keys(texts) as Tone[]) wrap.append(renderAlert({ ...args, tone, text: texts[tone] }));
    return wrap;
  }
};
