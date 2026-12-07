const blocks = [
  {
    label: 'Освіта',
    text: <>Завершила курси «UX/UI дизайнер» та «AI UX/UI Engineering» у&nbsp;GoIT.</>,
  },
  {
    label: 'Досвід',
    text: (
      <>
        Здобуваю командний досвід в&nbsp;українському волонтерському{' '}
        <span className="whitespace-nowrap">IT-проєкті</span> Junfolio.
      </>
    ),
  },
  {
    label: 'Інструменти',
    text: (
      <>
        Працюю у&nbsp;Figma та Adobe Photoshop. Залучаю Claude і&nbsp;ChatGPT,
        а&nbsp;також Krea.
      </>
    ),
  },
  {
    label: 'Співпраця',
    text: <>Шукаю віддалену роботу з&nbsp;частковою зайнятістю.</>,
  },
];

const card = 'rounded-card border border-line bg-surface p-4 text-pretty';

/* Заголовок над усім розділом. Від `lg`: вступ із синьою лінією на висоту тексту ліворуч, по центру висоти карток, картки 2×2 праворуч. */
export function About() {
  return (
    <section
      id="about"
      className="flex flex-col gap-6 font-ui text-body text-text"
    >
      <h2 className="font-heading text-heading">Про мене</h2>

      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12">
        <div className="border-l-4 border-accent pl-4 md:w-3/4 lg:col-span-4 lg:w-auto lg:self-center">
          <p className="text-pretty text-lead font-normal">
            Мене звати Валерія, я{' '}
            <span className="font-medium text-accent">UX/UI дизайнерка</span>.{' '}
            <span className="font-medium text-accent">Спрощую</span> складні
            інтерфейси, щоб ними можна було користуватися{' '}
            <span className="whitespace-nowrap font-medium text-accent">без підказок</span> і&nbsp;запитань
            до ШІ.
          </p>
        </div>

        {/* auto-rows-fr: усі картки однакової висоти. */}
        <div className="grid gap-4 md:auto-rows-fr md:grid-cols-2 lg:col-span-8">
          {blocks.map((block) => (
            <div key={block.label} className={`${card} flex flex-col gap-2`}>
              <h3 className="font-medium text-accent">{block.label}</h3>
              <p>{block.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
