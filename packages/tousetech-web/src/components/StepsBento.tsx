import { steps } from '../lib/steps';
import { medSpaAds, homeServiceAds } from '../lib/ads';
import ExampleReport from './ExampleReport';
import Photo from './Photo';
import styles from './StepsBento.module.css';

const versions = [
  medSpaAds[2],
  homeServiceAds[0],
  medSpaAds[3],
  homeServiceAds[2],
];

const visuals = [
  <div key="consult" className={styles.photo}>
    <Photo name="desk" sizes="(max-width: 800px) 92vw, 480px" />
  </div>,
  <div
    key="ads"
    className={styles.versions}
    role="group"
    aria-label="Sample ad versions"
  >
    {versions.map((ad) => (
      <div key={ad.id}>
        <Photo name={ad.photo} sizes="200px" />
        <span>{ad.headline}</span>
      </div>
    ))}
  </div>,
  <div key="launch" className={styles.photo}>
    <Photo name="scrolling" sizes="(max-width: 800px) 92vw, 640px" />
  </div>,
  <ExampleReport key="report" />,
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
          <div className={styles.visual}>{visuals[i]}</div>
          <div className={styles.text}>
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
