import AuditButton from './AuditButton';
import styles from '../app/(site)/site.module.css';

export default function AuditCta() {
  return (
    <section className={`${styles.section} ${styles.closing}`}>
      <div className={styles.container}>
        <h2 data-reveal>Find out what we would run for your business.</h2>
        <p className={styles.intro}>
          The audit is free, and there is no commitment after it.
        </p>
        <AuditButton />
      </div>
    </section>
  );
}
