import { results } from '../lib/results';
import styles from '../app/(site)/site.module.css';

export default function Results() {
  if (results.length === 0) return null;
  return (
    <section className={`${styles.section} ${styles.light}`}>
      <div className={styles.container}>
        <h2>Results</h2>
        <dl className={styles.results}>
          {results.map((r) => (
            <div key={`${r.client}-${r.label}`}>
              <dt>{r.client}</dt>
              <dd>{r.number}</dd>
              <dd style={{ font: 'inherit' }}>{r.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
