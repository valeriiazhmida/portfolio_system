import { IntroWords } from '@/components/motion/IntroWords';
import { Button } from '@/components/Button';
import { ContactFormCard } from './ContactFormCard';

/* Заголовок над карткою з формою. Сама картка — `ContactFormCard`, спільна з `/contact`.
   Під карткою кнопка на /contact. */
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
      <div data-reveal="item" className="flex flex-wrap items-center gap-4">
        <p className="text-lead font-normal text-text-muted">
          Інші способи зв&apos;язку — на сторінці
        </p>
        <Button href="/contact" variant="secondary">
          Контакти
        </Button>
      </div>
    </section>
  );
}
