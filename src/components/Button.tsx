import Link from 'next/link';
import { useId,type ButtonHTMLAttributes, type MouseEvent } from 'react';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'md' | 'lg';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'> {
  /** Вигляд кнопки: `primary` — на акценті, `secondary` — без заливки, з межею. */
  variant?: ButtonVariant;
  /** Розмір: `md` — звичайний, `lg` — великий. */
  size?: ButtonSize;
  /** Вимкнена кнопка. Лишається у фокусі (aria-disabled), клік не спрацьовує. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, звʼязане з нею через aria-describedby. */
  disabledReason?: string;
  /**
   * Якщо задано, замість `<button>` рендериться посилання з тим самим
   * виглядом (сторінки сайту — через `Link`). Для дій, що ведуть на секцію чи сторінку. Не поєднується з `disabled`.
   */
  href?: string;
  /** Разом з `href`: посилання завантажує файл. Рядок задає назву збереженого файлу. */
  download?: string | boolean;
}

const base =
  'inline-flex items-center justify-center rounded-control font-ui text-body md:text-button cursor-pointer ' +
  'transition duration-200 ease-out motion-reduce:active:scale-100! ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text';

const sizes: Record<ButtonSize, string> = {
  md: 'px-4 py-3 md:px-6',
  lg: 'px-8 py-4',
};

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-on-accent shadow-control hover:bg-accent-hover hover:shadow-none active:bg-accent-hover active:scale-98',
  secondary:
    'border-2 border-text-muted bg-transparent text-text hover:border-text hover:bg-surface active:bg-line active:scale-98',
};

const disabledStyles: Record<ButtonVariant, string> = {
  primary: 'bg-line text-text-muted cursor-not-allowed',
  secondary: 'border-2 border-line bg-transparent text-text-muted cursor-not-allowed',
};

/**
 * Кнопка дизайн-системи. Два варіанти (основна й другорядна), два розміри.
 * Вимкнена кнопка не використовує атрибут `disabled`, тому лишається у фокусі.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  disabledReason,
  className = '',
  children,
  onClick,
  type = 'button',
  href,
  download,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const classes = [
    base,
    sizes[size],
    disabled ? disabledStyles[variant] : variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (href !== undefined) {
    const linkClasses = [base, sizes[size], variants[variant], className]
      .filter(Boolean)
      .join(' ');

    /* Сторінки сайту відкриваємо через `Link` (з переходом між сторінками); якорі, файли й зовнішні адреси — звичайним `<a>`. */
    if (!download && href.startsWith('/') && !/\.\w+$/.test(href)) {
      return (
        <Link href={href} className={linkClasses}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} download={download} className={linkClasses}>
        {children}
      </a>
    );
  }

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <button
        {...rest}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={hasReason ? reasonId : rest['aria-describedby']}
        onClick={handleClick}
        className={classes}
      >
        {children}
      </button>
      {hasReason && (
        <p id={reasonId} className="font-ui text-caption text-text-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
