import { PageTransition } from '@/components/motion/PageTransition';
import { Intro } from '@/components/motion/Intro';
import { IntroWords } from '@/components/motion/IntroWords';
import { TextLink } from '@/components/TextLink';

/* Сторінка «не знайдено» для сайту: невідома адреса, чернетка кейсу за прямим посиланням. */
export default function NotFound() {
  return (
    <PageTransition>
      <Intro>
        <section className="flex flex-col items-start gap-6 pt-4 font-ui text-body text-text lg:pt-8">
          <h1 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
            <IntroWords text="Сторінку не знайдено" />
          </h1>
          <p data-intro="text" className="text-lead font-normal">Такої сторінки немає або вона ще не опублікована.</p>
          <div data-intro="actions">
            <TextLink href="/work" size="lg">
              До робіт
            </TextLink>
          </div>
        </section>
      </Intro>
    </PageTransition>
  );
}
