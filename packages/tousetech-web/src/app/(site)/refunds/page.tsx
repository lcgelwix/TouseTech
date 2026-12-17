import type { Metadata } from 'next';
import ContactLine from '../../../components/ContactLine';
import LegalPage from '../../../components/LegalPage';

export const metadata: Metadata = {
  title: 'Refunds and cancellation',
  description: 'How to cancel a TouseTech monthly plan and when we refund.',
};

export default function Refunds() {
  return (
    <LegalPage title="Refunds and cancellation">
      <p>
        This covers our monthly ad plans. If your signed agreement says
        something different, the agreement applies.
      </p>

      <h2>Canceling</h2>
      <p>
        Plans run month to month. You can cancel any time by contacting us at{' '}
        <ContactLine />. Your plan stays active until the end of the month you
        have paid for, and you will not be billed again.
      </p>

      <h2>Refunds</h2>
      <ul>
        <li>
          If you cancel before we start work, we refund your first payment in
          full.
        </li>
        <li>
          Once work has started, we do not refund the current month, because the
          time has already gone into your ads.
        </li>
        <li>If we billed you by mistake, we refund the mistake in full.</li>
      </ul>

      <h2>Ad budget</h2>
      <p>
        Ad spend is paid by the client directly to Meta and is never refundable
        through TouseTech. When you cancel, we stop the ads we are running for
        you.
      </p>
    </LegalPage>
  );
}
