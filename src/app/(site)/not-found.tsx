import { TextLink } from '@/components/TextLink';

/* Сторінка «не знайдено» для сайту: невідома адреса, чернетка кейсу за прямим посиланням. */
export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-6 pt-4 font-ui text-body text-text lg:pt-8">
      <h1 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        Сторінку не знайдено
      </h1>
      <p className="text-lead font-normal">Такої сторінки немає або вона ще не опублікована.</p>
      <TextLink href="/work" size="lg">
        До робіт
      </TextLink>
    </section>
  );
}
