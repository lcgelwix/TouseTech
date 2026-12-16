'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../app/page.module.css';

const plans = [
  {
    name: 'Starter',
    price: '$499',
    tagline: 'Get your business online fast.',
    features: [
      'Custom single-page website',
      'Mobile responsive design',
      'Contact form',
    ],
  },
  {
    name: 'Growth',
    price: '$899',
    tagline: 'For businesses ready to grow.',
    features: [
      'Up to 5 pages',
      'Google Business Profile setup',
      'Performance optimization',
      'Ongoing updates and support',
    ],
  },
  {
    name: 'Premium',
    price: '$1,350',
    tagline: 'The complete business solution.',
    features: [
      'Everything in Growth',
      'Up to 10 pages',
      'Advanced SEO optimization',
      'Priority support',
      '30-day post-launch care',
    ],
  },
];
const sizes = ['1 page', '2 to 5 pages', '6 to 10 pages'];
const extras = [
  { label: 'Google Business Profile', min: 1 },
  { label: 'Ongoing updates', min: 1 },
  { label: 'Advanced SEO', min: 2 },
  { label: 'Priority support', min: 2 },
];

export default function PackageFinder() {
  const [size, setSize] = useState(1);
  const [wants, setWants] = useState<string[]>([]);
  const pick = Math.max(
    size,
    ...extras.filter((e) => wants.includes(e.label)).map((e) => e.min),
  );

  return (
    <>
      <div className={styles.finder}>
        <div>
          <p>How big is your site?</p>
          <div className={styles.chips}>
            {sizes.map((x, i) => (
              <button
                key={x}
                aria-pressed={size === i}
                onClick={() => setSize(i)}
              >
                {x}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p>Anything extra?</p>
          <div className={styles.chips}>
            {extras.map(({ label }) => (
              <button
                key={label}
                aria-pressed={wants.includes(label)}
                onClick={() =>
                  setWants(
                    wants.includes(label)
                      ? wants.filter((w) => w !== label)
                      : [...wants, label],
                  )
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className={styles.finderResult} role="status">
          You need <strong>{plans[pick].name}</strong>, {plans[pick].price}
        </p>
      </div>

      <div className={styles.plans}>
        {plans.map((p, i) => (
          <div
            key={p.name}
            className={`${styles.plan} ${i === pick ? styles.planOn : ''}`}
          >
            <h3>{p.name}</h3>
            <p>{p.tagline}</p>
            <p className={styles.price}>{p.price}</p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={i === pick ? styles.btnPrimary : styles.btnOutline}
            >
              Get started with {p.name}
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
