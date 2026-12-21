import Link from 'next/link';
import type { Ad } from '../lib/ads';
import Photo from './Photo';
import styles from './Phone.module.css';

const icon = {
  like: 'M12 20.5s-7.5-4.6-9.3-9.3C1.4 7.8 3.6 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.4 0 5.6 3.3 4.3 6.7-1.8 4.7-9.3 9.3-9.3 9.3Z',
  comment:
    'M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.6A8.4 8.4 0 1 1 20.5 11.6Z',
  share: 'M21.5 3.5 10.6 13.4M21.5 3.5l-6.8 17-4.1-7.1-7.1-4.1Z',
  save: 'M18.5 20.5 12 15.3l-6.5 5.2V4.5a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1Z',
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** One sponsored post, sized by the phone it sits in. */
export default function AdPost({
  ad,
  priority = false,
  inert = false,
}: {
  ad: Ad;
  priority?: boolean;
  /** For posts inside the moving hero phone: clickable, but left out of tab order. */
  inert?: boolean;
}) {
  return (
    <article className={styles.post} aria-label={`Sample ad for ${ad.brand}`}>
      <header className={styles.postHead}>
        <span className={styles.avatar}>
          <Photo name={ad.logo} sizes="40px" decorative />
        </span>
        <p>
          <b>{ad.brand}</b>
          <span>Sponsored</span>
        </p>
        <span className={styles.concept}>Concept</span>
      </header>
      <div className={styles.media}>
        <Photo name={ad.photo} sizes="360px" priority={priority} />
        <p
          className={`${styles.overlay} ${ad.headlineAt === 'top' ? styles.top : styles.bottom}`}
        >
          {ad.headline}
        </p>
      </div>
      <Link
        href="/free-consult"
        className={styles.cta}
        tabIndex={inert ? -1 : undefined}
      >
        {ad.cta}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 5 7 7-7 7" />
        </svg>
      </Link>
      <div className={styles.actions} aria-hidden="true">
        <Icon d={icon.like} />
        <Icon d={icon.comment} />
        <Icon d={icon.share} />
        <span />
        <Icon d={icon.save} />
      </div>
      <p className={styles.likes}>Be the first to like this</p>
      <p className={styles.caption}>
        <b>{ad.brand}</b> {ad.caption}
      </p>
    </article>
  );
}
