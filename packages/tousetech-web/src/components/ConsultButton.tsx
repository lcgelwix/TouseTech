import Link from 'next/link';
import { business } from '../lib/business';
import styles from '../app/(site)/site.module.css';

/** The main call to action, with the short note about what the consult is. */
export default function ConsultButton() {
  return (
    <div className={styles.ctaGroup}>
      <a href={business.bookingUrl} className={styles.btn}>
        Book a free consult
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <path
            d="M3 10h13M11 5l5 5-5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </a>
      <p className={styles.btnNote}>
        30 minutes. We&apos;ll look at your current ads and show you what
        we&apos;d run. No commitment.{' '}
        <Link href="/free-consult#request">Prefer email?</Link>
      </p>
    </div>
  );
}
