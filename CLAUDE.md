@AGENTS.md

# Портфоліо: дизайн-система

## Проєкт і стек

Сайт-портфоліо UX/UI дизайнерки (UA/EN). Next.js (App Router), TypeScript, Tailwind CSS v4, Storybook 10. Токени — блок `@theme` у `src/app/globals.css`; шрифти підключено в `src/app/fonts.ts`. Стандартні палітру, розміри тексту й радіуси Tailwind скинуто (`--color-*: initial` тощо), тож існують лише токени нижче.

## Анімації

- Перед будь-якою зміною руху читай скіл `portfolio-motion` (`.claude/skills/portfolio-motion/SKILL.md`): де живе код, позначки появи, тривалості, reduced motion, перевірка. Після переходу на іншу сторінку й назад усі блоки мають бути видно.
- Для анімацій використовуємо GSAP (`gsap`, `@gsap/react`); інших бібліотек анімацій не додаємо. Офіційні скіли — `.claude/skills/gsap-*`.
- Імпортуємо `gsap`, `ScrollTrigger`, `useGSAP` лише з `@/lib/gsap`; нові плагіни реєструємо там само.
- Код анімацій живе в клієнтських компонентах (`'use client'`) у `src/components/motion/` (теку створюємо з першою анімацією). Секції лишаються серверними й лише огортають вміст цими компонентами.
- Анімуємо через `useGSAP` зі `scope` (ref), переважно `opacity` і `transform`, щоб не зсувати макет (CLS).
- Зменшений рух (`prefers-reduced-motion: reduce`): сайт не рухається. Жодних зсувів, масштабування, поворотів, розкриття (`clip-path`), малювання ліній і руху за скролом; плавне проявлення (`opacity`), зміна кольорів і crossfade між сторінками лишаються. У GSAP перевіряй `matchMedia` і лишай тільки `opacity`; у Tailwind прибирай рух через `motion-reduce:` (напр. `motion-reduce:active:scale-100!`). Кожна нова анімація має такий варіант.
- Вихід першого екрана — `Intro` (`src/components/motion/Intro.tsx`): огортає перший екран сторінки, а елементи позначаються `data-intro="label" | "title" | "text" | "actions" | "photo"`. Порядок і тривалість (до 1,5 с) задані там; відсутні частини пропускаються. Заголовок ділиться на слова через `IntroWords`.
- `data-intro` ставимо лише всередині `Intro`: CSS у `globals.css` ховає ці елементи ще до скриптів, щоб екран не блимав (через 4 с без скрипта вони зʼявляються самі). Це свідомо відсуває LCP, тож після змін перевіряємо PageSpeed.

- Поява при скролі — `ScrollReveal` (`src/components/motion/ScrollReveal.tsx`): огортає вміст сторінки (і футер у layout). Позначки: `data-reveal="title"` (через `<IntroWords scroll>`), `"item"` (картки, рядки, абзаци), `"card"` (картки кейсів, з довшою чергою), `"line"` (лінія — окремий `span`, не `border-t`), `"wipe"` (блок із лінією ліворуч), `"photo"`; рух за скролом — `data-parallax="lift" | "float"`. Одна поява 500–800 мс.
- Ілюстрації з власним сценарієм — `ArtReveal` (`src/components/motion/ArtReveal.tsx`): частини SVG позначаються `data-art`; повна сцена може тривати довше за 800 мс.
- Перехід між сторінками — не GSAP, а View Transitions: вміст кожної нової сторінки сайту огортай `PageTransition` (`src/components/motion/PageTransition.tsx`), тривалість у `globals.css`. Адмінки це не стосується.
- Вихід першого екрана (`Intro`) програється при кожному відкритті сторінки, зокрема після повернення. Поява при скролі — один раз: анімація ставить `data-revealed`, і CSS його більше не ховає. Нову секцію позначай так само; не став позначки на елементи, які React замінює під час роботи (повідомлення форми).

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Кольори

Класи: `bg-*`, `text-*`, `border-*`, `outline-*` з назвою токена (наприклад, `bg-accent`, `text-text-muted`).

