import Image from 'next/image';
import heroPhoto from '@/assets/hero-photo-framed.jpg';
import { Button } from '@/components/Button';
import { IntroWords } from '@/components/motion/IntroWords';

/* Скотч на кутах фото: сіра стрічка навскіс, центр на куті. */
const tape = 'absolute h-6 w-24 -rotate-45 bg-line/80';

/* До `lg` фото під текстом; від `lg` фото ліворуч, текст праворуч. */
export function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-1 flex-col gap-8 pt-4 pb-8 lg:pt-8 lg:grid lg:grid-cols-12 lg:items-center"
    >
      {/* z-1: текст і кнопки лежать поверх скотчу, але під меню (z-10). */}
      <div className="relative z-1 flex min-w-0 flex-col gap-8 lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:mr-2 lg:justify-self-end">
        <div className="flex flex-col gap-4">
          <h1 className="font-heading text-heading text-text md:text-display-sm lg:text-display-md xl:text-display">
            <span className="xl:block xl:whitespace-nowrap">
              <IntroWords text="Створюю вебпродукти," />{' '}
            </span>
            <span className="xl:block xl:whitespace-nowrap">
              <IntroWords text={'з\u00a0якими можна працювати'} />{' '}
            </span>
            <span className="font-bold italic text-accent whitespace-nowrap xl:block">
              <IntroWords text="без інструкцій" />
            </span>
          </h1>
          <p data-intro="text" className="font-ui text-lead text-text-muted">
            UX/UI дизайнер для малого та середнього бізнесу
          </p>
        </div>
        {/* За шириною тексту, в один ряд, доки влазять; інакше одна під одною. */}
        <div data-intro="actions" className="flex flex-wrap gap-2 md:gap-4">
          <Button href="#contact" className="flex-none">
            Написати
          </Button>
          <Button
            href="#cases"
            variant="secondary"
            className="flex-none whitespace-nowrap"
          >
            Переглянути проєкти
          </Button>
        </div>
      </div>

      <div data-intro="photo" data-parallax="lift" className="relative mx-auto w-2/3 -rotate-3 md:w-1/2 lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:mx-8 lg:my-2 lg:w-auto xl:mr-0 xl:w-full">
        <Image
          src={heroPhoto}
          alt="Валерія Жміда"
          priority
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 67vw"
          className="aspect-portrait w-full object-cover shadow-photo"
        />
        <span aria-hidden="true" className={`${tape} -left-12 -top-3`} />
        <span aria-hidden="true" className={`${tape} -bottom-3 -right-12`} />
      </div>
    </section>
  );
}
