import Image from 'next/image';
import heroPhoto from '@/assets/hero-photo.png';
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

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-page flex-1 flex-col px-4 pt-8 md:px-8">
      <header className="flex items-center gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        <div className="md:justify-self-start">
          <Logo href="#" />
        </div>
        <div className="order-3 -mr-3 md:order-none md:mr-0">
          <Navigation items={navItems} />
        </div>
        <div className="ml-auto md:ml-0 md:justify-self-end">
          <LanguageSwitcher options={languages} current="UA" />
        </div>
      </header>

      <section className="grid flex-1 grid-cols-1 items-end gap-8 pt-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-stretch">
        <div className="relative z-10 flex min-w-0 flex-col gap-8 pb-8 md:justify-start md:pt-8">
          <div className="flex flex-col gap-4">
            <h1 className="font-heading text-h1 text-text">
              <span className="md:block md:whitespace-nowrap">
                Створюю вебпродукти,{' '}
              </span>
              <span className="md:block md:whitespace-nowrap">
                якими можна працювати{' '}
              </span>
              <span className="font-bold italic text-accent md:block md:whitespace-nowrap">
                без інструкцій
              </span>
            </h1>
            <p className="font-ui text-subtitle text-text-muted">
              UX/UI дизайнер для малого та середнього бізнесу
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button href="#contact">Написати</Button>
            <Button href="#cases" variant="secondary">
              Переглянути проєкти
            </Button>
          </div>
        </div>

        <Image
          src={heroPhoto}
          alt="Валерія Жміда"
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-portrait w-full object-contain object-bottom"
        />
      </section>
    </main>
  );
}
