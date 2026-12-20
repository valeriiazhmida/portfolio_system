import { ContactChannels } from '@/components/sections/ContactChannels';
import { ContactFormSection } from '@/components/sections/ContactFormSection';
import { ContactIntro } from '@/components/sections/ContactIntro';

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
