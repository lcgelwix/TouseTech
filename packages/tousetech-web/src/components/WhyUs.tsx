import { business } from '../lib/business';
import styles from '../app/(site)/site.module.css';

export default function WhyUs() {
  const reasons = [
    {
      title: 'Fresh ads every week',
      body: 'New creative goes out weekly, so people see something new instead of tuning out the same ad.',
    },
    {
      title: 'Month to month',
      body: 'No long contracts. Cancel any time and you will not be billed again.',
    },
    {
      title: 'Fast replies from a real person',
      body: (
        <>
          No ticket queue and no bots. Email{' '}
          <a href={`mailto:${business.email}`}>{business.email}</a> and a real
          person gets back to you fast.
        </>
      ),
    },
    {
      title: 'More ads, more tests',
      body: 'AI lets us make and test more versions of each ad than we could by hand, so weak ideas get replaced sooner.',
    },
  ];
  return (
    <section className={`${styles.section} ${styles.light}`}>
      <div className={styles.container}>
        <h2 data-reveal>Why TouseTech</h2>
        <ul className={styles.why}>
          {reasons.map((r, i) => (
            <li key={r.title} className={styles.card} data-reveal>
              <span className={styles.num}>0{i + 1}</span>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
