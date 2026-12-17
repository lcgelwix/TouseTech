import Link from 'next/link';
import AdArt from '../../components/AdArt';
import AdMockup from '../../components/AdMockup';
import AdReel from '../../components/AdReel';
import AuditButton from '../../components/AuditButton';
import AuditCta from '../../components/AuditCta';
import Results from '../../components/Results';
import StepsBento from '../../components/StepsBento';
import { homeServiceAds, medSpaAds } from '../../lib/ads';
import { industries } from '../../lib/industries';
import styles from './site.module.css';

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <h1>AI-powered ads that bring local businesses customers.</h1>
            <p className={styles.lead}>
              TouseTech makes and runs Facebook and Instagram ads for med spas,
              home services and dental clinics in Wilmington, NC.
            </p>
            <AuditButton />
          </div>
        </div>
        <AdReel
          columns={[
            [medSpaAds[0], homeServiceAds[1], medSpaAds[3], medSpaAds[2]],
            [medSpaAds[4], homeServiceAds[0], medSpaAds[1]],
          ].map((ads) => ads.map((ad) => <AdMockup key={ad.id} ad={ad} />))}
        />
      </section>

      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <h2 data-reveal>Who we work with</h2>
          <div className={styles.industries}>
            {industries.map((x) => (
              <Link
                key={x.href}
                href={x.href}
                className={styles.industry}
                data-reveal
              >
                <div className={styles.industryArt}>
                  <AdArt name={x.art} />
                </div>
                <div className={styles.industryText}>
                  <h3>{x.name}</h3>
                  <p>{x.card}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 data-reveal>How it works</h2>
          <p className={styles.intro} data-reveal>
            Four steps, and the first one is free.
          </p>
          <StepsBento />
          <Link href="/how-it-works" className={styles.textLink}>
            See each step in detail
          </Link>
        </div>
      </section>

      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <h2 data-reveal>Sample ad concepts</h2>
          <p className={styles.intro}>
            These businesses are made up. We designed the ads to show what yours
            could look like.
          </p>
          <div className={styles.ads}>
            {[medSpaAds[1], medSpaAds[4], homeServiceAds[1]].map((ad) => (
              <div key={ad.id} data-reveal>
                <AdMockup ad={ad} />
              </div>
            ))}
          </div>
          <Link href="/sample-ads" className={styles.textLink}>
            See all sample ads
          </Link>
        </div>
      </section>

      <Results />

      <section id="pricing" className={`${styles.section} ${styles.blue}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <h2 data-reveal>Starting at $500/mo</h2>
          <div>
            <p className={styles.priceText}>
              That covers making your ads, running them and a report every week.
              The budget you spend on Facebook and Instagram is separate, and we
              agree on it before anything goes live. See our{' '}
              <Link href="/refunds">refund and cancellation policy</Link>.
            </p>
          </div>
        </div>
      </section>

      <AuditCta />
    </>
  );
}
