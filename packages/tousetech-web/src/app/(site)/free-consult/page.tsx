import type { Metadata } from 'next';
import ConsultForm from '../../../components/ConsultForm';
import { business } from '../../../lib/business';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Free consult',
  description:
    "Book a free 30-minute consult. We'll look at your current ads and show you what we'd run. No commitment.",
};

export default function FreeConsult() {
  return (
    <>
      <section className={styles.pageHead}>
        <div className={styles.container}>
          <h1>Book a free consult</h1>
          <p className={styles.lead}>
            30 minutes. We&apos;ll look at your current ads and show you what
            we&apos;d run. No commitment.
          </p>
          <div className={styles.ctaGroup}>
            <a href={business.bookingUrl} className={styles.btn}>
              Pick a time
              <svg
                viewBox="0 0 20 20"
                width="18"
                height="18"
                aria-hidden="true"
              >
                <path
                  d="M3 10h13M11 5l5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </a>
            <p className={styles.btnNote}>
              Opens our calendar. Pick any open time that works for you.
            </p>
          </div>
        </div>
      </section>

      <section id="request" className={`${styles.section} ${styles.mistBg}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <div>
            <h2>Prefer email?</h2>
            <p className={styles.intro}>
              Tell us a little about your business and we&apos;ll email you
              within 24 hours to set up a time.
            </p>
          </div>
          <ConsultForm />
        </div>
      </section>
    </>
  );
}
