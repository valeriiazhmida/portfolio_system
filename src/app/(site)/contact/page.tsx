import type { Metadata } from 'next';
import { ContactChannels } from '@/components/sections/ContactChannels';
import { ContactFormSection } from '@/components/sections/ContactFormSection';
import { ContactIntro } from '@/components/sections/ContactIntro';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Контакти — VALERIA ZHMIDA',
  'Напишіть мені про свій проєкт: контакти й форма заявки UX/UI дизайнерки.',
);

/* Опис сторінки: docs/contact.md. */
export default function ContactPage() {
  return (
    <>
      <ContactIntro>
        <ContactChannels />
      </ContactIntro>
      <ContactFormSection />
    </>
  );
}
