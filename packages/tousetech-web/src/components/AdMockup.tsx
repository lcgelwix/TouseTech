import Image from 'next/image';
import { Marcellus } from 'next/font/google';
import type { Ad } from '../lib/ads';
import AdArt from './AdArt';
import styles from './AdMockup.module.css';

const marcellus = Marcellus({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-spa',
});

// A picture of an ad, so its call to action is text rather than a real button.
export default function AdMockup({ ad }: { ad: Ad }) {
  return (
    <figure
      className={`${styles.ad} ${marcellus.variable}`}
      aria-label={`Sample ad for ${ad.brand}`}
    >
      <div className={styles.top}>
        <span
          className={styles.avatar}
          style={{ background: ad.brandColor }}
          aria-hidden="true"
        >
          {ad.initials}
        </span>
        <p>
          <b>{ad.brand}</b>
          <span className={styles.sub}>
            Sponsored <span className={styles.tag}>Sample concept</span>
          </span>
        </p>
      </div>
      <div className={styles.visual} style={{ color: ad.ink }}>
        {ad.image ? (
          <Image
            src={ad.image.src}
            alt={ad.image.alt}
            fill
            sizes="(max-width: 640px) 92vw, 380px"
          />
        ) : (
          <AdArt name={ad.art} />
        )}
        <p
          className={`${styles.headline} ${styles[ad.font]} ${ad.headlineAt === 'top' ? styles.atTop : styles.atBottom}`}
        >
          {ad.headline}
        </p>
      </div>
      <p className={styles.cta}>
        {ad.cta}
        <span aria-hidden="true">›</span>
      </p>
      <figcaption>
        <b>{ad.brand}</b> {ad.caption}
      </figcaption>
    </figure>
  );
}
