'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Logo } from './Logo';

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса, куди веде пункт. */
  href: string;
}

export interface NavigationProps {
  /** Пункти меню в порядку показу. Імʼя (посилання на головну) компонент показує сам. */
  items: NavigationItem[];
  /** Назва меню для екранного диктора. */
  label?: string;
  /** Додатковий вміст унизу відкритого меню (лише вужче `lg`), наприклад перемикач мови. */
  menuExtra?: ReactNode;
}

/* У відкритому меню поле пункту 48 px заввишки (`py-3`), у рядку від `lg` — 40 px.
   Фон відкритого меню вже `surface`, тому hover там `canvas`. */
const link =
  'block rounded-control px-4 py-3 font-ui text-body hover:bg-canvas lg:py-2 lg:hover:bg-surface ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text';

const linkDefault = 'text-text';
/* Активний пункт: текст `accent` з підкресленням, без заливки. */
const linkActive = 'text-accent underline decoration-2 underline-offset-4';

/**
 * Навігація сайту: імʼя зліва (веде на `/`), пункти справа. Від ширини `lg`
 * пункти стоять у рядок. На вужчому екрані вони ховаються за кнопкою меню
 * (disclosure): відкрите меню лежить поверх контенту й закривається клавішею
 * Escape, натисканням пункту або зі зміною адреси. Активний пункт визначається
 * з адреси сторінки (`usePathname`).
 */
export function Navigation({
  items,
  label = 'Головне меню',
  menuExtra,
}: NavigationProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  /* Адреса змінилась (зокрема кнопкою «Назад») — меню закриваємо під час рендеру. */
  if (openPath !== pathname) {
    setOpenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <nav aria-label={label} className="flex flex-1 items-center justify-between gap-4">
      <Logo href="/" current={pathname === '/'} onClick={close} />

      <div className="relative -mr-3 lg:mr-0">
        <button
          ref={buttonRef}
          type="button"
          aria-label="Меню"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
          className="group flex cursor-pointer items-center justify-center rounded-control p-3 text-text hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text lg:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {/* Іконка перемикається за `aria-expanded` кнопки. */}
            <path className="group-aria-expanded:hidden" d="M4 7h16M4 12h16M4 17h16" />
            <path className="hidden group-aria-expanded:block" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Один список для всіх ширин; закрите меню — `display: none`. */}
        <ul
          id={listId}
          className={`${
            open ? 'flex' : 'hidden'
          } absolute right-0 top-full z-10 mt-2 w-max min-w-full flex-col gap-2 rounded-card border border-line bg-surface p-4 lg:static lg:mt-0 lg:flex lg:flex-row lg:items-center lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {items.map((item) => {
            const isActive = item.href === pathname;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={close}
                  className={`${link} ${isActive ? linkActive : linkDefault}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          {menuExtra && (
            <li
              onClick={(event) => {
                if ((event.target as Element).closest('a')) close();
              }}
              className="border-t border-line pt-2 lg:hidden"
            >
              {menuExtra}
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
