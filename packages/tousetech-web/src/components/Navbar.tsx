'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { business } from '../lib/business';
import { navLinks } from '../lib/nav';
import styles from './Navbar.module.css';

export default function Navbar() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // The menu is for small screens only; close it if the window grows.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 941px)');
    const onChange = () => wide.matches && close();
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/" className={styles.brand}>
          <Logo />
          <span>TouseTech</span>
        </Link>
        <ul className={styles.links}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <a href={business.bookingUrl} className={styles.ctaBtn}>
          Free consult
        </a>
        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => menu.current?.showModal()}
          aria-label="Open menu"
          aria-haspopup="dialog"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <dialog
        ref={menu}
        className={styles.menu}
        aria-label="Menu"
        data-lenis-prevent
      >
        <div className={styles.menuTop}>
          <Link href="/" className={styles.brand} onClick={close}>
            <Logo />
            <span>TouseTech</span>
          </Link>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={close}
            aria-label="Close menu"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <ul className={styles.menuLinks}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href={business.bookingUrl} className={styles.menuCta}>
          Book a free consult
        </a>
      </dialog>
    </>
  );
}
