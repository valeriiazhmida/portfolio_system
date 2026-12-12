export interface LanguageOption {
  /** Короткий код мови, що видно на сайті: «UA», «EN». */
  code: string;
  /** Повна назва мови для екранного диктора. */
  name: string;
  /** Адреса версії сайту цією мовою. */
  href: string;
}

export interface LanguageSwitcherProps {
  /** Доступні мови в порядку показу. */
  options: LanguageOption[];
  /** `code` поточної мови. Вона отримує `aria-current="true"`. */
  current: string;
  /** Назва перемикача для екранного диктора. */
  label?: string;
  /** Перемикач стоїть у відкритому меню (фон `surface`), тому hover робимо `canvas`. */
  inPanel?: boolean;
}

const link =
  'rounded-control font-ui text-body ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text';

/**
 * Перемикач мови сайту (UA | EN). Поточна мова темна й жирніша,
 * решта приглушені, на hover з заливкою `surface` (як пункти меню); між мовами стоїть розділювач.
 */
export function LanguageSwitcher({
  options,
  current,
  label = 'Мова сайту',
  inPanel = false,
}: LanguageSwitcherProps) {
  return (
    <ul aria-label={label} className="flex items-center">
      {options.map((option, index) => {
        const isCurrent = option.code === current;
        return (
          <li key={option.code} className="flex items-center">
            {index > 0 && (
              <span aria-hidden="true" className="font-ui text-body text-text-muted">
                |
              </span>
            )}
            <a
              href={option.href}
              lang={option.code === 'UA' ? 'uk' : option.code.toLowerCase()}
              aria-label={option.name}
              aria-current={isCurrent ? 'true' : undefined}
              className={`${link} ${inPanel ? 'px-4 py-3' : 'px-2'} ${
                isCurrent ? 'font-medium text-text' : `text-text-muted ${inPanel ? 'hover:bg-canvas' : 'hover:bg-surface'}`
              }`}
            >
              {option.code}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
