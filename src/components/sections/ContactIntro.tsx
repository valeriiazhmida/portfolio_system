import type { ReactNode } from 'react';

/* Заголовок на всю ширину. Під ним до `lg` текст над каналами, від `lg` текст ліворуч
   (з лінією, як вступ на `/about`), канали праворуч. Канали приходять дітьми. */
export function ContactIntro({ children }: { children: ReactNode }) {
  return (
    <section id="contact-intro" className="flex flex-col gap-4 font-ui text-text">
      <h1 className="font-heading text-heading-sm md:text-heading-md lg:text-heading">Контакти</h1>
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-5 lg:items-start lg:gap-8">
        <div className="border-l-4 border-accent pl-4 lg:col-span-2">
          <p className="text-lead font-normal lg:text-subheading lg:font-normal">
            Шукаєте UX/UI дизайнера та хочете обговорити співпрацю? Відповідаю протягом одного робочого дня
          </p>
        </div>
        <div className="lg:col-span-3">{children}</div>
      </div>
    </section>
  );
}
