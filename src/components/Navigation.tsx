'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Button } from './Button';

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса, куди веде пункт. */
  href: string;
}

export interface NavigationProps {
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /** `href` активного пункту (поточної сторінки). Він отримує `aria-current="page"`. */
  active?: string;
  /** Назва меню для екранного диктора. */
  label?: string;
}

const link =
  'block rounded-control px-4 py-2 font-ui text-nav ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text';

const linkDefault = 'text-text hover:bg-surface';
/* У відкритому меню фон уже `surface`, тому hover робимо `canvas`. */
const linkDefaultInPanel = 'text-text hover:bg-canvas';
/* Активний пункт: текст `accent` з підкресленням, без заливки. */
const activeMark = 'text-accent underline decoration-2 underline-offset-4';
const linkActive = `${activeMark} hover:bg-surface`;
const linkActiveInPanel = `${activeMark} hover:bg-canvas`;

/**
 * Навігація сайту. Від ширини `md` пункти стоять у рядок. На вужчому екрані
 * меню згортається в кнопку «Меню»: відкрите, воно лежить поверх контенту
 * (не зсуває сторінку) і закривається клавішею Escape.
 */
export function Navigation({
  items,
  active,
  label = 'Головне меню',
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      wrapperRef.current?.querySelector('button')?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const renderItems = (onNavigate?: () => void) => {
    const idle = onNavigate ? linkDefaultInPanel : linkDefault;
    const current = onNavigate ? linkActiveInPanel : linkActive;
    return items.map((item) => {
      const isActive = item.href === active;
      return (
        <li key={item.href}>
          <a
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            onClick={onNavigate}
            className={`${link} ${isActive ? current : idle}`}
          >
            {item.label}
          </a>
        </li>
      );
    });
  };

  return (
    <nav aria-label={label} className="relative">
      <ul className="hidden items-center gap-2 md:flex">{renderItems()}</ul>

      <div ref={wrapperRef} className="md:hidden">
        <Button
          variant="secondary"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          Меню
        </Button>
        {open && (
          <ul
            id={panelId}
            className="absolute left-0 top-full z-10 mt-2 flex w-full flex-col gap-2 rounded-card border border-line bg-surface p-4"
          >
            {renderItems(() => setOpen(false))}
          </ul>
        )}
      </div>
    </nav>
  );
}
