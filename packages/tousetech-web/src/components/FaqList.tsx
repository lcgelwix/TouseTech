import type { faqs } from '../lib/faqs';
import styles from '../app/(site)/site.module.css';

/** Questions that open one at a time. */
export default function FaqList({ items }: { items: typeof faqs }) {
  return (
    <div className={styles.faqs}>
      {items.map((f) => (
        <details key={f.q} name="faq">
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
