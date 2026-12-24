import { PageTransition } from '@/components/motion/PageTransition';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';
import { Intro } from '@/components/motion/Intro';
import { IntroWords } from '@/components/motion/IntroWords';
import { CaseGrid } from '@/components/sections/CaseCard';
import { pageMetadata } from '@/lib/seo';
import { getWorkList } from '@/lib/work';

export const metadata: Metadata = pageMetadata(
  'Роботи — VALERIA ZHMIDA',
  'Кейси UX/UI дизайнерки: задача, процес і результат.',
);

/* Список робіт: лише опубліковані кейси з Keystatic, за полем «Order». Опис: docs/work.md. */
export default async function WorkPage() {
  const works = await getWorkList();

  return (
    <PageTransition>
      <section id="work" className="flex flex-col gap-8 pt-4 font-ui text-body text-text lg:pt-8">
        <h1 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
          <Intro>
            <IntroWords text="Роботи" />
          </Intro>
        </h1>
        {works.length > 0 ? (
          <ScrollReveal>
            <CaseGrid works={works} headingLevel="h2" />
          </ScrollReveal>
        ) : (
          <p className="text-lead text-text-muted">Кейси зʼявляться тут найближчим часом.</p>
        )}
      </section>
    </PageTransition>
  );
}
