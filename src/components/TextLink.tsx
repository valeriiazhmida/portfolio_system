import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';

export type TextLinkSize = 'md' | 'lg';

const sizes: Record<TextLinkSize, string> = {
  md: 'text-body',
  lg: 'text-lead font-medium',
};

/* Крупне посилання на hover не синіє, а підкреслюється: синій там уже займають заголовки поруч. */
const hovers: Record<TextLinkSize, string> = {
  md: 'hover:text-accent',
  lg: 'hover:underline hover:underline-offset-4',
};

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Куди веде посилання. */
  href: string;
  /** Вимкнене посилання: нікуди не веде, але лишається у фокусі (aria-disabled). */
  disabled?: boolean;
  /** Розмір тексту: `md` — звичайний, `lg` — крупний, коли посилання головне на екрані. */
  size?: TextLinkSize;
}

/**
 * Текстове посилання дизайн-системи: без заливки й межі, на hover текст `accent`.
 */
export function TextLink({
  href,
  disabled = false,
  size = 'md',
  children,
  ...rest
}: TextLinkProps) {
  const shared = {
    ...rest,
    role: disabled ? 'link' : undefined,
    tabIndex: disabled ? 0 : rest.tabIndex,
    'aria-disabled': disabled || undefined,
    className:
      'inline-flex rounded-control px-3 py-2 font-ui ' + sizes[size] + ' focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text ' +
      (disabled ? 'cursor-not-allowed text-text-muted' : 'text-text ' + hovers[size]),
  };

  /* Сторінки сайту відкриваємо через `Link`; файли, пошту й зовнішні адреси — звичайним `<a>`. */
  if (!disabled && href.startsWith('/') && !/\.\w+$/.test(href)) {
    return (
      <Link {...shared} href={href}>
        {children}
      </Link>
    );
  }

  return (
    /* Без `href` посилання не спрацьовує; фокус і роль повертають атрибути вище. */
    <a {...shared} href={disabled ? undefined : href}>
      {children}
    </a>
  );
}
