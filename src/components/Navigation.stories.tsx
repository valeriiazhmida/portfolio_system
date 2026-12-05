import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Navigation } from './Navigation';

const items = [
  { label: 'Проєкти', href: '#projects' },
  { label: 'Про мене', href: '#about' },
  { label: 'Контакти', href: '#contacts' },
];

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
    active: {
      control: {
        type: 'select',
        labels: {
          '#projects': 'Проєкти',
          '#about': 'Про мене',
          '#contacts': 'Контакти',
        },
      },
      options: ['#projects', '#about', '#contacts'],
    },
  },
  args: { items, active: '#projects' },
  decorators: [
    (Story) => (
      <div className="rounded-card bg-canvas p-4">
        <Story />
        <p className="mt-8 font-ui text-body text-text-muted">
          Текст сторінки під меню. На вузькому екрані відкрите меню лягає поверх
          нього й не зсуває його вниз.
        </p>
      </div>
    ),
  ],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Меню сайту. На широкому екрані пункти стоять у рядок, на вузькому згортаються в кнопку-бургер. Щоб побачити вузький екран, обери розмір у кнопці Viewport у тулбарі Storybook.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | список пунктів \`{ label, href }\` | обовʼязковий |
| \`active\` | \`href\` активного пункту; він отримує \`aria-current="page"\` | немає активного |
| \`label\` | назва меню для екранного диктора | «Головне меню» |
| \`menuExtra\` | вміст унизу відкритого меню на вузькому екрані (під лінією \`line\`), наприклад \`LanguageSwitcher\` з \`inPanel\`; вибір посилання в ньому закриває меню | немає |

## Варіанти і стани

- **Default:** текст \`text\`, без фону.
- **Hover:** фон \`surface\` (у відкритому меню на вузькому екрані — \`canvas\`, бо фон панелі вже \`surface\`).
- **Focus (Tab):** контур 2 px кольору \`text\` з відступом 8 px; контраст з \`canvas\` і \`surface\` значно вищий за 3:1.
- **Активний пункт:** текст \`accent\` з підкресленням 2 px (відступ від тексту 4 px) того ж кольору, без заливки. Підкреслення не займає місця: відступи всіх пунктів однакові, а текст не зсувається. Контраст \`accent\` з \`canvas\` 4,63:1, з \`surface\` (відкрите меню) 5,30:1. Колір тексту сам по собі не ознака (з \`text\` лише 2,97:1), тому є ще підкреслення; пункт також має \`aria-current="page"\`. Hover і focus працюють як у решти пунктів.
- **Вузький екран (менше ширини \`lg\`, 1024 px):** іконка-бургер (три риски 24 px, \`rounded-control\`, відступ 12 px, \`aria-label="Меню"\`, \`aria-expanded\`); на hover фон \`surface\`. Розміщуй її з самого краю праворуч. Відкрите меню (іконка стає хрестиком) — панель, вирівняна по правому краю, поверх контенту (\`surface\`, межа \`line\`, \`rounded-card\`), сторінка не зсувається. Закривається клавішею Escape (фокус повертається на кнопку) або вибором пункту.

## Токени

Кольори: \`text\`, \`surface\`, \`canvas\`, \`line\`, \`accent\` (текст і підкреслення активного), \`line\` (межа панелі). Радіуси: \`rounded-control\` (пункти), \`rounded-card\` (панель). Текст: \`text-body\`, шрифт \`font-ui\`. Відступи: пункт 16 і 8 px (\`px-4 py-2\`), проміжки 8 px (\`gap-2\`), панель 16 px (\`p-4\`).

## Коли використовувати

- Одна навігація в шапці сайту, на кожній сторінці.
- Тримай 3–5 пунктів: довге меню не вміститься в рядок.
- Для дій («Написати мені») використовуй \`Button\`, а не пункт меню.

## Як брати в код

\`\`\`tsx
import { Navigation } from '@/components/Navigation';

<Navigation
  items={[
    { label: 'Проєкти', href: '/projects' },
    { label: 'Про мене', href: '/about' },
  ]}
  active="/projects"
/>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
