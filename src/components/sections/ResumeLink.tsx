import { TextLink } from '@/components/TextLink';

/* Резюме на /contact і /about: текст відкриває PDF у новій вкладці, іконка поруч завантажує файл.
   `-ml-3` вирівнює текст із лівим краєм колонки (у посилання є px-3). */
export function ResumeLink() {
  return (
    <div className="flex items-center">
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
        className="-ml-1 inline-flex rounded-control p-2 text-text hover:bg-surface hover:text-accent active:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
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
  );
}
