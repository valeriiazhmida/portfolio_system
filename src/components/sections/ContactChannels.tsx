'use client';

import { useEffect, useRef, useState } from 'react';
import { TextLink } from '@/components/TextLink';

const EMAIL = 'valeriiazhmida@gmail.com';

type CopyState = 'idle' | 'done' | 'fail';

const labels: Record<CopyState, string> = {
  idle: 'Скопіювати пошту',
  done: 'Скопійовано',
  fail: 'Не вдалося скопіювати',
};

/* Канали: три блоки, у кожному одне під одним назва, посилання й підпис. До `lg` блоки один під одним, від `lg`
   три блоки поруч (пошта, LinkedIn, резюме) на всю ширину контенту: перший біля лівого краю, останній біля правого, проміжки рівні; усередині блоку все по лівому краю. `-ml-3` на посиланні вирівнює його текст
   з лівим краєм колонки (у посилання є px-3), `-ml-1` на іконці тримає її біля тексту, але так, щоб фон при hover не заходив на текст. */
const row = 'flex flex-col py-4 lg:py-0';
const name = 'text-lead font-medium text-accent';
const linkCell = 'flex items-center';
const note = 'text-caption text-text-muted';

export function ContactChannels() {
  const [copy, setCopy] = useState<CopyState>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    let next: CopyState = 'done';
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      next = 'fail';
    }
    setCopy(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopy('idle'), 2000);
  };

  return (
    <section id="contact-channels" className="font-ui text-text">
      <ul className="flex w-full flex-col lg:flex-row lg:justify-between lg:gap-4 xl:gap-8">
        {/* Пошта: посилання й іконка копіювання. Іконка стає галочкою чи хрестиком на 2 секунди. */}
        <li className={row}>
          <p className={name}>Пошта</p>
          <div className={linkCell}>
            <div className="-ml-3">
              <TextLink href={`mailto:${EMAIL}`} size="lg">
                {EMAIL}
              </TextLink>
            </div>
            {/* Без межі, за розміром тексту: іконка 20px, відступи p-2. */}
            <button
              type="button"
              onClick={handleCopy}
              aria-label={labels[copy]}
              title={labels[copy]}
              className={
                '-ml-1 inline-flex cursor-pointer rounded-control p-2 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text ' +
                (copy === 'fail' ? 'text-danger' : 'text-text hover:text-accent')
              }
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {copy === 'idle' && (
                  <>
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                  </>
                )}
                {copy === 'done' && <path d="m5 12.5 4.5 4.5L19 7.5" />}
                {copy === 'fail' && <path d="M6 6l12 12M18 6 6 18" />}
              </svg>
            </button>
          </div>
          <p className={note}>Відповідаю протягом одного робочого дня</p>
          <span role="status" className="sr-only">
            {copy === 'idle' ? '' : labels[copy]}
          </span>
        </li>

        <li className={row}>
          <p className={name}>Лінкедін</p>
          <div className={linkCell}>
            <div className="-ml-3">
              <TextLink href="https://www.linkedin.com/in/valeriia-zhmida/" size="lg">
                LinkedIn
              </TextLink>
            </div>
          </div>
          <p className={note}>У LinkedIn відповідаю довше, ніж на пошту</p>
        </li>

        <li className={row}>
          <p className={name}>Досвід</p>
          <div className={linkCell}>
            {/* Текст відкриває PDF у новій вкладці, іконка поруч завантажує файл. */}
            <div className="-ml-3">
              <TextLink href="/resume.pdf" target="_blank" rel="noopener" size="lg">
                Резюме (PDF)
              </TextLink>
            </div>
            <a
              href="/resume.pdf"
              download="Zhmida-Valeriia-resume.pdf"
              aria-label="Завантажити резюме"
              title="Завантажити резюме"
              className="-ml-1 inline-flex rounded-control p-2 text-text hover:bg-surface hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
              </svg>
            </a>
          </div>
          <p className={note}>Коротко про мій досвід і навички</p>
        </li>
      </ul>
    </section>
  );
}
