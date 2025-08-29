import type { Preview } from '@storybook/angular';
import { themes } from 'storybook/theming';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    // Docs (aba "Docs") usando dark:
    docs: { theme: themes.dark },
    // Canvas com fundo escuro por padrão (opcional)
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#0b1020' },
        { name: 'light', value: '#ffffff' },
        { name: 'transparent', value: 'transparent' },
      ],
    },
  },
  tags: ['autodocs'],
};
export default preview;
