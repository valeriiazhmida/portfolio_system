import { Button } from '@/components/Button';

/* На телефоні кнопка на всю ширину, від `md` за шириною тексту. */
export function AboutCta() {
  return (
    <section id="about-cta" className="flex flex-col items-start gap-4">
      <h2 className="font-heading text-heading-sm text-text md:text-heading-md lg:text-heading">
        Маєте вакансію для мене? Напишіть
      </h2>
      <Button href="/#contact" className="w-full md:w-auto">
        Написати мені
      </Button>
    </section>
  );
}
