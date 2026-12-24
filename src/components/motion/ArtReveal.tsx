'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

/* Власна поява ілюстрацій при скролі. Частини малюнка позначені в SVG атрибутом `data-art`.
   Як і решта `data-reveal`, програється один раз. */
type Art = 'line' | 'envelope';

type Part = (name: string) => Element[];

/* Та сама затримка, що в `wipe` у ScrollReveal: лінія й текст поруч стартують разом. */
const textDelay = 0.15;

const stories: Record<Art, (timeline: gsap.core.Timeline, part: Part) => void> = {
  /* Лінія малюється зліва: клубок, пряма, і лише коли дійшла — зʼявляється точка. */
  line: (timeline, part) => {
    timeline
      .fromTo(part('line'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.8, ease: 'power1.inOut' }, textDelay)
      .fromTo(
        part('dot'),
        { scale: 0, transformOrigin: '50% 50%' },
        { scale: 1, duration: 0.4, ease: 'back.out(3)' },
      )
      .fromTo(
        part('ring'),
        { scale: 0.4, opacity: 0, transformOrigin: '50% 50%' },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)' },
        '-=0.2',
      );
  },
  /* Конверт вискакує, з нього виїжджає лист, по пунктиру вилітає літачок. */
  envelope: (timeline, part) => {
    timeline
      .fromTo(
        part('halo'),
        { scale: 0, transformOrigin: '50% 50%' },
        { scale: 1, duration: 0.5, ease: 'back.out(1.6)' },
      )
      .fromTo(
        part('envelope'),
        { y: 50, scale: 0.6, rotation: -12, opacity: 0, transformOrigin: '50% 100%' },
        { y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.8)' },
        0.1,
      )
      .fromTo(
        part('letter'),
        { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.4)' },
        0.55,
      )
      .fromTo(
        part('trail'),
        { clipPath: 'inset(-20% 100% -20% -20%)' },
        { clipPath: 'inset(-20% -20% -20% -20%)', duration: 0.6, ease: 'power1.in' },
        0.95,
      )
      .fromTo(
        part('plane'),
        { x: -70, y: 50, scale: 0.2, rotation: -35, opacity: 0, transformOrigin: '50% 50%' },
        { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        1.3,
      )
      .fromTo(
        part('spark'),
        { scale: 0, rotation: -90, transformOrigin: '50% 50%' },
        { scale: 1, rotation: 0, duration: 0.4, stagger: 0.1, ease: 'back.out(3)' },
        1.5,
      );
  },
};

export function ArtReveal({ art, children }: { art: Art; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      if (!element || element.dataset.revealed !== undefined) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      /* Скрипт завантажився так пізно, що CSS уже показав малюнок: не ховаємо вдруге. */
      if (getComputedStyle(element).opacity === '1') return;

      const timeline = gsap.timeline({
        paused: true,
        onStart: () => element.setAttribute('data-revealed', ''),
      });
      stories[art](timeline, (name) => gsap.utils.toArray<Element>(`[data-art="${name}"]`, element));
      /* Частини вже в початковому стані, тож саму обгортку можна показати. */
      gsap.set(element, { opacity: 1, animation: 'none' });

      /* Лінія стежить за текстом своєї секції (і за тим самим порогом, що він), а не за собою. */
      const text = art === 'line' ? element.closest('section')?.querySelector('[data-reveal="wipe"]') : null;
      const trigger = text ?? element;

      ScrollTrigger.create({
        trigger,
        start: () =>
          Math.min(
            trigger.getBoundingClientRect().top + window.scrollY - window.innerHeight * (text ? 0.9 : 0.85),
            ScrollTrigger.maxScroll(window) - 1,
          ),
        end: 'max',
        once: true,
        onEnter: () => timeline.play(),
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-reveal="art">
      {children}
    </div>
  );
}
