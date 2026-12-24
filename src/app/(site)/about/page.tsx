import { PageTransition } from '@/components/motion/PageTransition';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';
import { Intro } from '@/components/motion/Intro';
import { AboutCta } from '@/components/sections/AboutCta';
import { AboutExperience } from '@/components/sections/AboutExperience';
import { AboutFacts } from '@/components/sections/AboutFacts';
import { AboutIntro } from '@/components/sections/AboutIntro';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  'Про мене — VALERIA ZHMIDA',
  'UX/UI дизайнерка: досвід, підхід до роботи і те, з чим я допомагаю малому та середньому бізнесу.',
);

/* Опис сторінки: docs/about.md. */
export default function AboutPage() {
  return (
    <PageTransition>
      <ScrollReveal>
        {/* Від `lg` перший екран, як на головній. Нижче вступ коротший за екран,
            тому без мінімальної висоти, щоб під ним не було порожнечі. */}
        <div className="flex flex-col lg:min-h-first-screen">
          <Intro>
            <AboutIntro />
          </Intro>
        </div>
        <AboutExperience />
        <AboutFacts />
        <AboutCta />
      </ScrollReveal>
    </PageTransition>
  );
}
