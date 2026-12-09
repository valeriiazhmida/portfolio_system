import { Logo } from '@/components/Logo';
import { TextLink } from '@/components/TextLink';
import { navItems } from './navItems';

/* Адрес Telegram, LinkedIn і Behance ще немає. */
const contacts = [
  { label: 'Email', href: 'mailto:valeriiazhmida@gmail.com' },
  { label: 'Telegram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
];

/* Заголовок і посилання стовпчиком, вирівняні по лівому краю. */
function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="px-3 font-ui text-body font-medium text-text-muted">
        {title}
      </h2>
      <ul className="flex flex-col items-start gap-2">
        {links.map(({ label, href }) => (
          <li key={label}>
            <TextLink href={href}>{label}</TextLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Три секції: лого, меню, контакти. До `md` одна під одною по лівому краю, від `md` у три колонки. */
export function Footer() {
  return (
    <footer
      id="footer"
      className="flex flex-col items-start gap-6 border-t border-line pt-6 md:grid md:grid-cols-3"
    >
      {/* На телефоні рік збоку від логотипа, від `md` під ним. */}
      <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
        <Logo href="/" />
        <p className="font-ui text-caption text-text-muted">© 2026</p>
      </div>
      {/* `-ml-3` на телефоні вирівнює текст посилань із логотипом. */}
      <nav aria-label="Меню у футері" className="-ml-3 md:ml-0 md:justify-self-center">
        <LinkColumn title="Розділи" links={navItems} />
      </nav>
      <div className="-ml-3 md:ml-0 md:justify-self-center">
        <LinkColumn title="Контакти" links={contacts} />
      </div>
    </footer>
  );
}
