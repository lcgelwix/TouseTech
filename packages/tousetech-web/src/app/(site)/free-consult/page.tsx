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
          <iframe
            className={styles.calendly}
            src={`${business.bookingUrl}?hide_gdpr_banner=1&embed_type=Inline&embed_domain=tousetech.com`}
            title="Pick a time for your free consult"
          />
          <p className={styles.btnNote}>
            Calendar not loading?{' '}
            <a href={business.bookingUrl}>Open it in a new page</a> or{' '}
            <a href="#request">send us a request</a>.
          </p>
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
