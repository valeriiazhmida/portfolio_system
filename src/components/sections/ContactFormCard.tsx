import { ContactForm } from './ContactForm';

/* Картка форми заявки з синьою обводкою: спільна для головної (`Contact.tsx`) і `/contact`.
   У картці до `lg` текст над формою, від `lg` ліворуч від неї. id секції тут немає: його задає сторінка. */
export function ContactFormCard() {
  return (
    <div data-reveal="item" className="flex flex-col gap-6 rounded-card border border-accent bg-surface p-6 lg:grid lg:grid-cols-2 lg:gap-8 lg:p-8">
      <ContactForm />
    </div>
  );
}
