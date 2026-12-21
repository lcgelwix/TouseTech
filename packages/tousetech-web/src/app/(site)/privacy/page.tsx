import type { Metadata } from 'next';
import Link from 'next/link';
import ContactLine from '../../../components/ContactLine';
import LegalPage from '../../../components/LegalPage';
import { business } from '../../../lib/business';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What TouseTech collects, why, and how to have it deleted.',
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        This website is run by {business.legalName}. This page explains what we
        collect, what we do with it and how to have it deleted.
      </p>

      <h2>What you send us</h2>
      <ul>
        <li>
          <b>Free consult form:</b> your business name, your email, what you
          want more of and, if you choose to add them, your website and
          Instagram.
        </li>
        <li>
          <b>Booking a call:</b> if you pick a time on our calendar, Calendly
          collects your name, your email and anything you add, and shares them
          with us. Calendly&apos;s own privacy policy also applies.
        </li>
        <li>
          <b>Contact form:</b> your name, your email and your question.
        </li>
        <li>
          <b>Email or phone:</b> whatever you share when you contact us
          directly.
        </li>
      </ul>
      <p>
        Please don&apos;t send health information about yourself or your clients
        through this site. We don&apos;t need it.
      </p>

      <h2>How we use it</h2>
      <p>
        We use it to prepare for your consult, reply to you and, if you hire us,
        do the work. We may use AI tools to help with that. We do not sell your
        information or add you to a mailing list without asking.
      </p>

      <h2>Who else handles it</h2>
      <p>
        Form messages reach us by email, so our email provider stores them. Our
        hosting provider runs the site and, like most hosts, may log basic
        technical details such as your IP address and browser. We may also share
        information if the law requires it.
      </p>

      <h2 id="cookies">Cookies and tracking</h2>
      <p>
        This site does not set cookies, and it has no analytics, Meta pixel,
        embedded videos, booking widgets or chat widgets. If we add any of
        these, we will list them here first and ask for your consent where the
        law requires it.
      </p>
      <p>
        Our Instagram and TikTok links take you to those sites, which have their
        own privacy policies.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep messages as long as we need them to reply, work with you or meet
        legal and tax requirements.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete what we have about you. Contact us
        at <ContactLine />.
      </p>

      <h2>Children</h2>
      <p>
        This site is for business owners. It is not meant for children under 13,
        and we do not knowingly collect their information.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, we will update this page and the date at the
        top. See also our <Link href="/terms">terms</Link>.
      </p>
    </LegalPage>
  );
}
