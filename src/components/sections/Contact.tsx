import { ContactForm } from './ContactForm';

/* Заголовок над карткою з синьою обводкою. У картці до `lg` текст над формою, від `lg` ліворуч від неї. */
export function Contact() {
  return (
    <section
      id="contact"
      className="flex w-full flex-col gap-4 font-ui text-body text-text"
    >
      <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">Співпраця</h2>
      <div className="flex flex-col gap-6 rounded-card border border-accent bg-surface p-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:p-8">
        <ContactForm />
      </div>
    </section>
  );
}
