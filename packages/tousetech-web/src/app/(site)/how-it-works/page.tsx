import type { Metadata } from 'next';
import AuditCta from '../../../components/AuditCta';
import StepsBento from '../../../components/StepsBento';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'A free audit, AI-made ads you approve, a launch on Facebook and Instagram, and a report every week.',
};

const faqs = [
  {
    q: 'What does the AI actually do?',
    a: 'It helps us write and design more versions of each ad, faster. A person edits every one, and nothing runs until you approve it.',
  },
  {
    q: 'What does it cost?',
    a: 'Plans start at $500 a month. The budget you spend on Facebook and Instagram is separate, and we agree on it before launch.',
  },
  {
    q: 'Can I cancel?',
    a: 'Yes. Plans run month to month. Cancel any time and you will not be billed again. The full policy is linked at the bottom of this page.',
  },
  {
    q: 'How many customers will I get?',
    a: 'We will not promise a number, because it depends on your offer, your budget and your area. Your weekly report shows exactly what came in.',
  },
  {
    q: 'Do I need my own photos?',
    a: 'They help, especially of your team and your space. If you do not have any, we can start with designed ads like the ones in our samples.',
  },
  {
    q: 'Do you work outside Wilmington?',
    a: 'Wilmington is home and where we focus. If you are somewhere else, ask for an audit anyway and we will tell you if we are a good fit.',
  },
];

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

      <section className={styles.section}>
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

      <AuditCta />
    </>
  );
}
