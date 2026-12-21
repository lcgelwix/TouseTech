import Image from 'next/image';
import { business } from '../lib/business';
import ConsultButton from './ConsultButton';
import styles from '../app/(site)/site.module.css';

/** Founder section. Shows a placeholder until business.founderPhoto is set. */
export default function About() {
  return (
    <section id="about" className={`${styles.section} ${styles.mistBg}`}>
      <div className={`${styles.container} ${styles.about}`}>
        <div className={styles.portrait} data-reveal>
          {business.founderPhoto ? (
            <Image
              src={business.founderPhoto}
              alt={`Headshot of ${business.founder}, founder of TouseTech, in a dark suit and tie`}
              fill
              sizes="(max-width: 800px) 92vw, 420px"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div className={styles.portraitPlaceholder}>
              <span aria-hidden="true">LG</span>
              <small>Photo coming soon</small>
            </div>
          )}
        </div>
        <div>
          <h2 data-reveal>About</h2>
          <p className={styles.aboutText} data-reveal>
            I&apos;m {business.founder}. I build AI-powered ads that help local
            businesses get booked. You work directly with me, not an account
            manager.
          </p>
          <p className={styles.aboutText} data-reveal>
            Before TouseTech I managed sales teams, so I know what it takes to
            turn a lead into a booked customer.
          </p>
          <ConsultButton />
        </div>
      </div>
    </section>
  );
}
