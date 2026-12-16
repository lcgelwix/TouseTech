'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { demos } from './demos';
import styles from './HeroShowcase.module.css';

export default function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    const t = setTimeout(() => setActive((a) => (a + 1) % demos.length), 7000);
    return () => clearTimeout(t);
  }, [auto, active]);

  const demo = demos[active];

  return (
    <div
      className={styles.wrap}
      onMouseEnter={() => setAuto(false)}
      onFocus={() => setAuto(false)}
    >
      <div className={styles.picker}>
        <span>Show me a site for a</span>
        {demos.map((d, i) => (
          <button
            key={d.slug}
            aria-pressed={i === active}
            onClick={() => {
              setAuto(false);
              setActive(i);
            }}
          >
            {d.kind}
          </button>
        ))}
      </div>

      <Link
        href={`/demo/${demo.slug}`}
        className={styles.stage}
        aria-label={`Open the ${demo.name} sample site`}
      >
        <div className={styles.browser}>
          <div className={styles.bar}>
            <i />
            <i />
            <i />
            <span>{demo.name}</span>
          </div>
          <div className={styles.screen}>
            {demos.map((d, i) => (
              <Image
                key={d.slug}
                src={`/demos/${d.slug}-desktop.webp`}
                alt=""
                fill
                priority={i === 0}
                sizes="(max-width: 1080px) 92vw, 720px"
                className={i === active ? styles.on : ''}
              />
            ))}
          </div>
        </div>
        <div className={styles.phone}>
          <div className={styles.phoneScreen}>
            {demos.map((d, i) => (
              <Image
                key={d.slug}
                src={`/demos/${d.slug}-phone.webp`}
                alt=""
                fill
                sizes="200px"
                className={i === active ? styles.on : ''}
              />
            ))}
          </div>
        </div>
        <span className={styles.open}>Open this site →</span>
      </Link>
    </div>
  );
}
