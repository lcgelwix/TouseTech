import type { Metadata } from 'next';
import Link from 'next/link';
import ContactLine from '../../../components/ContactLine';
import LegalPage from '../../../components/LegalPage';
import { business } from '../../../lib/business';

export const metadata: Metadata = {
  title: 'Terms and conditions',
  description: 'The terms for using the TouseTech website and services.',
};

export default function Terms() {
  return (
    <LegalPage title="Terms and conditions">
      <p>
        These terms cover your use of this website, which is run by{' '}
        {business.legalName}. By using the site, you agree to them.
      </p>

      <h2>Our services</h2>
      <p>
        Asking for a free audit does not commit you to anything. If you hire us,
        we will both sign a separate agreement covering the work, price and ad
        budget. If that agreement and this page differ, the agreement applies.
      </p>

      <h2>No guaranteed results</h2>
      <p>
        Ad results depend on your offer, budget, market and other things we do
        not control. We do not guarantee any number of leads, customers or
        sales.
      </p>

      <h2 id="samples">Sample ads and websites</h2>
      <p>
        The sample ads and websites here are concepts for made-up businesses.
        The offers are not real, and the ads are not medical advice or claims
        about any treatment or provider. Any resemblance to a real business is
        unintentional.
      </p>
      <p>
        Facebook and Instagram are trademarks of Meta, which does not sponsor or
        endorse {business.name}.
      </p>

      <h2>Claims in client ads</h2>
      <p>
        Clients are responsible for making sure the facts they give us are true
        and can be backed up, including prices, licenses and health claims. We
        may decline to run an ad that we think is misleading or breaks the law
        or a platform&apos;s rules.
      </p>

      <h2>Our content</h2>
      <p>
        The text, design and logo on this site belong to {business.name} or are
        used with permission. Please don&apos;t copy them without asking.
      </p>

      <h2>Other platforms</h2>
      <p>
        Meta decides which ads it approves and can change its rules, prices or
        your account access at any time. We are not responsible for those
        decisions or for other websites we link to.
      </p>

      <h2>Limits on liability</h2>
      <p>
        This website is provided as is. As far as the law allows,{' '}
        {business.name} is not liable for indirect or lost-profit damages from
        using it.
      </p>

      <h2>Governing law</h2>
      <p>North Carolina law applies to these terms.</p>

      <h2>Questions</h2>
      <p>
        Contact us at <ContactLine />. See also our{' '}
        <Link href="/privacy">privacy policy</Link> and{' '}
        <Link href="/refunds">refund and cancellation policy</Link>.
      </p>
    </LegalPage>
  );
}
