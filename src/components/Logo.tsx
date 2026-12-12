import Link from 'next/link';

export interface LogoProps {
  /** Куди веде логотип (зазвичай на початок головної). */
  href?: string;
  /** Текст логотипа. Лише латиниця: у шрифті логотипа немає кирилиці. */
  children?: string;
  /** Логотип веде на поточну сторінку: стан активного пункту й `aria-current="page"`. */
  current?: boolean;
  /** Реакція на натискання (навігація закриває меню). */
  onClick?: () => void;
}

/**
 * Логотип сайту: імʼя й прізвище шрифтом `logo`, великими літерами, завжди в
 * один рядок. Від ширини `md` розмір `text-logo` (20 px), на вужчому екрані
 * менший: `text-body` (16 px). Це посилання на початок сторінки.
 */
export function Logo({
  href = '#',
  children = 'VALERIA ZHMIDA',
  current = false,
  onClick,
}: LogoProps) {
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      onClick={onClick}
      /* `inline-block`: поле посилання дорівнює висоті рядка (не менше 24 px). */
      className={`inline-block whitespace-nowrap rounded-control font-logo text-body uppercase hover:text-accent md:text-logo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text ${
        current ? 'text-accent underline decoration-2 underline-offset-4' : 'text-text'
      }`}
    >
      {children}
    </Link>
  );
}
