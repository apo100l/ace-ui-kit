import type { Meta, StoryObj } from '@storybook/html-vite';
import { icon } from '../js/icon';
import { h } from './sb';

type Variant = 'secondary' | 'primary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';
interface ButtonArgs {
  label: string;
  variant: Variant;
  size: Size;
  icon: string;
  block: boolean;
  disabled: boolean;
  busy: boolean;
}

const buttonClass = ({ variant, size, block }: Pick<ButtonArgs, 'variant' | 'size' | 'block'>) =>
  ['ak-btn', variant !== 'secondary' && `ak-btn--${variant}`, size !== 'md' && `ak-btn--${size}`, block && 'ak-btn--block']
    .filter(Boolean)
    .join(' ');

const renderButton = (args: ButtonArgs): HTMLButtonElement => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = buttonClass(args);
  if (args.icon) btn.append(icon(args.icon));
  btn.append(args.label);
  btn.disabled = args.disabled;
  if (args.busy) btn.setAttribute('aria-busy', 'true');
  return btn;
};

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  render: renderButton,
  argTypes: {
    variant: { control: 'inline-radio', options: ['secondary', 'primary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: 'select', options: ['', 'save', 'plus', 'pencil', 'trash-2', 'download', 'refresh-cw'] }
  },
  args: { label: 'Сохранить', variant: 'primary', size: 'md', icon: 'save', block: false, disabled: false, busy: false },
  parameters: {
    docs: {
      description: {
        component: [
          '`.ak-btn` (secondary) · `--primary` · `--ghost` · `--danger` · `--sm|--lg` · `--block` · `--icon`.',
          '',
          '- **One primary per screen** — the main job. Everything else is secondary or ghost.',
          '- Colour is not decoration: there are no success/info/warning buttons. Legacy `btn-success` etc. are mapped by `compat.css`.',
          '- Press feedback: `scale(var(--ak-press-scale))`; hover only on real pointers.',
          '- Disabled stays legible — put the reason next to it. Loading: `aria-busy="true"`.',
          '- Icon-only buttons (`--icon`) need `aria-label`.'
        ].join('\n')
      }
    }
  }
};
export default meta;
type Story = StoryObj<ButtonArgs>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => {
    const row = h('<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"></div>');
    row.append(
      renderButton({ ...args, variant: 'primary', label: 'Сохранить', icon: 'save' }),
      renderButton({ ...args, variant: 'secondary', label: 'Превью', icon: 'eye' }),
      renderButton({ ...args, variant: 'ghost', label: 'Отмена', icon: '' }),
      renderButton({ ...args, variant: 'danger', label: 'Удалить', icon: 'trash-2' })
    );
    return row;
  }
};

export const Sizes: Story = {
  render: (args) => {
    const row = h('<div style="display:flex;gap:8px;align-items:center"></div>');
    for (const size of ['sm', 'md', 'lg'] as Size[]) row.append(renderButton({ ...args, size, label: `Размер ${size}` }));
    return row;
  }
};

export const IconOnly: Story = {
  name: 'Icon only',
  render: () =>
    h(`<div style="display:flex;gap:8px">
      <button type="button" class="ak-btn ak-btn--icon" aria-label="Редактировать"></button>
      <button type="button" class="ak-btn ak-btn--icon ak-btn--ghost" aria-label="Копировать"></button>
      <button type="button" class="ak-btn ak-btn--icon ak-btn--danger" aria-label="Удалить"></button>
    </div>`),
  play: ({ canvasElement }) => {
    const names = ['pencil', 'copy', 'trash-2'];
    canvasElement.querySelectorAll('button').forEach((b, i) => b.append(icon(names[i])));
  }
};

export const States: Story = {
  render: (args) => {
    const row = h('<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"></div>');
    row.append(
      renderButton({ ...args, label: 'Обычная' }),
      renderButton({ ...args, label: 'Недоступна', disabled: true }),
      renderButton({ ...args, label: 'Сохраняем…', busy: true, icon: 'refresh-cw' }),
      renderButton({ ...args, variant: 'secondary', label: 'Недоступна', disabled: true })
    );
    return row;
  }
};
