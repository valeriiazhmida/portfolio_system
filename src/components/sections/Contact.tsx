import { IntroWords } from '@/components/motion/IntroWords';
import Link from 'next/link';
import { ContactFormCard } from './ContactFormCard';
import { sectionLink } from './sectionLink';

/* Заголовок над карткою з формою. Сама картка — `ContactFormCard`, спільна з `/contact`.
   Під карткою посилання на /contact. */
export function Contact() {
  return (
    <section
      id="contact"
      className="flex w-full flex-col gap-4 font-ui text-body text-text"
    >
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords scroll text="Співпраця" />
      </h2>
      <ContactFormCard />
      <p data-reveal="item" className="text-lead font-normal text-text-muted">
        Інші способи зв&apos;язку — на сторінці{' '}
        <Link href="/contact" className={sectionLink}>
          Контакти
        </Link>
      </p>
    </section>
  );
}
