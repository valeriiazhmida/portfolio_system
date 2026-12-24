'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

/* Поява при скролі. Елементи позначаються `data-reveal`, рух за скролом — `data-parallax`.
   Кожен зʼявляється один раз: позначка `data-revealed` лишається на елементі, тож після
   повернення на сторінку він уже видимий. До старту елементи ховає CSS (globals.css). */
type Kind = 'title' | 'line' | 'wipe' | 'item' | 'card' | 'photo';

const reveals: Record<
  Kind,
  { from: gsap.TweenVars; to: gsap.TweenVars; each: number; spread: number; delay: number }
> = {
  title: { from: { y: 32 }, to: { y: 0, duration: 0.55 }, each: 0.06, spread: 0.25, delay: 0 },
  line: { from: { scaleX: 0, transformOrigin: '0 50%' }, to: { scaleX: 1, duration: 0.8 }, each: 0.15, spread: 0.45, delay: 0 },
  wipe: {
    from: { clipPath: 'inset(0% 100% 0% 0%)' },
    to: { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8 },
    each: 0.15, spread: 0.3, delay: 0.15,
  },
  item: { from: { y: 48 }, to: { y: 0, duration: 0.65 }, each: 0.15, spread: 0.6, delay: 0.15 },
  /* Картки кейсів: довша пауза між ними, щоб черга була помітна. */
  card: { from: { y: 48 }, to: { y: 0, duration: 0.65 }, each: 0.3, spread: 0.9, delay: 0.2 },
  photo: {
    from: { clipPath: 'inset(0% 0% 100% 0%)' },
    to: { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8 },
    each: 0.15, spread: 0.3, delay: 0.1,
  },
};

/* Рух за скролом всього блока. Обкладинки кейсів не рухаємо: для цього їх довелося б обрізати. */
const parallax: Record<string, [gsap.TweenVars, gsap.TweenVars]> = {
  lift: [{ y: 0 }, { y: -48 }],
  float: [{ y: 24 }, { y: -24 }],
};

export function ScrollReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      if (!contextSafe) return;
      /* Зменшений рух: та сама черга проявлення, але без зсувів, розкриття й руху за скролом. */
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      for (const [kind, { from, to, each, spread, delay }] of Object.entries(reveals)) {
        const targets = gsap.utils
          .toArray<HTMLElement>(`[data-reveal="${kind}"]:not([data-revealed])`, root.current)
          .filter((element) => {
            /* Скрипт завантажився так пізно, що CSS уже показав вміст: не ховаємо вдруге. */
            const shown = getComputedStyle(element).opacity === '1';
            if (shown) element.dataset.revealed = '';
            return !shown;
          });
        if (targets.length === 0) continue;

        gsap.set(targets, { ...(calm ? {} : from), opacity: 0, animation: 'none' });
        ScrollTrigger.batch(targets, {
          /* Коли верх елемента дійшов до 90% висоти вікна. Не пізніше кінця прокрутки (мінус 1px):
             інакше елементи внизу або на сторінці без прокрутки так і лишилися б прихованими. */
          start: (self: ScrollTrigger) =>
            Math.min(
              self.trigger!.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.9,
              ScrollTrigger.maxScroll(window) - 1,
            ),
          end: 'max',
          once: true,
          onEnter: contextSafe((batch: Element[]) => {
            gsap.to(batch, {
              ...(calm ? { duration: to.duration } : to),
              opacity: 1,
              delay,
              ease: 'power2.out',
              stagger: { amount: Math.min(each * (batch.length - 1), spread) },
              onStart: () => batch.forEach((element) => element.setAttribute('data-revealed', '')),
              onComplete: () => {
                gsap.set(batch, { clearProps: 'transform,clipPath' });
              },
            });
          }) as (batch: Element[]) => void,
        });
      }

      for (const element of calm ? [] : gsap.utils.toArray<HTMLElement>('[data-parallax]', root.current)) {
        const [from, to] = parallax[element.dataset.parallax ?? ''] ?? parallax.float;
        gsap.fromTo(element, from, {
          ...to,
          ease: 'none',
          scrollTrigger: {
            trigger: element.parentElement,
            start: 'clamp(top bottom)',
            end: 'clamp(bottom top)',
            scrub: true,
          },
        });
      }

      /* Висота сторінки змінилася (перехід між сторінками): перераховуємо всі позиції, зокрема футера. */
      const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(frame);
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
