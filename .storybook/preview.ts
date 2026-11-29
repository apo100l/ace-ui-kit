import type { Preview } from '@storybook/html-vite';

import '../src/scss/index.scss';
import '../src/scss/compat/index.scss';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    backgrounds: {
      options: {
        page: { name: 'Page', value: '#e4e6e9' },
        surface: { name: 'Surface', value: '#ffffff' }
      }
    },
    controls: { expanded: true }
  },
  initialGlobals: { backgrounds: { value: 'surface' } }
};

export default preview;
