import { collection, config, fields } from '@keystatic/core';

// Тільки латиниця в нижньому регістрі, цифри й дефіс.
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/* Режим збереження. На живому сайті (збірка `next build`, NODE_ENV=production) — GitHub: правки
   йдуть комітами прямо в `main`. Локально за замовчуванням — файли проєкту. Щоб один раз створити
   GitHub App з локальної адмінки, запусти dev окремо зі змінною NEXT_PUBLIC_KEYSTATIC_GITHUB=1. */
const useGitHub =
  process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === '1';

export default config({
  storage: useGitHub
    ? { kind: 'github', repo: { owner: 'valeriiazhmida', name: 'portfolio_system' } }
    : { kind: 'local' },
  locale: 'en-US',
  ui: {
    brand: { name: 'Portfolio' },
  },
  collections: {
    work: collection({
      label: 'Work',
      slugField: 'title',
      // Кожен кейс — окрема тека з файлом index.mdoc.
      path: 'src/content/work/*/',
      // Документ по центру, решта полів збоку.
      entryLayout: 'content',
      format: { contentField: 'content' },
      columns: ['order', 'draft'],
      // Посилання на превʼю в адмінці: відкриває кейс на сайті разом з чернетками.
      previewUrl: '/api/preview/start?slug={slug}',
      schema: {
        title: fields.slug({
          name: {
            label: 'Title',
            description: 'The name of the project. It appears on the card and at the top of the case page.',
            validation: { isRequired: true },
          },
          slug: {
            label: 'Page address (slug)',
            description:
              'Part of the page link, for example "food-delivery-redesign" gives /work/food-delivery-redesign. Use only lowercase English letters, numbers and hyphens, no spaces.',
            // Не підставляємо адресу автоматично: її вписує авторка.
            generate: () => '',
            validation: {
              length: { min: 1 },
              pattern: {
                regex: slugPattern,
                message: 'Use only lowercase English letters, numbers and hyphens (for example: my-project-2026). No spaces.',
              },
            },
          },
        }),
        role: fields.text({
          label: 'Your role',
          description: 'What exactly you did in this project, for example "Product designer".',
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: 'Year',
          description: 'The year the project was done, for example 2026.',
          validation: { isRequired: true },
        }),
        order: fields.integer({
          label: 'Order',
          description:
            'The position of this project in the list of works. Number 1 is shown first. Each project needs its own number.',
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          description: 'Short labels on the card: platform and industry, for example "Mobile" and "E-commerce". One tag per line.',
          itemLabel: (props) => props.value || 'New tag',
        }),
        summary: fields.text({
          label: 'Short description',
          description: 'One or two sentences. Shown on the card and in search results.',
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: 'Cover image',
          description: 'The picture on the project card.',
          directory: 'public/images/work',
          publicPath: '/images/work/',
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: 'Cover image description',
          description:
            'Describe what is in the picture in a few words. It is read aloud for people who cannot see it and shown if the image does not load.',
          validation: { isRequired: true },
        }),
        ogImage: fields.image({
          label: 'Sharing image',
          description: 'The picture people see when they share the link in a messenger or social network.',
          directory: 'public/images/work',
          publicPath: '/images/work/',
        }),
        draft: fields.checkbox({
          label: 'Draft',
          description: 'Tick this to hide the project from the website while you are still working on it.',
          defaultValue: false,
        }),
        content: fields.markdoc({
          label: 'Case text',
          description: 'The main text of the case page: the task, the process, the solution and the result. You can add pictures between paragraphs.',
          options: {
            image: {
              directory: 'public/images/work',
              publicPath: '/images/work/',
            },
          },
        }),
      },
    }),
  },
});
