'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

/* Вихід першого екрана. Елементи позначаються атрибутом `data-intro`, до старту їх ховає CSS
   (globals.css), тому екран не блимає. Відсутні частини пропускаються без паузи.
   Вихід програється при кожному відкритті сторінки, зокрема після повернення на неї.
   Найдовший вихід (усі п'ять частин) триває 1,5 с. */
const parts = [
  { name: 'label', duration: 0.3, next: 0.08, amount: 0 },
  { name: 'title', duration: 0.3, next: 0.2, amount: 0.2 },
  { name: 'text', duration: 0.3, next: 0.1, amount: 0.05 },
  { name: 'actions', duration: 0.3, next: 0, amount: 0.05 },
  { name: 'photo', duration: 1, next: 0, amount: 0 },
];

/* Негативні відступи лишають видимими скотч і тінь, що виходять за межі фото. */
const photoHidden = 'inset(-15% -50% 115% -50%)';
const photoShown = 'inset(-15% -50% -15% -50%)';

export function Intro({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      /* Зменшений рух: лише проявлення, без зсувів і розкриття. */
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const all = gsap.utils.toArray<HTMLElement>('[data-intro]:not([data-revealed])', root.current);
      /* Скрипт завантажився так пізно, що CSS уже показав вміст: не ховаємо його вдруге. */
      if (all.length === 0 || getComputedStyle(all[0]).opacity === '1') return;
      gsap.set(all, { animation: 'none' });

      const timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });
      let start = 0;
      for (const { name, duration, next, amount } of parts) {
        const targets = all.filter((element) => element.dataset.intro === name);
        if (targets.length === 0) continue;
        const stagger = { amount: targets.length > 1 ? amount : 0 };
        const onStart = () => targets.forEach((element) => element.setAttribute('data-revealed', ''));

        if (calm) {
          timeline.fromTo(targets, { opacity: 0 }, { opacity: 1, duration, stagger, onStart }, start);
        } else if (name === 'photo') {
          timeline.fromTo(
            targets,
            { opacity: 0, clipPath: photoHidden },
            {
              opacity: 1,
              clipPath: photoShown,
              duration,
              stagger,
              /* Старт без паузи, мʼякий фініш; на початку край ще прозорий. */
              ease: 'sine.out',
              clearProps: 'clipPath',
              onStart,
            },
            start,
          );
        } else {
          timeline.fromTo(
            targets,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration, stagger, clearProps: 'transform', onStart },
            start,
          );
        }
        start += next;
      }

      /* Ідемо зі сторінки (Next.js її не видаляє, а ховає): знімаємо позначки, щоб CSS знову
         сховав елементи й після повернення вихід програвся з початку, без блимання. */
      return () => all.forEach((element) => element.removeAttribute('data-revealed'));
    },
    { scope: root },
  );

  /* `contents`: обгортка не впливає на розкладку. */
  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
