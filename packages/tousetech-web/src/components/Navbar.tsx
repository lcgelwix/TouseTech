'use client';

import { useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import styles from './Navbar.module.css';

const links = [
  { href: '/med-spas', label: 'Med Spas' },
  { href: '/home-services', label: 'Home Services' },
  { href: '/dental', label: 'Dental' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/sample-ads', label: 'Sample ads' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav
      className={styles.nav}
      aria-label="Main"
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <Link href="/" className={styles.brand} onClick={close}>
        <Logo />
        <span>TouseTech</span>
      </Link>

      <ul className={`${styles.links} ${open ? styles.open : ''}`}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} onClick={close}>
              {l.label}
            </Link>
          </li>
        ))}
        <li className={styles.menuOnly}>
          <Link href="/contact" onClick={close}>
            Contact
          </Link>
        </li>
        <li className={styles.menuOnly}>
          <Link href="/free-audit" onClick={close}>
            Free ad audit
          </Link>
        </li>
      </ul>

      <Link href="/free-audit" className={styles.ctaBtn}>
        Free ad audit
      </Link>

      <button
        className={styles.hamburger}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span className={`${styles.bar} ${open ? styles.barTop : ''}`} />
        <span className={`${styles.bar} ${open ? styles.barMid : ''}`} />
        <span className={`${styles.bar} ${open ? styles.barBot : ''}`} />
      </button>
    </nav>
  );
}
