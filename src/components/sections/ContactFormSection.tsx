import { IntroWords } from '@/components/motion/IntroWords';
import { ContactFormCard } from './ContactFormCard';

/* Та сама картка форми, що на головній, з власним заголовком. */
export function ContactFormSection() {
  return (
    <section
      id="contact-form"
      className="flex w-full flex-col gap-4 font-ui text-body text-text"
    >
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords scroll text="Або заповніть форму" />
      </h2>
      <ContactFormCard />
    </section>
  );
}
