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
    placeholder: { control: 'text' },
  },
  args: {
    label: 'Email',
    placeholder: 'name@example.com',
    defaultValue: '',
    error: '',
    disabled: false,
  },
  render: (args) => (
    <div className="w-80">
      <FormField key={String(args.defaultValue)} {...args} />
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
| \`disabled\` | \`true\` вимикає поле | \`false\` |
| \`placeholder\`, \`type\`, \`name\`, \`onChange\`, інші атрибути \`input\` | передаються полю | \`type="text"\` |

## Стани

- **Default:** межа 2 px \`text-muted\` (контраст не менше 3:1), фон \`surface\`, текст \`text\`.
- **Hover:** межа стає \`text\`.
- **Focus (Tab або клік):** контур 2 px кольору \`text\` з відступом 8 px, контраст не менше 3:1.
- **Заповнене:** текст \`text\` у полі; вмикається через \`defaultValue\` у Controls.
- **Помилка:** межа \`danger\`, під полем іконка й текст помилки кольору \`danger\`. Поле отримує \`aria-invalid\`, текст помилки звʼязаний через \`aria-describedby\` і читається диктором.
- **Disabled:** атрибут \`disabled\`, межа \`line\`, фон \`canvas\`, текст \`text-muted\`, курсор «заборонено». Помилка у вимкненому полі не показується.

## Токени

Кольори: \`text\`, \`text-muted\`, \`danger\`, \`surface\`, \`canvas\`, \`line\`. Радіус: \`rounded-control\`. Текст: \`text-button\` (поле), \`text-body\` (підпис), \`text-caption\` (помилка), шрифт \`font-ui\`. Відступи: поле 16 і 12 px (\`px-4 py-3\`), проміжок між підписом, полем і помилкою 8 px (\`gap-2\`).

## Коли використовувати

- Для будь-якого короткого тексту: імʼя, email, тема.
- Підпис пиши завжди, не заміняй його підказкою всередині поля.
- Текст помилки має пояснювати, що виправити («Введіть email у форматі name@example.com»), а не просто казати «Помилка».
- Для довгого тексту потрібне окреме багаторядкове поле, цей компонент його не покриває.

## Як брати в код

\`\`\`tsx
import { FormField } from '@/components/FormField';

<FormField label="Імʼя" name="name" />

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
