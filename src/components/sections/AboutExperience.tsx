import { IntroWords } from '@/components/motion/IntroWords';
import { ResumeLink } from './ResumeLink';

const items = [
  {
    label: 'Що мене цікавить',
    text: 'Чому людина розгублюється перед екраном і не знає, куди натиснути.',
    // Курсор, що завис зі знаком питання.
    icon: (
      <>
        <path d="m4 9 4 12 2.2-4.8L15 14z" />
        <path d="M14.5 5.5a2.8 2.8 0 1 1 4 2.5c-.8.4-1.2.9-1.2 1.8M17.3 12.8v.1" />
      </>
    ),
  },
  {
    label: 'Що вже спроєктувала',
    text: 'Додаток культурних подій, вебсервіс медитацій і лендинг магазину годинників.',
    // Карта скарбів із хрестиком.
    icon: (
      <>
        <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2z" />
        <path d="M6 15v.1M8.5 12.5v.1M13 9l4 4M17 9l-4 4" />
      </>
    ),
  },
  {
    label: 'Моя команда зараз',
    text: 'Беру участь в українському волонтерському IT-проєкті Junfolio, де разом з командою здобуваю досвід роботи над реальними продуктами.',
    // Деталь пазла: частина команди.
    icon: (
      <path d="M4 8h5V6.5a2.5 2.5 0 0 1 5 0V8h5v5h-1.5a2.5 2.5 0 0 0 0 5H19v3H4v-5h1.5a2.5 2.5 0 0 0 0-5H4z" />
    ),
  },
];

/* Рядки з іконками, розділені лініями. Ширина: на телефоні вся, на `md` три чверті, від `lg` дві третини. */
export function AboutExperience() {
  return (
    <section
      id="about-experience"
      className="flex flex-col items-start gap-4 font-ui text-text md:w-3/4 lg:w-2/3"
    >
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords scroll text="Де я відточую навички" />
      </h2>
      <ul className="flex w-full flex-col">
        {items.map((item) => (
          <li key={item.label} data-reveal="item" className="relative flex gap-4 py-6">
            <span aria-hidden="true" data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-line" />
            <div className="flex size-12 shrink-0 items-center justify-center rounded-card border border-line bg-surface text-accent">
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {item.icon}
              </svg>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-lead font-medium text-accent">{item.label}</h3>
              <p className="text-lead">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div data-reveal="item">
        <ResumeLink />
      </div>
    </section>
  );
}
