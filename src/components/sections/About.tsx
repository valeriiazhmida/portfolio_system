import { IntroWords } from '@/components/motion/IntroWords';
import Link from 'next/link';
import { ArtReveal } from '@/components/motion/ArtReveal';
import { AboutIllustration } from './AboutIllustration';
import { sectionLink } from './sectionLink';

/* Короткий вступ і посилання на /about, де весь вміст про мене.
   Від `lg` праворуч від тексту ілюстрація, на вужчих екранах її немає. */
export function About() {
  return (
    <section
      id="about"
      className="flex flex-col gap-6 font-ui text-body text-text lg:grid lg:grid-cols-2 lg:items-center lg:gap-8"
    >
      <div className="flex flex-col items-start gap-6">
        <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords scroll text="Про мене" />
      </h2>
        <div data-reveal="wipe" className="border-l-4 border-accent pl-4 md:w-3/4 lg:w-auto">
          <p className="text-lead font-normal lg:text-subheading">
            Мене звати Валерія&nbsp;Жміда, я{' '}
            <span className="font-medium text-accent">UX/UI дизайнерка</span>.{' '}
            <span className="font-medium text-accent">Спрощую</span> складні
            інтерфейси, щоб ними можна було користуватися{' '}
            <span className="font-medium text-accent">без підказок</span> і запитань
            до ШІ. Мені важливо, щоб людина одразу розуміла, що робити далі.
          </p>
        </div>
        <div data-reveal="item">
          <Link href="/about" className={sectionLink}>
            Більше про мене
          </Link>
        </div>
      </div>
      <div className="hidden w-3/4 justify-self-center lg:block">
        <ArtReveal art="line">
          <AboutIllustration />
        </ArtReveal>
      </div>
    </section>
  );
}
