import { useState, type FormEvent } from 'react';

export type FormStatus = 'idle' | 'sending' | 'success' | 'error';

/** Sends a form's fields as JSON and tracks how it went. */
export function useFormPost(url: string) {
  const [status, setStatus] = useState<FormStatus>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('sending');
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return { status, onSubmit };
}
