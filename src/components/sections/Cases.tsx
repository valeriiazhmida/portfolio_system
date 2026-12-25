import { IntroWords } from '@/components/motion/IntroWords';
import { Button } from '@/components/Button';
import { getWorkList } from '@/lib/work';
import { CaseGrid } from './CaseCard';

/* Блок робіт на головній: опубліковані кейси з Keystatic за порядком і кнопка на /work.
   Без жодного кейсу лишається тільки якір, `-mb-section` прибирає подвійний відступ. */
export async function Cases() {
  const works = await getWorkList();

  if (works.length === 0) return <section id="cases" className="-mb-section" />;

  return (
    <section id="cases" className="flex flex-col gap-8 font-ui text-body text-text">
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords scroll text="Мої проєкти" />
      </h2>
      <CaseGrid works={works} />
      <div data-reveal="item" className="flex justify-center">
        <Button href="/work" variant="secondary">
          Усі роботи
        </Button>
      </div>
    </section>
  );
}
