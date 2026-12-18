import Link from 'next/link';
import type { Industry } from '../lib/industries';
import AdMockup from './AdMockup';
import ConsultButton from './ConsultButton';
import ConsultCta from './ConsultCta';
import Photo from './Photo';
import styles from '../app/(site)/site.module.css';

export default function IndustryPage({ industry }: { industry: Industry }) {
  return (
    <>
      <section className={`${styles.pageHead} ${styles.photoHead}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <div>
            <h1>{industry.headline}</h1>
            <p className={styles.lead}>{industry.lead}</p>
            <ConsultButton />
          </div>
          <div className={styles.headPhoto}>
            <Photo
              name={industry.heroPhoto}
              sizes="(max-width: 800px) 92vw, 600px"
              priority
            />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.light}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <div className={styles.storyPhoto} data-reveal>
            <Photo
              name={industry.storyPhoto}
              sizes="(max-width: 800px) 92vw, 560px"
            />
          </div>
          <div>
            <h2 data-reveal>{industry.problemTitle}</h2>
            <p className={styles.problem}>{industry.problem}</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.mistBg}`}>
        <div className={styles.container}>
          <h2 data-reveal>What we would advertise</h2>
          <ul className={styles.offers}>
            {industry.offers.map((o) => (
              <li key={o.title} className={styles.card}>
                <div className={styles.offerPhoto}>
                  <Photo
                    name={o.photo}
                    sizes="(max-width: 620px) 92vw, 320px"
                  />
                </div>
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
          <h2 data-reveal>Sample ad concepts</h2>
          <div
            className={styles.ads}
            tabIndex={0}
            role="region"
            aria-label="Sample ads"
          >
            {industry.ads.map((ad) => (
              <div key={ad.id} className={styles.adItem}>
                <AdMockup ad={ad} />
              </div>
            ))}
          </div>
          <Link href="/how-it-works" className={styles.textLink}>
            See how it works
          </Link>
        </div>
      </section>

      <ConsultCta />
    </>
  );
}
