const blocks = [
  {
    label: 'Освіта',
    icon: (
      <>
        <path d="m2 9 10-5 10 5-10 5z" />
        <path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6" />
      </>
    ),
    text: <>Завершила курси «UX/UI дизайнер» та «AI UX/UI Engineering» у GoIT.</>,
  },
  {
    label: 'Досвід',
    icon: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V4h8v3M3 13h18" />
      </>
    ),
    text: (
      <>
        Здобуваю командний досвід в українському волонтерському{' '}
        <span className="whitespace-nowrap">IT-проєкті</span> Junfolio.
      </>
    ),
  },
  {
    label: 'Інструменти',
    icon: (
      <>
        <path d="M4 20l4-1L20 7l-3-3L5 16z" />
        <path d="m14 7 3 3" />
      </>
    ),
    text: (
      <>
        Працюю у Figma та Adobe Photoshop. Для пошуку ідей і швидшої
        роботи використовую Claude, ChatGPT та Krea.
      </>
    ),
  },
  {
    label: 'Формат роботи',
    icon: (
      <>
        <path d="M4 5h16v11H11l-5 4v-4H4z" />
        <path d="M8 9h8M8 12h5" />
      </>
    ),
    text: (
      <>
        Шукаю віддалену роботу з частковою зайнятістю. Хочу
        працювати в команді та вчитися на реальних задачах.
      </>
    ),
  },
];

/* Від `lg`: ліворуч заголовок (верхом нарівні з картками) і вступ по центру, праворуч чотири картки. */
export function About() {
  return (
    <section
      id="about"
      className="flex flex-col gap-6 font-ui text-body text-text"
    >
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12">
        {/* Від `lg` заголовок угорі колонки, нарівні з верхом карток; вступ по центру їхньої висоти. */}
        <div className="relative flex flex-col gap-6 lg:col-span-5 lg:justify-center">
          {/* `-mt-2` прибирає порожнечу над літерами, щоб вони стояли врівень із межею картки. */}
          <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading lg:absolute lg:top-0 lg:-mt-2">Про мене</h2>
          <div className="border-l-4 border-accent pl-4 md:w-3/4 lg:w-auto">
            <p className="text-lead font-normal lg:text-subheading">
              Мене звати Валерія, я{' '}
              <span className="font-medium text-accent">UX/UI дизайнерка</span>.{' '}
              <span className="font-medium text-accent">Спрощую</span> складні
              інтерфейси, щоб ними можна було користуватися{' '}
              <span className="font-medium text-accent">без підказок</span> і запитань
              до ШІ. Мені важливо, щоб людина одразу розуміла, що робити далі.
            </p>
          </div>
        </div>

        {/* auto-rows-fr: усі картки однакової висоти. */}
        <div className="grid gap-4 md:auto-rows-fr md:grid-cols-2 lg:col-span-7">
          {blocks.map((block) => (
            <div
              key={block.label}
              className="flex flex-col gap-3 rounded-card border border-accent bg-surface p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lead font-medium text-accent">{block.label}</h3>
                <div className="flex size-12 shrink-0 items-center justify-center rounded-card border border-line text-accent">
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
                    {block.icon}
                  </svg>
                </div>
              </div>
              <p className="text-text-muted">{block.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
