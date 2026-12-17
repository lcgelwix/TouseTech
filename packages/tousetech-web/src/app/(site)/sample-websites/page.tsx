import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { demos } from '../../../lib/demos';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Sample websites',
  description: 'Sample websites built by TouseTech for made-up businesses.',
};

export default function SampleWebsites() {
  return (
    <section className={styles.pageHead}>
      <div className={styles.container}>
        <h1>Sample websites</h1>
        <p className={styles.lead}>
          Ads are what we do now, but we build websites too. These are full
          sample sites for made-up businesses, so click around.
        </p>
        <div className={styles.sites}>
          {demos.map((d) => (
            <Link key={d.slug} href={`/demo/${d.slug}`}>
              <div className={styles.window}>
                <Image
                  src={`/demos/${d.slug}-desktop.webp`}
                  alt={`${d.name} sample website home page`}
                  fill
                  sizes="(max-width: 800px) 92vw, 370px"
                />
              </div>
              <h2>{d.name}</h2>
              <p>{d.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
