import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField } from './FormField';

const meta = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    defaultValue: { control: 'text', description: 'Значення поля. Непорожнє дає стан «заповнене».' },
    error: { control: 'text', description: 'Текст помилки. Порожній — помилки немає.' },
    disabled: { control: 'boolean' },
    counter: { control: 'text', description: 'Лічильник під полем праворуч.' },
    counterOver: { control: 'boolean', description: 'Ліміт перевищено.' },
    hint: { control: 'text', description: 'Підказка під полем. Порожня — підказки немає.' },
    placeholder: { control: 'text' },
    multiline: { control: 'boolean', description: 'Багаторядкове поле для повідомлення.' },
    autoComplete: {
      control: 'select',
      options: ['off', 'name', 'email', 'tel'],
      description: 'Підказка браузеру для автозаповнення.',
    },
    id: { control: 'text', description: 'Власний id. Порожній — id створюється сам.' },
    errorPrefix: { control: 'text', description: 'Прихований префікс помилки (чує диктор).' },
  },
  args: {
    label: 'Email',
    placeholder: 'name@example.com',
    defaultValue: '',
    error: '',
    disabled: false,
    hint: '',
    counter: '',
    counterOver: false,
    multiline: false,
    autoComplete: 'off',
    id: '',
    errorPrefix: 'Помилка:',
  },
  render: (args) => (
    <div className="w-80">
      <FormField
        key={`${args.multiline}-${args.defaultValue}`}
        {...args}
        id={args.id || undefined}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        component: `
Текстове поле з підписом для форм (наприклад, контактної). Підпис завжди над полем, помилка під полем.

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем, обовʼязковий | немає |
| \`defaultValue\` | початкове значення; непорожнє дає стан «заповнене» | порожньо |
| \`error\` | текст помилки; якщо він є, поле в стані помилки | немає |
| \`hint\` | підказка під полем; поки є помилка, замість неї помилка | немає |
| \`counter\` | лічильник під полем праворуч, наприклад \`12 / 1000\`; значення рахує той, хто використовує поле | немає |
| \`counterOver\` | \`true\` робить лічильник \`danger\` | \`false\` |
| \`disabled\` | \`true\` вимикає поле | \`false\` |
| \`multiline\` | \`true\` дає багаторядкове поле (\`textarea\`) | \`false\` |
| \`rows\` | висота багаторядкового поля в рядках | \`5\` |
| \`autoComplete\` | підказка браузеру для автозаповнення: \`name\`, \`email\`, \`tel\` | немає |
| \`id\` | власний id поля; id тексту помилки — \`<id>-error\` | створюється сам |
| \`errorPrefix\` | прихований префікс перед помилкою; в англійській версії \`Error:\` | \`Помилка:\` |
| \`placeholder\`, \`type\`, \`name\`, \`onChange\`, інші атрибути \`input\` або \`textarea\` | передаються полю | \`type="text"\` |

## Варіанти

- **Однорядковий:** радіус \`rounded-control\`.
- **Багаторядковий (\`multiline\`):** радіус \`rounded-card\`, висоту можна тягнути мишею. Стани ті самі.

## Стани

- **Default:** межа 2 px \`text-muted\` (контраст не менше 3:1), фон \`surface\`, текст \`text\`.
- **Hover:** межа стає \`text\`; у полі з помилкою межа лишається \`danger\`, фон стає \`canvas\`.
- **Focus (Tab або клік):** контур 2 px кольору \`text\` з відступом 8 px, контраст не менше 3:1; межа поля стає \`accent\` (з помилкою лишається \`danger\`).
- **Натискання (active):** фон \`canvas\`.
- **Переходи:** між станами 200 мс, лише засобами Tailwind; це тільки зміна кольору, тож лишається і з вимкненим рухом.
- **Заповнене:** текст \`text\` у полі; вмикається через \`defaultValue\` у Controls.
- **Помилка:** межа \`danger\`, під полем іконка й текст помилки кольору \`danger\`. Поле отримує \`aria-invalid\`, текст помилки звʼязаний через \`aria-describedby\` і читається диктором. Перед текстом диктор читає прихований префікс «Помилка:», тому в \`error\` його не пиши.
- **Підказка:** текст \`text-muted\` розміру \`text-caption\` під полем, звʼязаний через \`aria-describedby\`. У стані помилки замість неї текст помилки.
- **Лічильник:** \`text-muted\` під полем праворуч, понад ліміт \`danger\`.
- **Disabled:** атрибут \`disabled\`, межа \`line\`, фон \`canvas\`, текст \`text-muted\`, курсор «заборонено». Помилка у вимкненому полі не показується.

## Токени

Кольори: \`text\`, \`text-muted\`, \`danger\`, \`surface\`, \`canvas\`, \`line\`. Радіуси: \`rounded-control\`, \`rounded-card\`. Текст: поле \`text-body\`, від \`md\` \`text-button\`; підпис \`text-body\`, \`text-caption\` (помилка), шрифт \`font-ui\`. Відступи: поле 16 і 8 px (\`px-4 py-2\`), проміжок між підписом, полем і помилкою 8 px (\`gap-2\`).

## Коли використовувати

- Для короткого тексту: імʼя, email, тема. Для повідомлення — з \`multiline\`.
- Підпис пиши завжди, не заміняй його підказкою всередині поля.
- Текст помилки має пояснювати, що виправити («Введіть email у форматі name@example.com»), а не просто казати «Помилка».
- Для зведення помилок задай полю \`id\` і постав посилання \`href="#<id>"\`.

## Як брати в код

\`\`\`tsx
import { FormField } from '@/components/FormField';

<FormField id="name" label="Імʼя" name="name" autoComplete="name" />

<FormField multiline label="Повідомлення" name="message" />

<FormField
  label="Email"
  type="email"
  defaultValue={value}
  error={isValid ? undefined : 'Введіть email у форматі name@example.com'}
/>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