| Токен | Значення | Для чого |
| --- | --- | --- |
| `canvas` | #e8e1ec | Фон сторінки; фон вимкненого поля |
| `surface` | #f5f1f8 | Поля, картки, відкрите меню, hover на прозорих елементах |
| `line` | #cbc2d3 | Розділювачі (перед футером; під шапкою до `lg`), межі квадратів з іконками й меню, фон вимкненої кнопки, скотч на фото (`bg-line/80`) |
| `accent` | #384DF5 | Головна дія, активний пункт меню, hover логотипа й текстових посилань; рамки контентних карток, їхні заголовки й іконки, виділені слова, лінія біля вступного тексту; з прозорістю `border-accent/25` — рамка обкладинки в картці кейсу |
| `accent-hover` | #3745AF | Hover основної кнопки (`bg-accent-hover`), натиснуте посилання (`active:text-accent-hover`); картка успіху форми (`bg-accent-hover/15`, `border-accent-hover/30`) |
| `on-accent` | #ffffff | Текст і іконки на `accent`; біла підкладка під карткою успіху форми |
| `text` | #1a1530 | Основний текст, контур фокуса |
| `text-muted` | #5e5870 | Другорядний текст, плейсхолдер, межа поля, вимкнений текст |
| `danger` | #b3202a | Помилка: межа поля й текст помилки |

## Типографіка

Розмір задає також висоту рядка, трекінг і жирність: `text-display` уже містить усе. Окремо `leading-*`, `tracking-*` для цих розмірів не додавай.

| Клас | Розмір | Де |
| --- | --- | --- |
| `text-display` | 56px, 500, -0.01em | Заголовок першого екрана від `xl` |
| `text-display-md` | 48px, 500, -0.01em | Той самий заголовок на `lg` |
| `text-display-sm` | 40px, 500, -0.01em | Той самий заголовок на `md`; на телефоні `text-heading` |
| `text-heading` | 32px, 500, -0.01em | Заголовки розділів від `lg` |
| `text-heading-md` | 28px, 500, -0.01em | Заголовки розділів на `md` |
| `text-heading-sm` | 24px, 500, -0.01em | Заголовки розділів на телефоні |
| `text-subheading` | 24px, 700 | Вступ у «Про мене» від `lg` (з `font-normal`) |
| `text-lead` | 20px, 300 | Підзаголовок; заголовки карток (з `font-medium`); вступні тексти до `lg` (з `font-normal`) |
| `text-body` | 16px | Меню, підписи полів, перемикач мови, логотип на вузькому екрані |
| `text-caption` | 14px | Помилки, підказки й пояснення під кнопкою |
| `text-button` | 18px | Кнопки й текст у полях (від `md`; на телефоні `text-body`) |
| `text-logo` | 20px, 0.16em | Логотип (від `md`) |

Шрифти: `font-heading` (Playfair Display) — заголовки; `font-ui` (Inter) — інтерфейс і текст; `font-logo` (Julius Sans One) — лише логотип, кирилиці в ньому немає.

Додаткові накреслення: `font-bold italic text-accent` — акцентна фраза в заголовку першого екрана; `font-medium text-accent` — виділені слова у вступних текстах.

## Відступи, радіуси й пропорції

- Відступи в компонентах: 8, 12, 16, 24, 32 px — числа 2, 3, 4, 6, 8 (`p-4`, `gap-2`, `px-6 py-3`).
- Радіуси: `rounded-control` (кнопки, поля, пункти меню; повне заокруглення), `rounded-card` (16px, картки, випадне меню, багаторядкове поле).
- Пропорції: `aspect-video` (16/9, обкладинки кейсів; не обрізай їх збільшенням — на них є написи), `aspect-cover` (16/10), `aspect-portrait` (4/5), `aspect-hero` (2/1), `aspect-avatar` (1/1).
- Токени розкладки, лише для сторінок: `max-w-page` (`--container-page`, 1320px) і `--spacing-section` (60px, відстань між великими секціями, наприклад `py-section`).
- Перший екран: `min-h-first-screen` (вікно без шапки; висота шапки з відступом — `--header-height` у `globals.css`, 73px до `lg`, 65px від `lg`; змінюєш шапку — онови).
- Тіні: `shadow-control` — лише під основною кнопкою; `shadow-photo` — лише під фото першого екрана. Колір у `shadow-control` (`rgb(79 70 229)`) не збігається з `accent`.
- Розміри поза кроками відступів, що вже є на сторінці: квадрат під іконку `size-12` (48px), скотч `h-6 w-24` зі зсувом `-left-12` / `-right-12`, лінія біля вступного тексту `border-l-4`.

## Повторювані елементи секцій

Окремих компонентів для них немає; повторюй ті самі класи.

