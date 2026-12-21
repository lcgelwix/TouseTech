'use client';

import { useEffect, useRef, useState } from 'react';
import type { Ad } from '../lib/ads';
import AdPost from './AdPost';
import Phone from './Phone';
import styles from './FeedPhone.module.css';

const HOLD = 2600;
const MOVE = 700;

/** The hero phone: scrolls through the ads like a feed, one post at a time. */
export default function FeedPhone({ ads }: { ads: Ad[] }) {
  const track = useRef<HTMLDivElement>(null);
  const anim = useRef<Animation | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  // The first two posts repeat at the end so the loop is seamless.
  const loop = [...ads, ...ads.slice(0, 2)];

  useEffect(() => {
    const el = track.current;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!el) return;
    const build = () => {
      anim.current?.cancel();
      anim.current = null;
      setReduced(media.matches);
      if (media.matches) return;
      const step = 100 / loop.length;
      const total = ads.length * (HOLD + MOVE);
      const frames: Keyframe[] = [];
      ads.forEach((_, i) => {
        frames.push({
          transform: `translateY(-${i * step}%)`,
          offset: (i * (HOLD + MOVE)) / total,
          easing: 'linear',
        });
        frames.push({
          transform: `translateY(-${i * step}%)`,
          offset: (i * (HOLD + MOVE) + HOLD) / total,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
        });
      });
      frames.push({
        transform: `translateY(-${ads.length * step}%)`,
        offset: 1,
      });
      anim.current = el.animate(frames, {
        duration: total,
        iterations: Infinity,
      });
    };
    build();
    media.addEventListener('change', build);
    // Stop when the phone is off screen.
    const seen = new IntersectionObserver(([e]) => {
      el.dataset.visible = String(e.isIntersecting);
      el.dispatchEvent(new Event('visibility'));
    });
    seen.observe(el);
    return () => {
      media.removeEventListener('change', build);
      seen.disconnect();
      anim.current?.cancel();
    };
  }, [ads, loop.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sync = () => {
      const a = anim.current;
      if (!a) return;
      if (paused || el.dataset.visible === 'false') a.pause();
      else a.play();
    };
    sync();
    el.addEventListener('visibility', sync);
    return () => el.removeEventListener('visibility', sync);
  }, [paused, reduced]);

  return (
    <div className={styles.wrap}>
      <div className={styles.glow} aria-hidden="true" />
      <div role="group" aria-label="Phone scrolling through sample ad concepts">
        <Phone>
          <div ref={track} className={styles.track} aria-hidden="true">
            {loop.map((ad, i) => (
              <div key={i} className={styles.slot}>
                <AdPost ad={ad} priority={i === 0} inert />
              </div>
            ))}
          </div>
        </Phone>
      </div>
      {!reduced && (
        <button
          type="button"
          className={styles.pause}
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          aria-pressed={paused}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path
              d={paused ? 'M5 3l8 5-8 5Z' : 'M4 3h3v10H4ZM9 3h3v10H9Z'}
              fill="currentColor"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
