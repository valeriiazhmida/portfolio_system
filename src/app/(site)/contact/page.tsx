import { PageTransition } from '@/components/motion/PageTransition';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';
import { Intro } from '@/components/motion/Intro';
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
    <PageTransition>
      <ScrollReveal>
        <Intro>
          <ContactIntro>
            <ContactChannels />
          </ContactIntro>
        </Intro>
        <ContactFormSection />
      </ScrollReveal>
    </PageTransition>
  );
}
