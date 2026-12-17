import Link from 'next/link';
import styles from '../app/(site)/site.module.css';

export default function AuditButton() {
  return (
    <Link href="/free-audit" className={styles.btn}>
      Book a free ad audit
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path
          d="M3 10h13M11 5l5 5-5 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </Link>
  );
}
