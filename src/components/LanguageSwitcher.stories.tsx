import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { LanguageSwitcher } from './LanguageSwitcher';

const options = [
  { code: 'UA', name: 'Українська', href: '#ua' },
  { code: 'EN', name: 'English', href: '#en' },
];

const meta = {
  title: 'Components/LanguageSwitcher',
  component: LanguageSwitcher,
  tags: ['autodocs'],
  argTypes: {
    current: { control: 'select', options: ['UA', 'EN'] },
    inPanel: { control: 'boolean' },
  },
  args: { options, current: 'UA', inPanel: false },
  parameters: {
    docs: {
      description: {
        component: `
Перемикач мови сайту у вигляді «UA | EN». Поточна мова темна й жирніша, решта приглушені.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`options\` | список мов \`{ code, name, href }\` | обовʼязковий |
| \`current\` | \`code\` поточної мови; вона отримує \`aria-current="true"\` | обовʼязковий |
| \`label\` | назва перемикача для екранного диктора | «Мова сайту» |
| \`inPanel\` | перемикач у відкритому меню: hover \`canvas\` замість \`surface\`, поле мови не менше 44×44 px | \`false\` |

## Варіанти і стани

- **Поточна:** \`text\`, жирність 500. Контраст з \`canvas\` 13,75:1.
- **Інша мова:** \`text-muted\` (на \`canvas\` 5,28:1), на hover лише фон \`surface\` (як у пунктів меню), текст лишається \`text-muted\`.
- **Focus (Tab):** контур 2 px кольору \`text\` з відступом 8 px.
- Кожне посилання має повну назву мови для екранного диктора й атрибут \`lang\`.

## Токени

Кольори: \`text\`, \`text-muted\`. Текст: \`text-body\`, шрифт \`font-ui\`. Радіус контуру: \`rounded-control\`. Відступи: без проміжку між кодом і розділювачем, лише 8 px всередині посилання (\`px-2\`); з \`inPanel\` — 16 і 12 px (\`px-4 py-3\`).

## Коли використовувати

- Один раз у шапці: від \`lg\` праворуч від меню, на вужчому екрані всередині меню-бургера (проп \`menuExtra\` у \`Navigation\`, з \`inPanel\`).
- Для двох-трьох мов. Це не пункти меню, тому в \`Navigation\` їх не додавай.

## Як брати в код

\`\`\`tsx
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

<LanguageSwitcher
  options={[
    { code: 'UA', name: 'Українська', href: '/' },
    { code: 'EN', name: 'English', href: '/en' },
  ]}
  current="UA"
/>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof LanguageSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
