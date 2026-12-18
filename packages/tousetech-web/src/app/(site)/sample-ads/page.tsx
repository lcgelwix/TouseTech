import type { Metadata } from 'next';
import AdMockup from '../../../components/AdMockup';
import ConsultCta from '../../../components/ConsultCta';
import { homeServiceAds, medSpaAds } from '../../../lib/ads';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Sample ad concepts',
  description:
    'Sample Facebook and Instagram ad concepts for med spas, HVAC and roofing companies.',
};

const groups = [
  { title: 'Med spas', ads: medSpaAds },
  { title: 'Home services', ads: homeServiceAds },
];

export default function SampleAds() {
  return (
    <>
      <section className={styles.pageHead}>
        <div className={styles.container}>
          <h1>Sample ad concepts</h1>
          <p className={styles.lead}>
            Concepts for med spas and home services, shown the way people see
            them in the feed.
          </p>
        </div>
      </section>
      <section className={`${styles.section} ${styles.mistBg}`}>
        <div className={styles.container}>
          {groups.map((g) => (
            <div key={g.title} className={styles.adGroup}>
              <h2>{g.title}</h2>
              <div
                className={styles.ads}
                tabIndex={0}
                role="region"
                aria-label={`${g.title} sample ads`}
              >
                {g.ads.map((ad) => (
                  <div key={ad.id} className={styles.adItem} data-reveal>
                    <AdMockup ad={ad} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <ConsultCta />
    </>
  );
}
