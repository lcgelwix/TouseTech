import Photo from './Photo';
import styles from './ExampleReport.module.css';

/** A made-up weekly report, labeled as an example. Numbers are illustrative. */
export default function ExampleReport() {
  return (
    <figure className={styles.card} aria-label="Example weekly report">
      <div className={styles.head}>
        <span className={styles.tag}>Example report</span>
        <span>Week 6</span>
      </div>
      <dl className={styles.stats}>
        <div>
          <dt>Spend</dt>
          <dd>$350</dd>
        </div>
        <div>
          <dt>Leads</dt>
          <dd>14</dd>
        </div>
        <div>
          <dt>Cost per lead</dt>
          <dd>$25</dd>
        </div>
      </dl>
      <div className={styles.top}>
        <span className={styles.thumb}>
          <Photo name="beach" sizes="56px" decorative />
        </span>
        <p>
          <small>Top ad</small>
          Summer skin starts now.
        </p>
      </div>
      <div className={styles.next}>
        <small>Next week&apos;s changes</small>
        <ul>
          <li>Move more budget to the top ad.</li>
          <li>Test two new headlines.</li>
        </ul>
      </div>
    </figure>
  );
}
