import type { Meta, StoryObj } from '@storybook/html-vite';

type Tone = 'default' | 'primary' | 'success' | 'info' | 'warning' | 'danger';
type Size = 'sm' | 'md' | 'lg';
interface ButtonArgs {
  label: string;
  tone: Tone;
  size: Size;
  block: boolean;
  disabled: boolean;
}

const buttonClass = ({ tone, size, block }: Pick<ButtonArgs, 'tone' | 'size' | 'block'>) =>
  ['ak-btn', tone !== 'default' && `ak-btn--${tone}`, size !== 'md' && `ak-btn--${size}`, block && 'ak-btn--block']
    .filter(Boolean)
    .join(' ');

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  render: (args) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = buttonClass(args);
    btn.textContent = args.label;
    btn.disabled = args.disabled;
    return btn;
  },
  argTypes: {
    tone: { control: 'select', options: ['default', 'primary', 'success', 'info', 'warning', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }
  },
  args: { label: 'Сохранить', tone: 'primary', size: 'md', block: false, disabled: false },
  parameters: {
    docs: {
      description: {
        component: '`.ak-btn` + `--{tone}` + `--sm|--lg` + `--block`. Replaces Bootstrap 3 / Ace `btn btn-*`.'
      }
    }
  }
};
export default meta;
type Story = StoryObj<ButtonArgs>;

export const Playground: Story = {};

export const Tones: Story = {
  render: (args) => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px';
    for (const tone of ['default', 'primary', 'success', 'info', 'warning', 'danger'] as Tone[]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = buttonClass({ ...args, tone });
      btn.textContent = tone;
      wrap.append(btn);
    }
    return wrap;
  }
};

export const Sizes: Story = {
  render: (args) => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;align-items:center;gap:8px';
    for (const size of ['sm', 'md', 'lg'] as Size[]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = buttonClass({ ...args, size });
      btn.textContent = size;
      wrap.append(btn);
    }
    return wrap;
  }
};

export const Disabled: Story = { args: { disabled: true } };
