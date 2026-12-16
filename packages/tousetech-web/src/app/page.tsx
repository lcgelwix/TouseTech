import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import ConsultForm from '../components/ConsultForm';
import HeroShowcase from '../components/HeroShowcase';
import Logo from '../components/Logo';
import PackageFinder from '../components/PackageFinder';
import { demos } from '../components/demos';
import styles from './page.module.css';

const services = [
  {
    title: 'Website design',
    desc: 'A modern layout made for your business, not pulled from a template.',
  },
  {
    title: 'Website development',
    desc: 'Fast, secure and built properly, so it keeps working after launch.',
  },
  {
    title: 'Website optimization',
    desc: 'Already have a site? We make it quicker and easier to use.',
  },
  {
    title: 'Branding and design',
    desc: 'Clean visuals that make you look like the business you are.',
  },
  {
    title: 'Content creation',
    desc: 'Short-form video and digital media that gets people to notice you.',
  },
  {
    title: 'Ongoing support',
    desc: 'Updates and maintenance, so you never have to touch the code.',
  },
];

const steps = [
  {
    title: 'We talk',
    desc: 'You tell us about your business, your customers and what you want the site to do.',
  },
  {
    title: 'We build',
    desc: 'We design and build it, and you see it before anyone else does.',
  },
  {
    title: 'You launch',
    desc: 'Your site goes live. We can help with the domain, hosting and updates after that.',
  },
];

const included = [
  'Works on every screen size',
  'Fast load speeds',
  'Contact form',
  'SEO foundations',
  'Secure and reliable',
  'Custom design',
];

const faqs = [
  {
    q: 'How long does a website take?',
    a: 'Most websites are turned around quickly, often within a few hours to a couple of days depending on the scope.',
  },
  {
    q: 'Do you provide hosting?',
    a: 'Yes, we can help with hosting and domain setup to get your website live and running.',
  },
  {
    q: 'Can you redesign my current website?',
    a: 'Absolutely. We can redesign and modernize your existing website to match your current brand and goals.',
  },
  {
    q: 'Do you offer ongoing support?',
    a: 'Yes. We offer maintenance and support plans to keep your website updated and running smoothly.',
  },
  {
    q: 'Will my website work on mobile devices?',
    a: 'Yes. Every website we build is fully optimized for all screen sizes, including phones and tablets.',
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className={styles.hero}>
          <div className={styles.heroInner}>
            <div>
              <h1>
                Modern websites. <em>Real results.</em>
              </h1>
              <p className={styles.lead}>
                We build websites for local businesses that look sharp, load
                fast and make it easy for customers to book, order or call.
              </p>
              <div className={styles.btns}>
                <a href="#consultation" className={styles.btnPrimary}>
                  Get a free consultation
                </a>
                <a href="#work" className={styles.btnGhost}>
                  Try our sample sites
                </a>
              </div>
              <dl className={styles.facts}>
                <div>
                  <dt>Starting at</dt>
                  <dd>$499</dd>
                </div>
                <div>
                  <dt>Typical build</dt>
                  <dd>Days, not months</dd>
                </div>
                <div>
                  <dt>We reply within</dt>
                  <dd>24 hours</dd>
                </div>
              </dl>
            </div>
            <HeroShowcase />
          </div>
        </section>

        <section id="work" className={`${styles.section} ${styles.light}`}>
          <div className={styles.container}>
            <div className={styles.head}>
              <h2>Don&apos;t picture it. Click it.</h2>
              <p>
                These are full sample sites we built to show what you&apos;d be
                getting. Open one, book a table, pick a barber, try it on your
                phone.
              </p>
            </div>
            <div className={styles.work}>
              {demos.map((d, i) => (
                <Link
                  key={d.slug}
                  href={`/demo/${d.slug}`}
                  className={styles.site}
                >
                  <div className={styles.window}>
                    <Image
                      src={`/demos/${d.slug}-desktop.webp`}
                      alt={`${d.name} sample website`}
                      fill
                      sizes={
                        i === 0
                          ? '(max-width: 1200px) 96vw, 1160px'
                          : '(max-width: 800px) 96vw, 570px'
                      }
                    />
                  </div>
                  <div className={styles.siteInfo}>
                    <div>
                      <h3>{d.name}</h3>
                      <p>
                        {d.kind}. {d.desc}
                      </p>
                    </div>
                    <span>Open the site →</span>
                  </div>
                </Link>
              ))}
            </div>
            <p className={styles.also}>
              Contractor, real estate agent or another small business? We build
              for you too. <a href="#consultation">Tell us what you do.</a>
            </p>
          </div>
        </section>

        <section id="services" className={styles.section}>
          <div className={`${styles.container} ${styles.split}`}>
            <div className={styles.sticky}>
              <h2>Everything your business needs online</h2>
              <p>Start with a website. Add the rest when you&apos;re ready.</p>
            </div>
            <ul className={styles.services}>
              {services.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.section} ${styles.blue}`}>
          <div className={styles.container}>
            <h2>How it works</h2>
            <ol className={styles.steps}>
              {steps.map((s, i) => (
                <li key={s.title}>
                  <b>{i + 1}</b>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="packages" className={`${styles.section} ${styles.light}`}>
          <div className={styles.container}>
            <div className={styles.head}>
              <h2>Find your package</h2>
              <p>
                Tell us what you need and we&apos;ll point you to the right one.
              </p>
            </div>
            <PackageFinder />
            <div className={styles.included}>
              <h3>Every website includes</h3>
              <ul>
                {included.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`${styles.container} ${styles.split}`}>
            <div className={styles.sticky}>
              <h2>Good questions</h2>
              <p>
                TouseTech helps businesses look professional, build trust and
                grow online. If yours isn&apos;t answered here,{' '}
                <Link href="/contact">ask us</Link>.
              </p>
            </div>
            <div className={styles.faqs}>
              {faqs.map((f) => (
                <details key={f.q} name="faq">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          id="consultation"
          className={`${styles.section} ${styles.consult}`}
        >
          <div className={`${styles.container} ${styles.split}`}>
            <div>
              <h2>Ready to grow your business online?</h2>
              <p>
                Tell us about your business and we&apos;ll recommend the best
                way forward. The consultation is free, with no pressure and no
                commitment.
              </p>
              <p>
                Prefer email?{' '}
                <a href="mailto:hello.tousetech@gmail.com">
                  hello.tousetech@gmail.com
                </a>
              </p>
            </div>
            <ConsultForm />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <Logo />
          <span>TouseTech</span>
        </div>
        <p>© 2026 TouseTech. All rights reserved.</p>
        <nav>
          <a
            href="https://instagram.com/tousetech"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://tiktok.com/@touse.tech"
            target="_blank"
            rel="noopener noreferrer"
          >
            TikTok
          </a>
          <Link href="/contact">Contact</Link>
        </nav>
      </footer>
    </>
  );
}
