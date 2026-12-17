import type { Metadata } from 'next';
import ContactForm from '../../../components/ContactForm';
import { business } from '../../../lib/business';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Email, call or send TouseTech a question.',
};

export default function ContactPage() {
  return (
    <section className={styles.pageHead}>
      <div className={`${styles.container} ${styles.split}`}>
        <div>
          <h1>Contact us</h1>
          <p className={styles.lead}>
            Ask us anything. We&apos;ll get back to you within 24 hours.
          </p>
          <dl className={styles.contactInfo}>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={business.phoneHref}>{business.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{business.location}</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
