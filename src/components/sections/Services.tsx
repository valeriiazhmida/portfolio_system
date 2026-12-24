import { IntroWords } from '@/components/motion/IntroWords';

const services = [
  {
    title: 'Від досліджень до макетів',
    art: (
      <>
        <path d="M4 12h26v22H4zM12 44h26v22H12zM10 20h14M10 26h8M18 52h14M18 58h8" />
        <path d="M46 39h18m-6-6 6 6-6 6" />
        <rect x="74" y="6" width="42" height="66" rx="5" />
        <path d="M82 16h18M82 26h26v18H82zM82 53h26M82 61h16" />
      </>
    ),
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    text: (
      <>
        Досліджую потреби користувачів, будую їхній шлях і&nbsp;створюю макети.
        Тестую рішення та доопрацьовую слабкі місця.
      </>
    ),
  },
  {
    title: 'Дизайн під різні формати',
    art: (
      <>
        <rect x="2" y="8" width="64" height="48" rx="4" />
        <path d="M22 70h24M34 56v14M10 20h28M10 28h18" />
        <rect x="74" y="22" width="24" height="48" rx="4" />
        <rect x="104" y="36" width="14" height="34" rx="3" />
      </>
    ),
    icon: (
      <>
        <path d="M13 17H3V4h16v3" />
        <path d="M7 21h6M10 17v4" />
        <rect x="16" y="10" width="6" height="11" rx="1" />
      </>
    ),
    text: (
      <>
        Проєктую мобільні додатки, лендинги й&nbsp;вебсервіси. Враховую задачу
        продукту та адаптую інтерфейс під екрани.
      </>
    ),
  },
  {
    title: 'Живі сайти для тестування',
    art: (
      <>
        <rect x="12" y="6" width="88" height="62" rx="5" />
        <path d="M12 20h88M20 13h1m6 0h1M24 32h40M24 40h28" />
        <rect x="24" y="50" width="30" height="9" rx="4.5" />
        <path d="m86 42 30 12-13 4-5 13z" className="fill-surface" />
      </>
    ),
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
        <path d="m10 12 5 3-5 3z" />
      </>
    ),
    text: (
      <>
        Збираю інтерактивну версію сайту, щоб команда могла перевірити ідею
        до&nbsp;розробки. Готове рішення передаю розробникам.
      </>
    ),
  },
];

const lineIcon = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

/* Порожні блоки по 32px (лише від `lg`) складають сходинки. */
const steps = (count: number) =>
  Array.from({ length: count }, (_, step) => (
    <div key={step} aria-hidden="true" className="hidden h-8 lg:block" />
  ));

/* Сходинки: від `lg` три картки однакової висоти в ряд, кожна наступна на 64px нижча.
   До `lg` одна під одною. Картки не клікабельні, тому ефекту наведення немає. */
export function Services() {
  return (
    <section
      id="services"
      className="flex flex-col gap-8 font-ui text-body text-text"
    >
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords scroll text="Мої послуги" />
      </h2>

      <div className="grid gap-4 lg:grid-cols-3">
        {services.map((service, index) => (
          <div key={service.title} data-reveal="item" className="flex flex-col">
            {steps(index * 2)}
            <div className="flex flex-1 flex-col gap-4 rounded-card border border-accent bg-surface p-6 text-pretty">
              <div className="flex items-start justify-between gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-card border border-line text-accent">
                  <svg viewBox="0 0 24 24" className="size-6" {...lineIcon}>
                    {service.icon}
                  </svg>
                </div>
                <svg viewBox="0 0 120 78" className="h-12 w-auto text-accent" {...lineIcon}>
                  {service.art}
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-lead font-medium text-accent">{service.title}</h3>
                <p className="text-text-muted">{service.text}</p>
              </div>
            </div>
            {steps((services.length - 1 - index) * 2)}
          </div>
        ))}
      </div>
    </section>
  );
}
