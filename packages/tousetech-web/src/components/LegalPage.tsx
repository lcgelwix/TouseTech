import type { ReactNode } from 'react';
import { legalUpdated } from '../lib/business';
import styles from '../app/(site)/site.module.css';

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className={`${styles.pageHead} ${styles.light}`}>
      <div className={styles.legal}>
        <h1>{title}</h1>
        <p>Last updated {legalUpdated}</p>
        {children}
      </div>
    </article>
  );
}
