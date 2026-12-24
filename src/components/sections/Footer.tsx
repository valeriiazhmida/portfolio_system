import { Logo } from '@/components/Logo';
import { FooterNavigation } from '@/components/Navigation';
import { navItems } from './navItems';

/* Дві секції: лого й меню. До `md` одна під одною по лівому краю, від `md` по краях в один ряд. */
export function Footer() {
  return (
    <footer
      id="footer"
      className="relative flex flex-col items-start gap-6 pt-6 md:flex-row md:justify-between md:gap-2"
    >
      <span aria-hidden="true" data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-line" />
      {/* На телефоні рік збоку від логотипа, від `md` під ним. */}
      <div data-reveal="item" className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
        <Logo href="/" />
        <p className="font-ui text-caption text-text-muted">© 2026</p>
      </div>
      {/* `-ml-3` на телефоні вирівнює текст посилань із логотипом. */}
      <nav data-reveal="item" aria-label="Меню у футері" className="-ml-3 md:ml-0">
        <FooterNavigation items={navItems} />
      </nav>
    </footer>
  );
}
