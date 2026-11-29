import type { Meta, StoryObj } from '@storybook/html-vite';
import { dismissible } from '../js/dismissible';

type Tone = 'success' | 'info' | 'warning' | 'danger';
interface AlertArgs {
  text: string;
  tone: Tone;
  dismissible: boolean;
}

const meta: Meta<AlertArgs> = {
  title: 'Components/Alert',
  render: (args) => {
    const alert = document.createElement('div');
    alert.className = `ak-alert ak-alert--${args.tone}`;
    alert.setAttribute('role', args.tone === 'danger' ? 'alert' : 'status');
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
  },
  argTypes: { tone: { control: 'select', options: ['success', 'info', 'warning', 'danger'] } },
  args: { text: 'Изменения сохранены', tone: 'success', dismissible: true },
  parameters: {
    docs: {
      description: {
        component:
          '`.ak-alert--{tone}`. A `[data-ak-dismiss]` button removes the alert once `init()` (or `dismissible(root)`) has run.'
      }
    }
  }
};
export default meta;
type Story = StoryObj<AlertArgs>;

export const Playground: Story = {};
export const Danger: Story = { args: { tone: 'danger', text: 'Не удалось сохранить страницу', dismissible: false } };
