import { ArtReveal } from '@/components/motion/ArtReveal';
import { IntroWords } from '@/components/motion/IntroWords';
import { Button } from '@/components/Button';
import { AboutIllustration } from './AboutIllustration';

/* Короткий вступ і кнопка на /about, де весь вміст про мене.
   Від `lg` текст ліворуч (6 колонок з 12), праворуч лінія веде від нього до кнопки;
   на вужчих екранах лінії немає. Усе зʼявляється однією чергою: текст, лінія, крапка, кнопка. */
export function About() {
  return (
    <section id="about" className="flex flex-col gap-6 font-ui text-body text-text">
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords scroll text="Про мене" />
      </h2>
      <ArtReveal art="about" className="flex flex-col items-start gap-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
        <div data-art="text" className="border-l-4 border-accent pl-4 md:w-3/4 lg:col-span-6 lg:w-auto">
          <p className="text-lead font-normal lg:text-subheading">
            Мене звати Валерія&nbsp;Жміда, я{' '}
            <span className="font-medium text-accent">UX/UI дизайнерка</span>.{' '}
            <span className="font-medium text-accent">Спрощую</span> складні
            інтерфейси, щоб ними можна було користуватися{' '}
            <span className="font-medium text-accent">без підказок</span> і запитань
            до ШІ. Мені важливо, щоб людина одразу розуміла, що робити далі.
          </p>
        </div>
        <div className="flex items-center gap-4 lg:col-span-6">
          <div className="hidden min-w-0 flex-1 lg:block">
            <AboutIllustration />
          </div>
          <div data-art="button" className="shrink-0">
            <Button href="/about" variant="secondary">
              Більше про мене
            </Button>
          </div>
        </div>
      </ArtReveal>
    </section>
  );
}
