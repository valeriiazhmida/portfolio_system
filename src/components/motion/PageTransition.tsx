import { ViewTransition, type ReactNode } from 'react';

/* Плавний перехід між сторінками (crossfade): стара тане, нова проявляється. Огортає вміст
   кожної сторінки (не в layout: він не перемонтовується, і перехід там не спрацьовує).
   `default="none"` — інші оновлення на сторінці (наприклад, відповідь форми) не блимають.
   Тривалість і вимкнення руху — у globals.css. `div` повторює розкладку `main`. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className="flex flex-col gap-section">{children}</div>
    </ViewTransition>
  );
}
