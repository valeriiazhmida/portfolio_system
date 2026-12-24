import { PageTransition } from '@/components/motion/PageTransition';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';
import { Intro } from '@/components/motion/Intro';
import { About } from '@/components/sections/About';
import { Cases } from '@/components/sections/Cases';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { pageMetadata, siteName } from '@/lib/seo';

export const metadata: Metadata = pageMetadata(
  siteName,
  'UX/UI дизайнер для малого та середнього бізнесу',
);

export default function Home() {
  return (
    <PageTransition>
      <ScrollReveal>
        {/* Перший екран; шапка з layout стоїть над ним. */}
        <div className="flex min-h-first-screen flex-col">
          <Intro>
            <Hero />
          </Intro>
        </div>
        <About />
        <Services />
        <Cases />
        <Contact />
      </ScrollReveal>
    </PageTransition>
  );
}
