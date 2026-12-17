'use client';

import Link from 'next/link';
import { business } from '../lib/business';
import styles from '../app/(site)/site.module.css';
import { useFormPost } from './useFormPost';

export default function ContactForm() {
  const { status, onSubmit } = useFormPost('/api/contact');

  if (status === 'success') {
    return (
      <div className={styles.form} role="status">
        <h2>Message sent</h2>
        <p>We&apos;ll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" required />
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
      </div>
      <div className={styles.field}>
        <label htmlFor="comments">Your question</label>
        <textarea
          id="comments"
          name="comments"
          rows={5}
          maxLength={3000}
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
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>
      <p className={styles.fine}>
        We only use this to reply to you. Read our{' '}
        <Link href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}
