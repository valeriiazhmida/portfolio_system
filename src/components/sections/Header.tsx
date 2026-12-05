import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Logo } from '@/components/Logo';
import { Navigation } from '@/components/Navigation';

/* Пункти ведуть на секції головної сторінки. */
const navItems = [
  { label: 'Про мене', href: '#about' },
  { label: 'Мої послуги', href: '#services' },
  { label: 'Мої проєкти', href: '#cases' },
  { label: 'Контакти', href: '#contact' },
];

const languages = [
  { code: 'UA', name: 'Українська', href: '#ua' },
  { code: 'EN', name: 'English', href: '#en' },
];

export function Header() {
  return (
    <header id="nav" className="flex items-center gap-4">
      <Logo href="#" />
      <div className="-mr-3 ml-auto flex items-center lg:mr-0 lg:gap-8">
        <Navigation
          items={navItems}
          menuExtra={
            <LanguageSwitcher options={languages} current="UA" inPanel />
          }
        />
        {/* До `lg` перемикач мови живе в меню-бургері. */}
        <div className="hidden lg:block">
          <LanguageSwitcher options={languages} current="UA" />
        </div>
      </div>
    </header>
  );
}
