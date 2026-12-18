import type { Metadata } from 'next';
import ConsultCta from '../../../components/ConsultCta';
import { faqs } from '../../../lib/faqs';
import StepsBento from '../../../components/StepsBento';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'A free consult, AI-made ads you approve, a launch on Facebook and Instagram, and a report every week.',
};

export default function HowItWorks() {
  return (
    <>
      <section className={styles.pageHead}>
        <div className={styles.container}>
          <h1>How it works</h1>
          <p className={styles.lead}>
            You run the business. We handle the ads, and you always know what is
            running and why.
          </p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tight}`}>
        <div className={styles.container}>
          <StepsBento detail heading="h2" />
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <div className={`${styles.container} ${styles.split}`}>
          <h2 data-reveal>Common questions</h2>
          <div className={styles.faqs}>
            {faqs.map((f) => (
              <details key={f.q} name="faq">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ConsultCta />
    </>
  );
}
