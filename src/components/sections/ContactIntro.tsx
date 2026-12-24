import type { ReactNode } from 'react';
import { IntroWords } from '@/components/motion/IntroWords';

/* Заголовок, під ним текст з лінією (як вступ на `/about`), під текстом канали. Канали приходять дітьми. */
export function ContactIntro({ children }: { children: ReactNode }) {
  return (
    <section id="contact-intro" className="flex flex-col gap-4 pt-4 font-ui text-text lg:pt-8">
      <h1 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">
        <IntroWords text="Контакти" />
      </h1>
      <div className="flex flex-col gap-6 lg:gap-8">
        <div data-intro="text" className="border-l-4 border-accent pl-4 lg:w-2/3">
          <p className="text-lead font-normal lg:text-subheading lg:font-normal">
            Шукаєте UX/UI дизайнера та хочете обговорити співпрацю? Відповідаю протягом одного робочого дня
          </p>
        </div>
        <div data-intro="actions">{children}</div>
      </div>
    </section>
  );
}
