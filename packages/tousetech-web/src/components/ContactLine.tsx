import { business } from '../lib/business';

/** "email or phone" links, for use inside a sentence. */
export default function ContactLine() {
  return (
    <>
      <a href={`mailto:${business.email}`}>{business.email}</a> or{' '}
      <a href={business.phoneHref}>{business.phone}</a>
    </>
  );
}
