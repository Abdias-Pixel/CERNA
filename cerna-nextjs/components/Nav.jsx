'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/a-propos', label: 'À propos' },
  { href: '/recherche', label: 'Recherche' },
  { href: '/publications', label: 'Publications' },
  { href: '/adhesion', label: 'Adhésion' },
  { href: '/partenaires', label: 'Partenaires' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header>
      <div className="wrap">
        <nav>
          <Link href="/" className="logo-mark">
            <span className="dot" />CERNA
          </Link>

          <div className="navlinks">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? 'active' : ''}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav-right">
            <div className="lang-toggle">
              <span className="active">FR</span>/<span>EN</span>
            </div>
            <Link href="/adhesion" className="btn">
              Devenir membre
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
