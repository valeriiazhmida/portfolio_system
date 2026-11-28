export interface LogoProps {
  /** Куди веде логотип (зазвичай на початок головної). */
  href?: string;
  /** Текст логотипа. Лише латиниця: у шрифті логотипа немає кирилиці. */
  children?: string;
}

/**
 * Логотип сайту: імʼя й прізвище шрифтом `logo`, великими літерами, завжди в
 * один рядок. Від ширини `md` розмір `text-logo` (20 px), на вужчому екрані
 * менший: `text-body` (16 px). Це посилання на початок сторінки.
 */
export function Logo({ href = '#', children = 'VALERIA ZHMIDA' }: LogoProps) {
  return (
    <a
      href={href}
      className="whitespace-nowrap rounded-control font-logo text-body uppercase text-text hover:text-accent md:text-logo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
    >
      {children}
    </a>
  );
}
