'use client';

// Photos are from Unsplash, downloaded December 17, 2026 and free for commercial
// use under https://unsplash.com/license. Some are cropped or retouched to
// remove product logos.
//   barber-hero.webp: František Čaník, https://unsplash.com/photos/tX5JNBNSJic
//   barber-cut.webp: Hai Phung, https://unsplash.com/photos/m4Pd_e-4zKs
//   barber-chair.webp: Andreas Andreas Conrad, https://unsplash.com/photos/_U5Tf53-WoI
//   barber-dry.webp: delfina pan, https://unsplash.com/photos/8esvJeVUdes
//   barber-tools.webp: Arthur Humeau, https://unsplash.com/photos/pu20JkUx--A

import { useEffect, useState } from 'react';
import Image from 'next/image';
import s from './barbers.module.css';

const services = [
  {
    name: 'Classic cut',
    mins: 40,
    price: 35,
    desc: 'Scissors and clippers, washed and styled.',
  },
  {
    name: 'Skin fade',
    mins: 50,
    price: 40,
    desc: 'Tapered to the skin, any length on top.',
  },
  {
    name: 'Beard trim',
    mins: 20,
    price: 20,
    desc: 'Shaped and lined up, hot towel to finish.',
  },
  {
    name: 'Hot shave',
    mins: 35,
    price: 35,
    desc: 'Straight razor, hot towels, no rush.',
  },
];
const barbers = ['Anyone', 'Marcus', 'Dev', 'Tony'];
const slots = [
  '9:00 AM',
  '10:30 AM',
  '12:00 PM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
  '6:00 PM',
];

