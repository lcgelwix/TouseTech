'use client';

import { useState, type ReactNode } from 'react';
import styles from './AdReel.module.css';

/** The looping wall of ads in the hero. Each column is drawn twice to loop. */
export default function AdReel({ columns }: { columns: ReactNode[][] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.reel} data-paused={paused}>
      <div className={styles.window} aria-hidden="true">
        {columns.map((ads, i) => (
          <div key={i} className={styles.track}>
            {[...ads, ...ads].map((ad, n) => (
              <div key={n} className={styles.item}>
                {ad}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.bar}>
        <p>Sample ad concepts for made-up businesses</p>
        <button type="button" onClick={() => setPaused((p) => !p)}>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path
              d={paused ? 'M4 2l10 6-10 6Z' : 'M3 2h3.5v12H3ZM9.5 2H13v12H9.5Z'}
              fill="currentColor"
            />
          </svg>
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
      </div>
    </div>
  );
}
