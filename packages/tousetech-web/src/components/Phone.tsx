import type { ReactNode } from 'react';
import styles from './Phone.module.css';

/** An iPhone-style frame. Everything inside scales with its width. */
export default function Phone({
  children,
  tabBar = true,
}: {
  children: ReactNode;
  tabBar?: boolean;
}) {
  return (
    <div className={styles.frame}>
      <div className={styles.body}>
        <div className={styles.screen}>
          <div className={styles.status} aria-hidden="true">
            <span>9:41</span>
            <i className={styles.island} />
            <svg viewBox="0 0 52 12">
              <path d="M1 8h2v3H1zM5 6h2v5H5zM9 4h2v7H9zM13 2h2v9h-2z" />
              <path
                d="M24 4.5a8 8 0 0 1 11 0M26 7a4.5 4.5 0 0 1 7 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="29.5" cy="9.6" r="1.4" />
              <rect
                x="38.5"
                y="1.5"
                width="11"
                height="9"
                rx="2.5"
                fill="none"
                stroke="currentColor"
              />
              <rect x="40" y="3" width="8" height="6" rx="1.3" />
            </svg>
          </div>
          <div className={styles.content}>{children}</div>
          {tabBar && (
            <div className={styles.tabs} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 10.5 12 4l8 6.5V20h-5v-5H9v5H4Z" />
              </svg>
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <svg viewBox="0 0 24 24">
                <rect x="4" y="4" width="16" height="16" rx="4.5" />
                <path d="M12 8.5v7M8.5 12h7" />
              </svg>
              <svg viewBox="0 0 24 24">
                <rect x="4" y="4" width="16" height="16" rx="4.5" />
                <path d="m10.5 9.5 4 2.5-4 2.5Z" />
              </svg>
              <i />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
