import Link from 'next/link';
import About from '../../components/About';
import AdMockup from '../../components/AdMockup';
import ConsultButton from '../../components/ConsultButton';
import ConsultCta from '../../components/ConsultCta';
import FaqList from '../../components/FaqList';
import FeedPhone from '../../components/FeedPhone';
import Photo from '../../components/Photo';
import Results from '../../components/Results';
import StepsBento from '../../components/StepsBento';
import WhyUs from '../../components/WhyUs';
import { heroAds, homeServiceAds, medSpaAds } from '../../lib/ads';
import { homeFaqs } from '../../lib/faqs';
import { industries } from '../../lib/industries';
import styles from './site.module.css';

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroInner}`}>
          <div>
            <h1>AI-powered ads that bring local businesses customers.</h1>
            <p className={styles.lead}>
              TouseTech makes and runs Facebook and Instagram ads for med spas
              and home services.
            </p>
            <ConsultButton />
          </div>
          <FeedPhone ads={heroAds} />
        </div>
      </section>

      <section className={`${styles.section} ${styles.light}`}>
        <div className={styles.container}>
          <h2 data-reveal>Who we work with</h2>
          <div className={styles.industries}>
            {industries.map((x, i) => (
              <Link
                key={x.href}
                href={x.href}
                className={styles.industry}
                data-reveal
              >
                <Photo
                  name={x.cardPhoto}
                  sizes="(max-width: 800px) 92vw, 640px"
                  priority={i === 0}
                />
                <div className={styles.industryText}>
                  <h3>{x.name}</h3>
                  <p>{x.card}</p>
                  <span className={styles.arrow} aria-hidden="true">
                    →
                  </span>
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

      <section className={`${styles.section} ${styles.mistBg}`}>
        <div className={styles.container}>
          <h2 data-reveal>Sample ad concepts</h2>
          <p className={styles.intro} data-reveal>
            What your ads could look like in the feed.
          </p>
          <div
            className={styles.ads}
            tabIndex={0}
            role="region"
            aria-label="Sample ads"
          >
            {[...medSpaAds.slice(0, 3), ...homeServiceAds.slice(0, 3)].map(
              (ad) => (
                <div key={ad.id} className={styles.adItem} data-reveal>
                  <AdMockup ad={ad} />
                </div>
              ),
            )}
          </div>
          <Link href="/sample-ads" className={styles.textLink}>
            See all sample ads
          </Link>
        </div>
      </section>

      <WhyUs />

      <Results />

      <section id="pricing" className={`${styles.section} ${styles.accentBg}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <h2 data-reveal>Starting at $500/mo</h2>
          <p className={styles.priceText}>
            That covers making your ads, running them and a report every week.
            The budget you spend on Facebook and Instagram is separate, and we
            agree on it before anything goes live. Month to month, see our{' '}
            <Link href="/refunds">refund and cancellation policy</Link>.
          </p>
        </div>
      </section>

      <About />

      <section id="faq" className={`${styles.section} ${styles.light}`}>
        <div className={`${styles.container} ${styles.split}`}>
          <h2 data-reveal>Common questions</h2>
          <div>
            <FaqList items={homeFaqs} />
            <Link href="/how-it-works#faq" className={styles.textLink}>
              See all questions
            </Link>
          </div>
        </div>
      </section>

      <ConsultCta />
    </>
  );
}
