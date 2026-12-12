import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TextLink } from './TextLink';

const meta = {
  title: 'Components/TextLink',
  component: TextLink,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['body', 'nav'] },
    current: { control: 'boolean' },
    disabled: { control: 'boolean' },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
  },
  args: { children: 'Про мене', href: '#about', disabled: false, size: 'md', variant: 'body', current: false },
  parameters: {
    nextjs: { appDirectory: true },
    docs: {
      description: {
        component: `
Текстове посилання без заливки й межі: у тілі сторінки (\`body\`) і в меню (\`nav\`).

Адреси сторінок сайту (починаються з \`/\` і не є файлом) відкриваються через \`Link\` з Next.js, решта — звичайним \`a\`.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`href\` | адреса посилання | обовʼязковий |
| \`variant\` | \`body\` — підкреслене, для тіла сторінки; \`nav\` — без підкреслення, для меню | \`body\` |
| \`current\` | поточна сторінка (для \`nav\`): \`accent\`, підкреслення 2 px, \`aria-current="page"\` | \`false\` |
| \`disabled\` | \`true\` вимикає посилання через \`aria-disabled\` | \`false\` |
| \`size\` | \`md\` — \`text-body\`; \`lg\` — крупний: \`text-lead\` з \`font-medium\` | \`md\` |
| інші атрибути \`a\` | передаються посиланню | немає |

## Варіанти і стани

- **Звичайний:** текст \`text\`; \`body\` підкреслене, \`nav\` ні.
- **Hover:** текст \`accent\`.
- **Натискання:** текст \`accent-hover\`.
- **Поточна сторінка:** \`accent\` з підкресленням 2 px.
- **Focus (Tab):** контур кольору \`text\`.
- **Disabled:** текст \`text-muted\`, посилання нікуди не веде, але лишається у фокусі.

## Токени

Кольори: \`text\`, \`text-muted\`, \`accent\`, \`accent-hover\`. Текст: \`text-body\` (для \`lg\` див. таблицю вище), шрифт \`font-ui\`. Радіус: \`rounded-control\`. Відступи: \`px-3 py-2\`.

## Коли використовувати

- Для переходів, які мають виглядати тихіше за кнопку.
- \`size="lg"\` — коли посилання самі є головним змістом блоку (наприклад, канали зв'язку на /contact).
- Не для головної дії (це \`Button\`) і не для меню в шапці (це \`Navigation\`).

## Як брати в код

\`\`\`tsx
import { TextLink } from '@/components/TextLink';

<TextLink href="#about">Про мене</TextLink>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