- **Контентна картка** («Про мене», послуги, форма): `rounded-card border border-accent bg-surface p-6`. Не клікабельна, hover немає.
- **Картка кейсу** (`sections/CaseCard.tsx`): контентна картка, клікабельна вся. Обкладинка `aspect-video` з тонкою рамкою `border-accent/25`. Hover і фокус трохи збільшують обкладинку, колір рамки картки не змінюється; hover підкреслює назву, фокус дає контур по всій картці, натискання — фон `canvas`.
- **Кнопка-іконка** (копіювання пошти на `/contact`, стрілка «назад» у кейсі): без межі, `rounded-control p-2`, `aria-label` і `title`; hover `bg-surface` і `text-accent`, натискання `text-accent-hover`, стандартний фокус. Іконка `size-5` поруч із текстом, стрілка «назад» `size-8`.
- **Перехід з секції на сторінку** («Більше про мене», «Усі роботи», «Контакти» на головній): `Button` з `variant="secondary"` і `href`, не текстове посилання.
- **Квадрат з іконкою**: `size-12 rounded-card border border-line text-accent`; лінійна іконка `size-6`, товщина 1.5.
- **Вступний текст**: `border-l-4 border-accent pl-4`.
- **Повідомлення форми**: помилки й збій — `rounded-card border-2 border-danger bg-surface p-4`; успіх — блакитна картка (див. `accent-hover`).
- **Ілюстрації**: декоративні векторні, `text-accent`, `aria-hidden`.

## Компоненти

Лежать у `src/components/`, поруч файл історії `*.stories.tsx`. Усі експортуються іменованим експортом.

- **Button** (`Button.tsx`) — `variant`: `primary` (`bg-accent`) | `secondary` (межа, без заливки); `size`: `md` | `lg`. Стани: default, hover, focus-visible, active, disabled. З `href` рендериться посилання з тим самим виглядом (сторінки сайту — через `Link`, якорі й файли — `<a>`); `download` разом з `href` завантажує файл. Вимкнена: проп `disabled` ставить `aria-disabled`, не атрибут `disabled`; `disabledReason` показує пояснення під кнопкою.
- **FormField** (`FormField.tsx`) — текстове поле; `label` над полем, `error` під полем (іконка, `text-danger`, `role="alert"`, прихований префікс `errorPrefix`, типово «Помилка:»). `hint` — підказка під полем (поки є помилка, замість неї помилка); `counter` — лічильник праворуч, `counterOver` робить його `text-danger`. `multiline` дає `textarea` з `rounded-card`; `autoComplete` та інші атрибути передаються полю; власний `id` — для посилань зі зведення помилок. Стани: default, hover, focus-visible, active, disabled, error.
- **Navigation** (`Navigation.tsx`, клієнтський) — ім'я (`Logo`) зліва на `/`, пункти `items` через `Link`; активний визначається з адреси (`usePathname`, `aria-current="page"`, пункт лишається активним і на вкладених адресах: `/work` на `/work/<slug>`, `text-accent` з підкресленням). Від `lg` у рядок; на вужчому екрані кнопка «Меню» (disclosure), меню поверх контенту, закривається Escape, натисканням пункту і зі зміною адреси; `menuExtra` — додатковий вміст унизу цього меню (перемикач мови).
- **TextLink** (`TextLink.tsx`) — текстове посилання без заливки; `variant`: `body` (тіло сторінки, завжди підкреслене) | `nav` (меню шапки й футера, без підкреслення; `current` — `accent` з підкресленням 2 px). Hover `text-accent`, натискання `text-accent-hover`, фону на hover немає. Сторінки сайту відкриває через `Link`; `disabled` ставить `aria-disabled` і прибирає перехід. Класи `navLink` звідси бере `Navigation`; футер показує меню через `FooterNavigation` з `Navigation.tsx`.
- **Logo** (`Logo.tsx`) — посилання на початок сторінки (`Link`); hover `text-accent`; `current` — стан поточної сторінки.
- **LanguageSwitcher** (`LanguageSwitcher.tsx`) — UA | EN; поточна мова `font-medium text-text` з `aria-current`, решта `text-text-muted`, hover фон `bg-surface` (як у пунктів меню), з `inPanel` — `bg-canvas`. До `lg` стоїть у бургер-меню.

