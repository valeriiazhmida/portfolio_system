import type { Metadata } from 'next';
import { CaseGrid } from '@/components/sections/CaseCard';
import { pageMetadata } from '@/lib/seo';
import { getPublishedWork } from '@/lib/work';

export const metadata: Metadata = pageMetadata(
  'Роботи — VALERIA ZHMIDA',
  'Кейси UX/UI дизайнерки: задача, процес і результат.',
);

/* Список робіт: лише опубліковані кейси з Keystatic, за полем «Order». Опис: docs/work.md. */
export default async function WorkPage() {
  const works = await getPublishedWork();

  return (
    <section id="work" className="flex flex-col gap-8 pt-4 font-ui text-body text-text lg:pt-8">
      <h1 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">Роботи</h1>
      {works.length > 0 ? (
        <CaseGrid works={works} headingLevel="h2" />
      ) : (
        <p className="text-lead text-text-muted">Кейси зʼявляться тут найближчим часом.</p>
      )}
    </section>
  );
}
