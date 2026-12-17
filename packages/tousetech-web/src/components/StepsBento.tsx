import { steps } from '../lib/steps';
import AdArt from './AdArt';
import styles from './StepsBento.module.css';

// One small drawing per step, in the same order as `steps`.
const visuals = [
  <ul key="audit" className={styles.checks}>
    {['Website', 'Instagram', 'Current ads'].map((x) => (
      <li key={x}>
        <svg viewBox="0 0 20 20" width="20" height="20">
          <circle cx="10" cy="10" r="10" fill="currentColor" />
          <path
            d="m5.5 10.5 3 3 6-7"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
          />
        </svg>
        {x}
      </li>
    ))}
  </ul>,
  <div key="ads" className={styles.versions}>
    <AdArt name="contour" />
    <AdArt name="water" />
    <AdArt name="beach" />
  </div>,
  <svg key="launch" className={styles.radar} viewBox="0 0 400 200">
    {[40, 85, 130, 175, 220].map((r) => (
      <circle
        key={r}
        cx="200"
        cy="150"
        r={r}
        fill="none"
        stroke="#fff"
        strokeWidth="1.5"
        opacity={1 - r / 260}
      />
    ))}
    <path
      d="M200 162c-20-24-30-36-30-50a30 30 0 0 1 60 0c0 14-10 26-30 50Z"
      fill="#fff"
    />
    <circle cx="200" cy="112" r="11" fill="var(--blue)" />
  </svg>,
  <ul key="report" className={styles.report}>
    {['What you spent', 'What came in', 'What changes next'].map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>,
];

export default function StepsBento({
  detail = false,
  heading: Heading = 'h3',
}: {
  detail?: boolean;
  heading?: 'h2' | 'h3';
}) {
  return (
    <ol className={styles.bento}>
      {steps.map((s, i) => (
        <li key={s.title} className={styles.tile} data-reveal>
          <div className={styles.visual} aria-hidden="true">
            {visuals[i]}
          </div>
          <div>
            <Heading>
              <span>{i + 1}</span> {s.title}
            </Heading>
            <p>{detail ? s.long : s.short}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
