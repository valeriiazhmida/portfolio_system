import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TextLink } from './TextLink';

const meta = {
  title: 'Components/TextLink',
  component: TextLink,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
  },
  args: { children: 'Про мене', href: '#about', disabled: false },
  parameters: {
    docs: {
      description: {
        component: `
Текстове посилання без заливки й межі, наприклад пункти меню у футері.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`href\` | адреса посилання | обовʼязковий |
| \`disabled\` | \`true\` вимикає посилання через \`aria-disabled\` | \`false\` |
| інші атрибути \`a\` | передаються посиланню | немає |

## Варіанти і стани

- **Звичайний:** текст \`text\`.
- **Hover:** текст \`accent\`.
- **Focus (Tab):** контур кольору \`text\`.
- **Disabled:** текст \`text-muted\`, посилання нікуди не веде, але лишається у фокусі.

## Токени

Кольори: \`text\`, \`text-muted\`, \`accent\`. Текст: \`text-body\`, шрифт \`font-ui\`. Радіус: \`rounded-control\`. Відступи: \`px-3 py-2\`.

## Коли використовувати

- Для переходів, які мають виглядати тихіше за кнопку.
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
