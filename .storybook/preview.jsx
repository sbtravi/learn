import { definePreview } from '@storybook/nextjs-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '../app/globals.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    backgrounds: {
      options: {
        app: { name: 'App background', value: 'var(--background)' },
      },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'app' },
  },
});