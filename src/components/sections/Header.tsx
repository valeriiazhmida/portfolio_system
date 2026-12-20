import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { Navigation } from '@/components/Navigation';
import { headerNavItems } from './navItems';

const languages = [
  { code: 'UA', name: 'Українська', href: '#ua' },
  { code: 'EN', name: 'English', href: '#en' },
];

export function Header() {
  return (
    /* Лінія під шапкою на всіх ширинах, така сама, як перед футером. */
    <header
      id="nav"
      className="flex items-center gap-4 border-b border-line pb-2"
    >
      <Navigation
        items={headerNavItems}
        menuExtra={<LanguageSwitcher options={languages} current="UA" inPanel />}
      />
      {/* До `lg` перемикач мови живе в меню. */}
      <div className="hidden lg:block">
        <LanguageSwitcher options={languages} current="UA" />
      </div>
    </header>
  );
}
