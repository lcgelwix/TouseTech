import type { Metadata } from 'next';
import ConsultForm from '../../../components/ConsultForm';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Free consult',
  description:
    "Book a free 15-minute consult. We'll look at your current ads and show you what we'd run. No commitment.",
};

export default function FreeConsult() {
  return (
    <section className={styles.pageHead}>
      <div className={`${styles.container} ${styles.split}`}>
        <div>
          <h1>Book a free consult</h1>
          <p className={styles.lead}>
            15 minutes. We&apos;ll look at your current ads and show you what
            we&apos;d run. No commitment.
          </p>
          <p className={styles.lead}>
            Tell us a little about your business and we&apos;ll email you within
            24 hours to set up a time.
          </p>
        </div>
        <ConsultForm />
      </div>
    </section>
  );
}
