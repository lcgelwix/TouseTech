import { business } from '../lib/business';

/** The email link, for use inside a sentence. */
export default function ContactLine() {
  return (
    <>
      <a href={`mailto:${business.email}`}>{business.email}</a>
    </>
  );
}
