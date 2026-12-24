import Image from 'next/image';
import Link from 'next/link';
import type { WorkSummary } from '@/lib/work';

/* Картка кейсу: обкладинка, назва, роль і рік, теги, короткий опис. Вигляд — як у контентної
   картки, але вона клікабельна: посилання на назві розтягнуте на всю картку (`after:inset-0`),
   тож картка одна ціль для миші й клавіатури, а текст картки не дублюється в посиланні.
   Hover: назва підкреслюється. Фокус: контур по всій картці. */
export function CaseCard({
  work,
  headingLevel = 'h3',
}: {
  work: WorkSummary;
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;

  return (
    <li data-reveal="item" className="group relative flex flex-col gap-4 rounded-card border border-accent bg-surface p-6 text-pretty">
      {work.cover && (
        /* Рамка 16/10 лишає всі картки однаковими, хоч обкладинки різних пропорцій. */
        <div className="overflow-hidden rounded-card">
        <Image
          data-parallax="cover"
          src={work.cover.src}
          width={work.cover.width}
          height={work.cover.height}
          alt={work.coverAlt}
          unoptimized={work.cover.unoptimized}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="aspect-cover w-full object-cover object-top"
        />
        </div>
      )}
      <div className="flex flex-col gap-3">
        <Heading className="text-lead font-medium text-accent">
          <Link
            href={`/work/${work.slug}`}
            className="underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-text"
          >
            {work.title}
          </Link>
        </Heading>
        <p className="text-caption text-text-muted">
          {work.role} · {work.year}
        </p>
        {work.tags.length > 0 && (
          <ul aria-label="Теги" className="flex flex-wrap gap-2">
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
        <p className="text-text-muted">{work.summary}</p>
      </div>
    </li>
  );
}

/** Сітка карток: одна колонка, від `md` дві, від `lg` три. */
export function CaseGrid({
  works,
  headingLevel,
}: {
  works: WorkSummary[];
  headingLevel?: 'h2' | 'h3';
}) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {works.map((work) => (
        <CaseCard key={work.slug} work={work} headingLevel={headingLevel} />
      ))}
    </ul>
  );
}
