import type { AnchorHTMLAttributes } from 'react';

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Куди веде посилання. */
  href: string;
  /** Вимкнене посилання: нікуди не веде, але лишається у фокусі (aria-disabled). */
  disabled?: boolean;
}

/**
 * Текстове посилання дизайн-системи: без заливки й межі, на hover текст `accent`.
 */
export function TextLink({
  href,
  disabled = false,
  children,
  ...rest
}: TextLinkProps) {
  return (
    <a
      {...rest}
      /* Без `href` посилання не спрацьовує; фокус і роль повертають атрибути нижче. */
      href={disabled ? undefined : href}
      role={disabled ? 'link' : undefined}
      tabIndex={disabled ? 0 : rest.tabIndex}
      aria-disabled={disabled || undefined}
      className={
        'inline-flex rounded-control px-3 py-2 font-ui text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text ' +
        (disabled ? 'cursor-not-allowed text-text-muted' : 'text-text hover:text-accent')
      }
    >
      {children}
    </a>
  );
}
