import type { Preview } from '@storybook/nextjs-vite';
import '../src/app/globals.css';
import { fontHeading, fontLogo, fontUi } from '../src/app/fonts';

const fontClasses = `${fontHeading.variable} ${fontUi.variable} ${fontLogo.variable}`;

// Змінні шрифтів потрібні й на <html>, щоб їх бачили сторінки docs (MDX),
// які не проходять через декоратори історій.
if (typeof document !== 'undefined') {
  document.documentElement.classList.add(...fontClasses.split(' '));
}

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className={`${fontClasses} font-ui text-text`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
