import { Logo } from '@/components/Logo';
import { FooterNavigation } from '@/components/Navigation';
import { navItems } from './navItems';

/* Дві секції: лого й меню. До `md` одна під одною по лівому краю, від `md` по краях в один ряд. */
export function Footer() {
  return (
    <footer
      id="footer"
      className="flex flex-col items-start gap-6 border-t border-line pt-6 md:flex-row md:justify-between md:gap-2"
    >
      {/* На телефоні рік збоку від логотипа, від `md` під ним. */}
      <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
        <Logo href="/" />
        <p className="font-ui text-caption text-text-muted">© 2026</p>
      </div>
      {/* `-ml-3` на телефоні вирівнює текст посилань із логотипом. */}
      <nav aria-label="Меню у футері" className="-ml-3 md:ml-0">
        <FooterNavigation items={navItems} />
      </nav>
    </footer>
  );
}
