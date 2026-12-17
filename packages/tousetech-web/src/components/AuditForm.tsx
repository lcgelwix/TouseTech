'use client';

import Link from 'next/link';
import { business } from '../lib/business';
import styles from '../app/(site)/site.module.css';
import { useFormPost } from './useFormPost';

export default function AuditForm() {
  const { status, onSubmit } = useFormPost('/api/audit');

  if (status === 'success') {
    return (
      <div className={styles.form} role="status">
        <h2>We got your request</h2>
        <p>We&apos;ll look at your business and reply within 24 hours.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.field}>
        <label htmlFor="business">Business name</label>
        <input
          id="business"
          name="business"
          autoComplete="organization"
          required
        />
      </div>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="website">
            Website <span>(optional)</span>
          </label>
          <input
            id="website"
            name="website"
            inputMode="url"
            autoCapitalize="none"
            placeholder="yourbusiness.com"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="instagram">
            Instagram <span>(optional)</span>
          </label>
          <input
            id="instagram"
            name="instagram"
            autoCapitalize="none"
            placeholder="@yourbusiness"
          />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="goal">What do you want more of?</label>
        <textarea
          id="goal"
          name="goal"
          rows={3}
          placeholder="New consults, roof inspections, new patients..."
          required
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>
      {status === 'error' && (
        <p className={styles.formError} role="alert">
          That didn&apos;t send. Please try again, or email
          {business.email}.
        </p>
      )}
      <button
        type="submit"
        className={styles.btn}
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'Sending...' : 'Book my free audit'}
      </button>
      <p className={styles.fine}>
        We only use this to prepare your audit and reply. Read our{' '}
        <Link href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}
