import type { Metadata } from 'next';
import AdMockup from '../../../components/AdMockup';
import AuditCta from '../../../components/AuditCta';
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
            The businesses and offers here are made up. We designed these ads to
            show our style, and they are not client work or medical advice.
          </p>
        </div>
      </section>
      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          {groups.map((g) => (
            <div key={g.title} className={styles.adGroup}>
              <h2>{g.title}</h2>
              <div className={styles.ads}>
                {g.ads.map((ad) => (
                  <div key={ad.id} data-reveal>
                    <AdMockup ad={ad} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <AuditCta />
    </>
  );
}
