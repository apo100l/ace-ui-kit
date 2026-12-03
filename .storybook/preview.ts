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
      description: 'Palette (data-ak-theme on <html>)',
      toolbar: {
        title: 'Palette',
        icon: 'paintbrush',
        items: [
          { value: 'neutral', title: 'Neutral (default)' },
          { value: 'ace', title: 'Ace' }
        ],
        dynamicTitle: true
      }
    },
    nav: {
      description: 'Sidebar navigation look, .ak-nav and legacy .nav-list (data-ak-nav on <html>)',
      toolbar: {
        title: 'Nav',
        icon: 'sidebar',
        items: [
          { value: 'pills', title: 'Pills (default)' },
          { value: 'rows', title: 'Rows (apo100l.cms)' }
        ],
        dynamicTitle: true
      }
    },
    mode: {
      description: 'Light / dark (data-ak-mode on <html>)',
      toolbar: {
        title: 'Mode',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' }
        ],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: { theme: 'neutral', mode: 'light', nav: 'pills' },
  decorators: [
    (story, context) => {
      const { theme, mode, nav } = context.globals as { theme: string; mode: string; nav: string };
      const root = document.documentElement;
      if (nav === 'rows') root.dataset.akNav = 'rows';
      else delete root.dataset.akNav;
      if (theme === 'ace') root.dataset.akTheme = 'ace';
      else delete root.dataset.akTheme;
      if (mode === 'dark') root.dataset.akMode = 'dark';
      else delete root.dataset.akMode;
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
