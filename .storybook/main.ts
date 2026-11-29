import type { StorybookConfig } from '@storybook/html-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/html-vite',
    // The root vite.config.ts is a library build; Storybook gets its own minimal config.
    options: { builder: { viteConfigPath: '.storybook/vite.config.ts' } }
  },
  core: { disableTelemetry: true }
};

export default config;
