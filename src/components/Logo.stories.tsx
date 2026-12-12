import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Logo } from './Logo';

const meta = {
  title: 'Components/Logo',
  component: Logo,
  tags: ['autodocs'],
  argTypes: {
    current: { control: 'boolean' },
  },
  args: { href: '#', children: 'VALERIA ZHMIDA', current: false },
  parameters: {
    nextjs: { appDirectory: true },
    docs: {
      description: {
        component: `
Логотип сайту: імʼя й прізвище великими літерами. Це посилання на початок сторінки.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`href\` | куди веде логотип | \`#\` |
| \`children\` | текст логотипа, лише латиниця | «VALERIA ZHMIDA» |
| \`current\` | \`true\`: логотип веде на поточну сторінку (\`aria-current="page"\`) | \`false\` |
| \`onClick\` | реакція на натискання | немає |

## Варіанти і стани

- **Поточна сторінка:** текст \`accent\` з підкресленням 2 px.
- **Default:** \`text\` на \`canvas\`, контраст 13,75:1.
- **Розмір:** від ширини \`md\` — 20 px (\`text-logo\`), на вужчому екрані (планшет, телефон) — 16 px (\`text-body\`). Завжди в один рядок.
- **Focus (Tab):** контур 2 px кольору \`text\` з відступом 8 px.
- Кирилиці у шрифті \`logo\` немає, тому логотип лише латинкою.

## Токени

Колір: \`text\`. Шрифт: \`font-logo\`. Текст: \`text-logo\` (20 px, трекінг 0,16em) від \`md\`, нижче — \`text-body\` (16 px) без трекінгу. Наведення: колір \`accent\`. Радіус контуру: \`rounded-control\`.

## Коли використовувати

- Один раз у шапці кожної сторінки, ліворуч від меню.

## Як брати в код

\`\`\`tsx
import { Logo } from '@/components/Logo';

<Logo href="/" />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
