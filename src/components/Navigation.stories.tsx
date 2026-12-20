import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { userEvent, within } from 'storybook/test';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Navigation } from './Navigation';

const items = [
  { label: 'Про мене', href: '/about' },
  { label: 'Мої проєкти', href: '/#cases' },
  { label: 'Роботи', href: '/work' },
  { label: 'Контакти', href: '/contact' },
];

/* Адреса, яку бачить `usePathname` в історії. */
const at = (pathname: string) => ({ nextjs: { appDirectory: true, navigation: { pathname } } });

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  argTypes: {
    menuExtra: {
      control: 'boolean',
      mapping: {
        true: (
          <LanguageSwitcher
            options={[
              { code: 'UA', name: 'Українська', href: '#ua' },
              { code: 'EN', name: 'English', href: '#en' },
            ]}
            current="UA"
            inPanel
          />
        ),
        false: undefined,
      },
    },
  },
  args: { items },
  decorators: [
    (Story) => (
      <div className="min-h-first-screen rounded-card bg-canvas p-4">
        <div className="flex">
          <Story />
        </div>
        <p className="mt-8 font-ui text-body text-text-muted">
          Текст сторінки під меню. На вузькому екрані відкрите меню лягає поверх
          нього й не зсуває його вниз.
        </p>
      </div>
    ),
  ],
  parameters: {
    layout: 'padded',
    nextjs: { appDirectory: true },
    viewport: {
      options: {
        phone: { name: 'Телефон 375', styles: { width: '375px', height: '667px' } },
        desktop: { name: 'Компʼютер 1440', styles: { width: '1440px', height: '900px' } },
      },
    },
    docs: {
      /* Кожна історія у власному iframe: інакше всі отримали б одну адресу сторінки. */
      story: { inline: false, height: '420px' },
      description: {
        component: `
Меню сайту: імʼя зліва (веде на \`/\`), пункти справа. Від ширини \`lg\` (1024 px) пункти стоять у рядок, на вужчому екрані ховаються за кнопкою меню. Щоб побачити іншу ширину, обери її в кнопці Viewport у тулбарі Storybook.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | список пунктів \`{ label, href }\`; імʼя в нього не входить | обовʼязковий |
| \`label\` | назва меню для екранного диктора | «Головне меню» |
| \`menuExtra\` | вміст унизу відкритого меню на вузькому екрані (під лінією \`line\`), наприклад \`LanguageSwitcher\` з \`inPanel\`; вибір посилання в ньому закриває меню | немає |

Активний пункт не передається параметром: компонент визначає його з адреси (\`usePathname\`). Пункт активний і на вкладених адресах: \`Роботи\` (\`/work\`) лишається активним на \`/work/soul-sync\`. Якорі (\`/#services\`) активними не бувають.

## Варіанти і стани

- **Default:** текст \`text\`, без фону.
- **Hover:** текст \`accent\`, без фону.
- **Натискання:** текст \`accent-hover\`.
- **Focus (Tab):** контур 2 px кольору \`text\`.
- **Активний пункт:** текст \`accent\` з підкресленням 2 px і \`aria-current="page"\`. На \`/\` це імʼя (лише колір, без підкреслення), на \`/about\`, \`/work\` і \`/contact\` — відповідний пункт.
- **Вузький екран:** кнопка «Меню» 48×48 px з \`aria-expanded\` і \`aria-controls\` (патерн disclosure, без \`role="menu"\`). Enter і пробіл відкривають та закривають, Tab і Shift+Tab ходять по пунктах, Escape закриває й повертає фокус на кнопку. Меню також закривається після натискання пункту й зі зміною адреси. Пункти у відкритому меню 48 px заввишки.

## Токени

Кольори: \`text\`, \`surface\`, \`canvas\`, \`line\`, \`accent\`. Радіуси: \`rounded-control\` (пункти, кнопка), \`rounded-card\` (панель). Текст: \`text-body\`, шрифт \`font-ui\`. Відступи: пункт \`px-4 py-3\` (від \`lg\` \`py-2\`), проміжки \`gap-2\`, панель \`p-4\`, кнопка \`p-3\`.

## Коли використовувати

- Одна навігація в шапці сайту, на кожній сторінці.
- Пунктів не більше пʼяти: довше меню не вміститься в рядок на 1024 px.
- Для дій («Написати мені») використовуй \`Button\`, а не пункт меню.

## Як брати в код

\`\`\`tsx
import { Navigation } from '@/components/Navigation';

<Navigation
  items={[
    { label: 'Про мене', href: '/about' },
    { label: 'Контакти', href: '/contact' },
  ]}
/>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HomeActive: Story = {
  name: 'Активна головна (/)',
  parameters: at('/'),
};

export const AboutActive: Story = {
  name: 'Активне «Про мене» (/about)',
  parameters: at('/about'),
};

export const ContactActive: Story = {
  name: 'Активні «Контакти» (/contact)',
  parameters: at('/contact'),
};

export const WorkActive: Story = {
  name: 'Активні «Роботи» на сторінці кейсу (/work/soul-sync)',
  parameters: at('/work/soul-sync'),
};

export const MenuClosed: Story = {
  name: 'Меню закрите (375)',
  parameters: at('/about'),
  globals: { viewport: { value: 'phone' } },
};

export const MenuOpen: Story = {
  name: 'Меню відкрите (375)',
  parameters: at('/about'),
  globals: { viewport: { value: 'phone' } },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByLabelText('Меню'));
  },
};
