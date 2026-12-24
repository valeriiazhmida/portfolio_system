import { IntroWords } from '@/components/motion/IntroWords';


const facts = [
  {
    title: 'Навчання',
    text: 'Завершила курси «UX/UI дизайнер» та «AI UX/UI Engineering» у GoIT.',
  },
  {
    title: 'Інструменти',
    text: 'Впевнено працюю у Figma, а рутину доручаю ШІ, щоб швидше переходити від ідеї до результату.',
  },
  {
    title: 'Формат роботи',
    text: 'Шукаю віддалену роботу з частковою зайнятістю в дружній команді, де зможу розвиватися як дизайнерка.',
  },
  {
    title: 'Поза роботою',
    text: 'Займаюся спортом, щоб розвантажити голову, і люблю гуляти в нових місцях.',
  },
];

/* До `lg` одна колонка, від `lg` дві. */
export function AboutFacts() {
  return (
    <section
      id="about-facts"
      className="flex flex-col gap-6 font-ui text-body text-text"
    >
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords scroll text="Кілька фактів про мене" />
      </h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {facts.map((fact) => (
          <div
            key={fact.title}
            data-reveal="item"
            className="flex flex-col gap-3 rounded-card border border-accent bg-surface p-6"
          >
            <h3 className="text-lead font-medium text-accent">{fact.title}</h3>
            <p className="text-text-muted">{fact.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
