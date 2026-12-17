import type { Metadata } from 'next';
import AuditForm from '../../../components/AuditForm';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Free ad audit',
  description:
    'Tell us about your business and we will tell you what we would advertise first. Free, with no commitment.',
};

export default function FreeAudit() {
  return (
    <section className={styles.pageHead}>
      <div className={`${styles.container} ${styles.split}`}>
        <div>
          <h1>Book a free ad audit</h1>
          <p className={styles.lead}>
            Tell us where to find you and what you want more of. We&apos;ll look
            at how you show up online and tell you what we would advertise
            first.
          </p>
          <p className={styles.lead}>
            We reply within 24 hours. There&apos;s no commitment.
          </p>
        </div>
        <AuditForm />
      </div>
    </section>
  );
}
