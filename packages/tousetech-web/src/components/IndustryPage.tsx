import Link from 'next/link';
import type { Industry } from '../lib/industries';
import AdMockup from './AdMockup';
import AuditCta from './AuditCta';
import styles from '../app/(site)/site.module.css';

export default function IndustryPage({ industry }: { industry: Industry }) {
  return (
    <>
      <section className={styles.pageHead}>
        <div className={styles.container}>
          <h1>{industry.headline}</h1>
          <p className={styles.lead}>{industry.lead}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.light}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <h2 data-reveal>{industry.problemTitle}</h2>
          <p className={styles.problem}>{industry.problem}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 data-reveal>{industry.offersTitle}</h2>
          <ul className={styles.offers}>
            {industry.offers.map((o) => (
              <li key={o.title} data-reveal>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
              </li>
            ))}
          </ul>
          {industry.claimsNote && (
            <p className={styles.fine}>{industry.claimsNote}</p>
          )}
        </div>
      </section>

      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <h2 data-reveal>{industry.adsTitle}</h2>
          <p className={styles.intro}>{industry.adsNote}</p>
          <div className={styles.ads}>
            {industry.ads.map((ad) => (
              <div key={ad.id} data-reveal>
                <AdMockup ad={ad} />
              </div>
            ))}
          </div>
          <Link href="/how-it-works" className={styles.textLink}>
            See how it works
          </Link>
        </div>
      </section>

      <AuditCta />
    </>
  );
}
