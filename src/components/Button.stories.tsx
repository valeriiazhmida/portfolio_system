import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['md', 'lg'] },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'Написати мені',
    variant: 'primary',
    size: 'md',
    disabled: false,
    disabledReason: 'Кнопка стане активною, коли заповнено всі поля.',
  },
  parameters: {
    docs: {
      description: {
        component: `
Кнопка для головних і другорядних дій на сайті. Є два варіанти (\`primary\`, \`secondary\`), два розміри (\`md\`, \`lg\`) і пʼять станів: звичайний, hover, focus, натиснута (active), disabled.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\` (на \`accent\`), \`secondary\` (без заливки, межа \`text-muted\`) | \`primary\` |
| \`size\` | \`md\` (звичайний), \`lg\` (великий) | \`md\` |
| \`disabled\` | \`true\` вимикає кнопку через \`aria-disabled\` | \`false\` |
| \`disabledReason\` | пояснення під вимкненою кнопкою, звʼязане через \`aria-describedby\` | немає |
| \`href\` | замість кнопки рендерить посилання з тим самим виглядом: сторінки сайту через \`Link\`, якорі, файли й зовнішні адреси — \`<a>\` | немає |
| \`download\` | разом з \`href\`: посилання завантажує файл; рядок задає назву файлу | немає |
| \`onClick\`, \`type\`, інші атрибути \`button\` | передаються кнопці | \`type="button"\` |

## Варіанти і стани

- **Переходи:** між станами 200 мс (\`transition duration-200\`), лише засобами Tailwind. Якщо в системі вимкнено рух (\`prefers-reduced-motion\`), кнопка не меншає при натисканні, а кольори змінюються так само плавно.
- **Основна:** текст \`on-accent\` на \`accent\`, контраст 5,92:1. На hover фон стає \`accent-hover\`, текст лишається \`on-accent\` (контраст 7,98:1). Під кнопкою тінь \`shadow-control\`, на hover вона зникає.
- **Другорядна:** без заливки, межа \`text-muted\` (на \`canvas\` 5,28:1, не менше 3:1), текст \`text\`. На hover фон \`surface\`, межа темнішає до \`text\`.
- **Натискання (active):** обидві кнопки трохи меншають (\`scale-98\`); основна лишається на \`accent-hover\`, другорядна отримує фон \`line\`. Вимкнена кнопка на натискання не реагує.
- **Focus (Tab):** контур 2 px кольору \`text\` з відступом 8 px, контраст з \`canvas\` 13,75:1.
- **Disabled:** \`aria-disabled="true"\` замість атрибута \`disabled\`, тому кнопка лишається у фокусі й читається екранним диктором. Клік не спрацьовує. Пояснення під кнопкою звʼязане з нею через \`aria-describedby\`. Вимкнена основна: \`text-muted\` на \`line\`; вимкнена другорядна: межа \`line\`, текст \`text-muted\`.
- Текст у робочих станах (звичайний, hover, focus, active) має контраст не менше 4,5:1.

## Токени

Кольори: \`accent\`, \`accent-hover\`, \`on-accent\`, \`text\`, \`text-muted\`, \`canvas\`, \`surface\`, \`line\`. Радіус: \`rounded-control\`. Текст: \`text-body\`, від \`md\` \`text-button\` (пояснення — \`text-caption\`), шрифт \`font-ui\`. Тінь: \`shadow-control\`. Відступи: \`md\` — 12 і 16 px, від ширини \`md\` 12 і 24 px (\`py-3 px-4 md:px-6\`), \`lg\` — 16 і 32 px (\`py-4 px-8\`), проміжок до пояснення 8 px (\`gap-2\`).

## Коли використовувати

- \`primary\` — одна головна дія на екрані (наприклад, «Написати мені»).
- \`secondary\` — другорядна дія поруч з основною або сама, коли головної немає.
- \`lg\` — для головного екрана й великих блоків, \`md\` — всюди інде.
- Якщо дія веде на секцію чи іншу сторінку, задай \`href\`: вийде посилання з виглядом кнопки. Вимкнути посилання не можна.
- Вимикай кнопку лише разом з \`disabledReason\`: людина має розуміти, чому вона неактивна.

## Як брати в код

\`\`\`tsx
import { Button } from '@/components/Button';

<Button variant="primary" size="lg" onClick={send}>Написати мені</Button>

<Button variant="secondary" href="#cases">Переглянути проєкти</Button>

// Завантаження файлу. Значок клади всередину кнопки й додай проміжок gap-2.
<Button variant="secondary" href="/resume.pdf" download className="gap-2">
  <DownloadIcon />
  Завантажити резюме
</Button>

<Button
  variant="secondary"
  disabled={!isValid}
  disabledReason="Заповніть імʼя та email."
>
  Надіслати
</Button>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AsLink: Story = {
  args: { href: '#contact', children: 'Написати' },
};