Фокус у всіх: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text`.

## Правила

1. Кольори, розміри тексту, радіуси й пропорції беремо лише з токенів.
2. Класів, яких немає в `@theme`, не використовуємо: `text-white`, `bg-black`, `bg-gray-100`, `text-lg`, `rounded-lg` тощо.
3. Відступи в компонентах — лише з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8). Токени розкладки (`--container-page`, `--spacing-section`) — лише на сторінках.
4. Довільні значення в квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#fff]`.
5. Нові кольори не додаємо.
6. Використовуй готові компоненти замість нових; новий компонент — лише якщо готового немає.
7. Кожен інтерактивний елемент має стани default, hover, focus, active і disabled; поле форми ще й помилку. Переходи між станами — Tailwind (`transition`, 150–300 мс), без GSAP; зі зменшеним рухом без зсувів і масштабування.
8. Вимкнену кнопку робимо через `aria-disabled` з поясненням (`disabledReason`), не через `disabled`.
9. Картинки лежать у `src/assets/` і імпортуються (`import photo from '@/assets/hero-photo.png'`), не з `public` за рядком.
10. Після змін у компонентах оновлюй його історію й документацію в Storybook (скіл `storybook`).
11. Ширини курсу в класах Tailwind: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовуємо.
12. Секції сторінок лежать у `src/components/sections/`. Це не компоненти системи: історій у Storybook вони не потребують.
13. Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють. Меню шапки й футера — один список `src/components/sections/navItems.ts`.

## Форма заявки

- Секція `id="contact"`: `src/components/sections/Contact.tsx`, форма — `ContactForm.tsx` поруч.
- Серверна функція (Server Action) `submitContact` — `src/app/actions/contact.ts`, стан форми — `contactState.ts` поруч.
- Після перевірки полів і пастки для ботів лист надсилається через Resend (`resend.emails.send()`); клієнт створюється всередині серверної функції.
- Ключ — у змінній `RESEND_API_KEY`: локально в `.env.local`, на сайті — у налаштуваннях Vercel. У код ключ не записуємо.
- Файли `.env*` не відкриваємо й не читаємо.
- Будь-який збій надсилання: форма лишається з введеним, над нею повідомлення; причина — в `console.error` на сервері (термінал dev-сервера, логи Vercel).

## CMS (Keystatic)

- Режим залежить від середовища (`keystatic.config.tsx`): на живому сайті (production) — GitHub, репозиторій `valeriiazhmida/portfolio_system`, збереження комітами в `main`; локально в dev — `local`. Щоб увімкнути GitHub-режим локально (створення GitHub App з адмінки), запускай dev окремо з `NEXT_PUBLIC_KEYSTATIC_GITHUB=1`.
- Змінні Keystatic (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`) — у `.env.local` і в Vercel. Під час `next build` без них підставляються заглушки (`src/app/api/keystatic/[...params]/route.ts`), на сайті без справжніх значень вхід не працює.
- Конфіг: `keystatic.config.tsx` у корені. Колекція `work` — кейси; адмінка англійською на `/keystatic`.
- Кейси: `src/content/work/<slug>/index.mdoc` (текст кейсу — `fields.markdoc`, решта полів у шапці файлу).
- Картинки кейсів (обкладинка, OG, картинки в тексті): `public/images/work/<slug>/`. Це виняток з правила 9: їх додає Keystatic.
- На сайті кейси читає `src/lib/work.ts` (лише опубліковані, за полем `order`); сторінки `/work` і `/work/[slug]` описані в `docs/work.md`.
- Превʼю чернеток (Draft Mode): `src/lib/preview.ts`, маршрути `src/app/api/preview/`, описано в `docs/work.md`. Сторінки читають кейси через `getWorkList` і `getWorkCase`; `getPublishedWork` — лише для `generateStaticParams`.
- Два кореневі layout через route groups: `src/app/(site)/layout.tsx` — сайт (шапка, футер, фон), `src/app/(admin)/layout.tsx` — адмінка на весь екран. Адреси сторінок не змінюються. Нові сторінки сайту кладемо в `src/app/(site)/`.

## Посилання

- План сайту: `docs/plan.md`
- Шапка й футер, спільні для всіх сторінок: `docs/layout.md`
- Опис головної сторінки (секції, тексти, поведінка на 375–1440): `docs/homepage.md`
- Опис сторінки «Про мене», `/about` (секції, тексти, поведінка на 375–1440): `docs/about.md`
- Опис сторінок «Роботи», `/work` і `/work/[slug]`: `docs/work.md`
- Опис сторінки «Контакти», `/contact` (секції, тексти, поведінка на 375–1440): `docs/contact.md`
- Storybook: `npm run storybook` (http://localhost:6006), збірка `npm run build-storybook`. Історії: `Components/Button`, `Components/FormField`, `Components/Navigation`, `Components/Logo`, `Components/LanguageSwitcher`, `Components/TextLink`, сторінка `Foundations/Tokens`. Налаштування — `.storybook/`.
