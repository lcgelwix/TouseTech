import ConsultButton from './ConsultButton';
import styles from '../app/(site)/site.module.css';

export default function ConsultCta() {
  return (
    <section className={`${styles.section} ${styles.closing}`}>
      <div className={styles.container}>
        <h2 data-reveal>Find out what we would run for your business.</h2>
        <ConsultButton />
      </div>
    </section>
  );
}
