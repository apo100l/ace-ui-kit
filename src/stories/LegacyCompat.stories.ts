import type { Meta, StoryObj } from '@storybook/html-vite';

const meta: Meta = {
  title: 'Compat/Ace widget-box',
  parameters: {
    docs: {
      description: {
        component:
          'Legacy Ace markup styled only by `@apo100l/ace-ui-kit/compat.css` (no ace.min.css loaded). ' +
          'Grows with the compat layer — see docs/ROADMAP.md, stage 3.'
      }
    }
  }
};
export default meta;

export const WidgetBox: StoryObj = {
  render: () => {
    const el = document.createElement('div');
    el.innerHTML = `
      <div class="widget-box">
        <div class="widget-header header-color-blue"><h5 class="widget-title">Заголовок виджета</h5></div>
        <div class="widget-body"><div class="widget-main">Содержимое из старого партиала <code>admin.common.widget</code>.</div></div>
      </div>`;
    return el;
  }
};
