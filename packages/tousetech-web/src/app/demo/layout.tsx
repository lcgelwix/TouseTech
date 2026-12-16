import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './demo.module.css';

// The businesses shown here are fictional, so keep them out of search results.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className={styles.bar} data-demo-bar>
        <Link href="/#work" className={styles.back}>
          ← <span>Back to </span>TouseTech
        </Link>
        <p className={styles.note}>
          Sample site for a made-up business. Click around, nothing is sent.
        </p>
        <Link href="/contact" className={styles.cta}>
          Get a site like this
        </Link>
      </div>
      {children}
    </>
  );
}
