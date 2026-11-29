import type { Preview } from '@storybook/html-vite';

import '../src/scss/index.scss';
import '../src/scss/compat/index.scss';
import spriteUrl from '../src/icons/sprite.svg?url';
import { setIconSprite } from '../src/js/icon';
import { init } from '../src/js/init';

setIconSprite(spriteUrl);

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Kit theme (data-ak-theme on <html>)',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light (default)' },
          { value: 'dark', title: 'Dark' },
          { value: 'ace', title: 'Ace (legacy palette)' }
        ],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, context) => {
      const theme = context.globals.theme as string;
      if (theme === 'light') delete document.documentElement.dataset.akTheme;
      else document.documentElement.dataset.akTheme = theme;
      document.body.style.background = 'var(--ak-color-ground)';
      const el = story();
      if (el instanceof HTMLElement) init({ root: el });
      return el;
    }
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true }
  }
};

export default preview;
