import { ContactFormCard } from './ContactFormCard';

/* Заголовок над карткою з формою. Сама картка — `ContactFormCard`, спільна з `/contact`. */
export function Contact() {
  return (
    <section
      id="contact"
      className="flex w-full flex-col gap-4 font-ui text-body text-text"
    >
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">Співпраця</h2>
      <ContactFormCard />
    </section>
  );
}
