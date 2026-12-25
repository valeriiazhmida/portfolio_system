import { PageTransition } from '@/components/motion/PageTransition';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Intro } from '@/components/motion/Intro';
import { IntroWords } from '@/components/motion/IntroWords';
import { CaseBody } from '@/components/sections/CaseBody';
import { CaseGrid } from '@/components/sections/CaseCard';
import { defaultOgImage, pageMetadata } from '@/lib/seo';
import { getPublishedWork, getWorkCase, getWorkList } from '@/lib/work';

/* Лише опубліковані кейси. Чернетки сюди не потрапляють, а за прямою адресою їх не знаходить
   `getWorkCase` (див. `notFound()` нижче), крім режиму превʼю. Опис сторінки: docs/work.md. */
export async function generateStaticParams() {
  const works = await getPublishedWork();
  /* З Cache Components масив не може бути порожнім: без опублікованих кейсів
     віддаємо службову адресу, яку сторінка відхиляє як «не знайдено». */
  return works.length > 0 ? works.map(({ slug }) => ({ slug })) : [{ slug: '__none__' }];
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkCase(slug);
  if (!work) return {};

  /* Картинка з поля «Sharing image»; якщо її немає, беремо спільну. */
  return pageMetadata(work.title, work.summary, work.ogImage ?? defaultOgImage);
}

/* `params` чекаємо всередині `<Suspense>`: так Next.js готує спільну оболонку сторінки, поки адреса
   невідома, а сам кейс підставляє, щойно `await params` дає адресу. */
async function CaseContent({ params }: Pick<PageProps<'/work/[slug]'>, 'params'>) {
  const { slug } = await params;
  const work = await getWorkCase(slug);
  if (!work) notFound();

  const others = (await getWorkList()).filter((item) => item.slug !== work.slug);

  return (
    <ScrollReveal>
      <Intro>
        <section className="flex flex-col gap-6 pt-2 font-ui text-body text-text">
          {/* Стрілка й заголовок ближче одне до одного, ніж решта блоків. */}
          <div className="flex flex-col gap-2">
            {/* Лише стрілка, стани — як в іконки копіювання пошти на /contact. */}
            <div data-intro="label" className="-ml-3 self-start">
              <Link
                href="/work"
                aria-label="Усі роботи"
                title="Усі роботи"
                className="inline-flex rounded-control p-2 text-text hover:bg-surface hover:text-accent active:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 12H4m7-7-7 7 7 7" />
                </svg>
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              <h1 className="font-heading text-heading text-text md:text-display-sm lg:text-display-md xl:text-display">
                <IntroWords text={work.title} />
              </h1>
              <dl data-intro="text" className="flex flex-wrap gap-x-8 gap-y-2">
                <div>
                  <dt className="text-caption text-text-muted">Роль</dt>
                  <dd>{work.role}</dd>
                </div>
                <div>
                  <dt className="text-caption text-text-muted">Рік</dt>
                  <dd>{work.year}</dd>
                </div>
              </dl>
              {work.tags.length > 0 && (
                <ul data-intro="text" aria-label="Теги" className="flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-control border border-line px-3 py-2 text-caption text-text"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div data-intro="text" className="border-l-4 border-accent pl-4 md:w-3/4">
            <p className="text-lead font-normal lg:text-subheading">{work.summary}</p>
          </div>
          {work.cover && (
            <div data-intro="photo" className="overflow-hidden rounded-card">
            <Image
              src={work.cover.src}
              width={work.cover.width}
              height={work.cover.height}
              alt={work.coverAlt}
              priority
              unoptimized={work.cover.unoptimized}
              sizes="(min-width: 1320px) 1320px, 100vw"
              className="aspect-video w-full object-cover object-top"
            />
            </div>
          )}
        </section>
      </Intro>

      <section className="font-ui text-body text-text">
        <div className="md:w-3/4 lg:w-2/3">
          <CaseBody source={work.body} />
        </div>
      </section>

      {others.length > 0 && (
        <section id="other-work" className="flex flex-col gap-8 font-ui text-body text-text">
          <h2 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
            <IntroWords scroll text="Інші роботи" />
          </h2>
          <CaseGrid works={others} />
        </section>
      )}
    </ScrollReveal>
  );
}

export default function CasePage(props: PageProps<'/work/[slug]'>) {
  return (
    <PageTransition>
      <Suspense fallback={<div aria-busy="true" className="min-h-first-screen" />}>
        <CaseContent params={props.params} />
      </Suspense>
    </PageTransition>
  );
}