export default function Barbers() {
  const [service, setService] = useState(0);
  const [barber, setBarber] = useState('Anyone');
  const [days, setDays] = useState<Date[]>([]);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDays(
      Array.from({ length: 5 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i + 1);
        return d;
      }),
    );
  }, []);

  const chosen = services[service];
  // A simple stand-in for a real calendar: some slots are gone on some days.
  const isTaken = (i: number) =>
    (i * 3 + day * 2 + barbers.indexOf(barber)) % 5 === 0;
  const longDay = days[day]?.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className={s.site}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          Precision Barbers
        </a>
        <nav className={s.nav}>
          <a href="#services">Services</a>
          <a href="#shop">The shop</a>
          <a href="#hours">Hours</a>
        </nav>
        <a href="#book" className={s.btn}>
          Book a chair
        </a>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <h1>Sharp cuts, good company</h1>
          <p>
            A neighborhood barbershop with three chairs and a pot of coffee on.
            Book in under a minute or just walk in.
          </p>
          <a href="#book" className={s.btn}>
            Book a chair
          </a>
        </div>
        <div className={s.heroPic}>
          <Image
            src="/demos/barber-hero.webp"
            alt="Barbershop with brick walls and three chairs"
            fill
            priority
            sizes="(max-width: 860px) 100vw, 60vw"
            className={s.cover}
          />
        </div>
      </section>
      <div className={s.stripe} />

      <section id="services" className={s.services}>
        <div className={s.side}>
          <Image
            src="/demos/barber-cut.webp"
            alt="Barber using clippers on the back of a client's hair"
            fill
            sizes="(max-width: 860px) 100vw, 40vw"
            className={s.cover}
          />
        </div>
        <div>
          <h2>What we do</h2>
          <ul>
            {services.map((x, i) => (
              <li key={x.name}>
                <div>
                  <h3>{x.name}</h3>
                  <p>
                    {x.desc} {x.mins} min.
                  </p>
                </div>
                <b>${x.price}</b>
                <a
                  href="#book"
                  onClick={() => {
                    setService(i);
                    setDone(false);
                  }}
                  aria-label={`Book ${x.name}`}
                >
                  Book
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="book" className={s.book}>
        <h2>Book a chair</h2>
        {done ? (
          <div className={s.card} role="status">
            <h3>
              See you {longDay} at {slot}
            </h3>
            <p>
              {chosen.name} with{' '}
              {barber === 'Anyone' ? 'the first free barber' : barber}, $
              {chosen.price}.
            </p>
            <p>
              This is a sample, so nothing was booked. On a real site this lands
              on the shop&apos;s calendar and the customer gets a reminder.
            </p>
            <button
              className={s.btn}
              onClick={() => {
                setDone(false);
                setSlot('');
              }}
            >
              Book another
            </button>
          </div>
        ) : (
          <div className={s.booker}>
            <div className={s.steps}>
              <fieldset>
                <legend>Service</legend>
                {services.map((x, i) => (
                  <button
                    key={x.name}
                    aria-pressed={service === i}
                    onClick={() => setService(i)}
                  >
                    {x.name}
                  </button>
                ))}
              </fieldset>
              <fieldset>
                <legend>Barber</legend>
                {barbers.map((b) => (
                  <button
                    key={b}
                    aria-pressed={barber === b}
                    onClick={() => {
                      setBarber(b);
                      setSlot('');
                    }}
                  >
                    {b}
                  </button>
                ))}
              </fieldset>
              <fieldset>
                <legend>Day</legend>
                {days.map((d, i) => (
                  <button
                    key={i}
                    aria-pressed={day === i}
                    onClick={() => {
                      setDay(i);
                      setSlot('');
                    }}
                  >
                    {d.toLocaleDateString('en-US', {
                      weekday: 'short',
                      day: 'numeric',
                    })}
                  </button>
                ))}
              </fieldset>
              <fieldset>
                <legend>Time</legend>
                {slots.map((t, i) => (
                  <button
                    key={t}
                    disabled={isTaken(i)}
                    aria-pressed={slot === t}
                    onClick={() => setSlot(t)}
                  >
                    {t}
                  </button>
                ))}
              </fieldset>
            </div>
            <aside className={s.card}>
              <h3>{chosen.name}</h3>
              <dl>
                <div>
                  <dt>Barber</dt>
                  <dd>{barber}</dd>
                </div>
                <div>
                  <dt>Day</dt>
                  <dd>{longDay}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{slot || 'Not picked yet'}</dd>
                </div>
                <div>
                  <dt>Length</dt>
                  <dd>{chosen.mins} min</dd>
                </div>
                <div>
                  <dt>Pay in shop</dt>
                  <dd>${chosen.price}</dd>
                </div>
              </dl>
              <button
                className={s.btn}
                disabled={!slot}
                onClick={() => setDone(true)}
              >
                {slot ? 'Confirm booking' : 'Pick a time'}
              </button>
            </aside>
          </div>
        )}
      </section>

      <section id="shop" className={s.shop}>
        <div>
          <Image
            src="/demos/barber-chair.webp"
            alt="Vintage red and white barber chair"
            fill
            sizes="(max-width: 860px) 50vw, 30vw"
            className={s.cover}
          />
        </div>
        <div>
          <Image
            src="/demos/barber-dry.webp"
            alt="Barber drying a client's hair"
            fill
            sizes="(max-width: 860px) 100vw, 40vw"
            className={s.cover}
          />
        </div>
        <div>
          <Image
            src="/demos/barber-tools.webp"
            alt="Scissors and combs laid out on a towel"
            fill
            sizes="(max-width: 860px) 50vw, 30vw"
            className={s.cover}
          />
        </div>
      </section>

      <footer id="hours" className={s.footer}>
        <div>
          <span className={s.logo}>Precision Barbers</span>
          <p>48 Mill Street, next to the bakery</p>
        </div>
        <div>
          <h3>Hours</h3>
          <p>Monday to Friday, 9 to 7</p>
          <p>Weekends, 9 to 5</p>
        </div>
        <div>
          <h3>Call</h3>
          <p>(555) 010-0119</p>
        </div>
      </footer>
    </div>
  );
}
