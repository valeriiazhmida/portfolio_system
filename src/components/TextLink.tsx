import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';

export type TextLinkSize = 'md' | 'lg';
export type TextLinkVariant = 'body' | 'nav';

const sizes: Record<TextLinkSize, string> = {
  md: 'text-body',
  lg: 'text-lead font-medium',
};

/* Спільні стани всіх посилань: наведення, натискання, фокус. */
export const linkStates =
  'hover:text-accent active:text-accent-hover ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text';

/* Посилання в тілі сторінки завжди підкреслене. */
export const bodyLink = `text-text underline decoration-1 underline-offset-4 ${linkStates}`;

/* Посилання в меню шапки й футера: без підкреслення, крім поточної сторінки. */
export const navLink = `text-text ${linkStates}`;
export const navLinkCurrent = `text-accent underline decoration-2 underline-offset-4 ${linkStates}`;

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Куди веде посилання. */
  href: string;
  /** `body` — у тілі сторінки (підкреслене); `nav` — у меню (без підкреслення). */
  variant?: TextLinkVariant;
  /** Поточна сторінка (лише `nav`): `accent`, підкреслення й `aria-current="page"`. */
  current?: boolean;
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
  variant = 'body',
  current = false,
  disabled = false,
  size = 'md',
  children,
  ...rest
}: TextLinkProps) {
  const look = disabled
    ? 'cursor-not-allowed text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text ' +
      (variant === 'body' ? 'underline decoration-1 underline-offset-4' : '')
    : variant === 'body'
      ? bodyLink
      : current
        ? navLinkCurrent
        : navLink;

  const shared = {
    ...rest,
    role: disabled ? 'link' : undefined,
    tabIndex: disabled ? 0 : rest.tabIndex,
    'aria-disabled': disabled || undefined,
    'aria-current': current ? ('page' as const) : undefined,
    className: `inline-flex rounded-control px-3 py-2 font-ui ${sizes[size]} ${look}`,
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
