import Image from 'next/image';
import heroPhoto from '@/assets/hero-photo-framed.jpg';
import { Button } from '@/components/Button';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Logo } from '@/components/Logo';
import { Navigation } from '@/components/Navigation';

/* Сторінок кейсів, «Про мене» і «Контакти» ще немає: пункти ведуть на якорі секцій. */
const navItems = [
  { label: 'Мої проєкти', href: '#cases' },
  { label: 'Про мене', href: '#about' },
  { label: 'Контакти', href: '#contact' },
];

const languages = [
  { code: 'UA', name: 'Українська', href: '#ua' },
  { code: 'EN', name: 'English', href: '#en' },
];

/* Скотч на кутах фото: сіра стрічка навскіс, центр на куті. */
const tape = 'absolute h-6 w-24 -rotate-45 bg-line/80';

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-page flex-1 flex-col px-4 pt-8 md:px-8">
      <header className="flex items-center gap-4">
        <Logo href="#" />
        <div className="ml-auto flex flex-row-reverse items-center gap-2 md:flex-row md:gap-8">
          <div className="-mr-3 md:mr-0">
            <Navigation items={navItems} />
          </div>
          <LanguageSwitcher options={languages} current="UA" />
        </div>
      </header>

      <section className="flex flex-1 flex-col gap-8 py-8 md:grid md:grid-cols-12 md:items-center">
        <div className="relative mx-auto w-2/3 -rotate-3 md:col-span-4 md:mx-0 md:ml-8 md:w-full">
          <Image
            src={heroPhoto}
            alt="Валерія Жміда"
            priority
            sizes="(min-width: 768px) 33vw, 67vw"
            className="aspect-portrait w-full object-cover shadow-photo"
          />
          <span aria-hidden="true" className={`${tape} -left-12 -top-3`} />
          <span aria-hidden="true" className={`${tape} -bottom-3 -right-12`} />
        </div>

        <div className="mt-auto flex min-w-0 flex-col gap-8 md:col-span-8 md:col-start-5 md:mt-0 md:mr-2 md:justify-self-end">
          <div className="flex flex-col gap-4">
            <h1 className="font-heading text-display text-text">
              <span className="md:block md:whitespace-nowrap">
                Створюю вебпродукти,{' '}
              </span>
              <span className="md:block md:whitespace-nowrap">
                з якими можна працювати{' '}
              </span>
              <span className="font-bold italic text-accent md:block md:whitespace-nowrap">
                без інструкцій
              </span>
            </h1>
            <p className="font-ui text-lead text-text-muted">
              UX/UI дизайнер для малого та середнього бізнесу
            </p>
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:gap-4">
            <Button href="#contact" className="w-full md:w-auto">
              Написати
            </Button>
            <Button
              href="#cases"
              variant="secondary"
              className="w-full md:w-auto"
            >
              Переглянути проєкти
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
