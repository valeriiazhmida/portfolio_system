'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

/* Власна поява ілюстрацій при скролі. Частини малюнка позначені в SVG атрибутом `data-art`.
   Як і решта `data-reveal`, програється один раз. */
type Art = 'about' | 'envelope';

type Part = (name: string) => Element[];

const stories: Record<Art, (timeline: gsap.core.Timeline, part: Part) => void> = {
  /* «Про мене» на головній: текст, за ним лінія зліва направо, крапка й кнопка. Разом ~1,7 с. */
  about: (timeline, part) => {
    /* До `lg` лінії немає: кнопка йде одразу за текстом. */
    const drawn = part('line')[0]?.getClientRects().length;
    timeline.fromTo(
      part('text'),
      { clipPath: 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power2.out' },
    );
    if (drawn) {
      timeline
        .fromTo(part('line'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.9, ease: 'power1.inOut' }, 0.4)
        .fromTo(
          part('dot'),
          { scale: 0, transformOrigin: '50% 50%' },
          { scale: 1, duration: 0.4, ease: 'back.out(2)' },
          1.1,
        )
        .fromTo(
          part('ring'),
          { scale: 0.4, opacity: 0, transformOrigin: '50% 50%' },
          { scale: 1, opacity: 1, duration: 0.5, ease: 'sine.out' },
          1.15,
        );
    }
    timeline.fromTo(
      part('button'),
      { x: -12, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.7, ease: 'sine.out' },
      /* Кнопка починає проявлятися ще до кінця лінії, щоб між ними не було паузи. */
      drawn ? 1 : 0.4,
    );
  },
  /* Конверт вискакує, з нього виїжджає лист, по пунктиру вилітає літачок. */
  envelope: (timeline, part) => {
    /* Усі кроки нижче вдвічі швидші: разом близько 1,1 с. */
    timeline
      .timeScale(2)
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

export function ArtReveal({
  art,
  className,
  children,
}: {
  art: Art;
  className?: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      if (!element || element.dataset.revealed !== undefined) return;
      /* Зменшений рух: малюнок і все поруч просто проявляється цілим, без малювання й руху. */
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      /* Скрипт завантажився так пізно, що CSS уже показав малюнок: не ховаємо вдруге. */
      if (getComputedStyle(element).opacity === '1') return;

      const timeline = gsap.timeline({
        paused: true,
        onStart: () => element.setAttribute('data-revealed', ''),
      });
      if (calm) {
        gsap.set(element, { opacity: 0, animation: 'none' });
        timeline.to(element, { opacity: 1, duration: 0.6, ease: 'power2.out' });
      } else {
        stories[art](timeline, (name) => gsap.utils.toArray<Element>(`[data-art="${name}"]`, element));
        /* Частини вже в початковому стані, тож саму обгортку можна показати. */
        gsap.set(element, { opacity: 1, animation: 'none' });
      }

      ScrollTrigger.create({
        trigger: element,
        start: () =>
          Math.min(
            element.getBoundingClientRect().top + window.scrollY - window.innerHeight * (art === 'envelope' ? 0.95 : 0.85),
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
    <div ref={root} data-reveal="art" className={className}>
      {children}
    </div>
  );
}
