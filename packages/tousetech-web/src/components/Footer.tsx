import Link from 'next/link';
import { business } from '../lib/business';
import Logo from './Logo';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <div className={styles.brand}>
            <Logo />
            <span>TouseTech</span>
          </div>
          <p>Facebook and Instagram ads for local businesses.</p>
          <p>{business.location}</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/med-spas">Med Spas</Link>
          <Link href="/home-services">Home Services</Link>
          <Link href="/dental">Dental &amp; Clinics</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/sample-ads">Sample ads</Link>
          <Link href="/sample-websites">Sample websites</Link>
        </nav>
        <nav aria-label="Contact">
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <a href={business.phoneHref}>{business.phone}</a>
          <a
            href="https://instagram.com/tousetech"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://tiktok.com/@touse.tech"
            target="_blank"
            rel="noopener noreferrer"
          >
            TikTok
          </a>
        </nav>
      </div>
      <div className={styles.legal}>
        <p>© 2026 {business.legalName}. All rights reserved.</p>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/refunds">Refunds and cancellation</Link>
        </nav>
      </div>
    </footer>
  );
}
