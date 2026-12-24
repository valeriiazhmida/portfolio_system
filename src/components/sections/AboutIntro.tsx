import Image from 'next/image';
import aboutPhoto from '@/assets/about-photo-cropped.jpg';
import { IntroWords } from '@/components/motion/IntroWords';

/* Скотч на кутах фото, як на першому екрані головної. */
const tape = 'absolute h-6 w-24 -rotate-45 bg-line/80';

/* Відступи, колонки й розмір фото ті самі, що на першому екрані головної (`Hero.tsx`).
   До `lg` фото над текстом; від `lg` фото ліворуч (4 колонки з 12), текст праворуч. */
export function AboutIntro() {
  return (
    <section
      id="about-intro"
      className="flex flex-1 flex-col gap-8 pt-4 pb-8 lg:pt-8 lg:grid lg:grid-cols-12 lg:items-center"
    >
      {/* mt-8 і lg:my-2: скотч над фото не заходить на шапку. */}
      <div data-intro="photo" data-parallax="lift" className="relative mx-auto mt-8 w-2/3 -rotate-3 md:w-1/2 lg:col-span-4 lg:mx-8 lg:my-2 lg:w-auto xl:mr-0 xl:w-full">
        <Image
          src={aboutPhoto}
          alt="Валерія Жміда"
          priority
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 67vw"
          className="aspect-portrait w-full object-cover shadow-photo"
        />
        <span aria-hidden="true" className={`${tape} -left-12 -top-3`} />
        <span aria-hidden="true" className={`${tape} -bottom-3 -right-12`} />
      </div>

      {/* z-1: текст лежить поверх скотчу, але під меню (z-10). */}
      {/* Від `lg` текст у колонках 6–12: пʼята порожня й відділяє його від фото. */}
      <div className="relative z-1 flex min-w-0 flex-col gap-4 lg:col-span-7 lg:col-start-6">
        <h1 className="font-heading text-heading text-text md:text-display-sm lg:text-display-md xl:text-display">
          <IntroWords text="UX/UI дизайнерка" />
        </h1>
        <div data-intro="text" className="border-l-4 border-accent pl-4 md:w-3/4">
          <p className="font-ui text-lead font-normal text-text lg:text-subheading">
            Мене звати Валерія&nbsp;Жміда. Люблю робити складне простим. Мені важливо, щоб
            користувач легко орієнтувався в&nbsp;продукті й&nbsp;без зусиль
            досягав своєї мети.
          </p>
        </div>
      </div>
    </section>
  );
}
