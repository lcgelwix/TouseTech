'use client';

// Photos are from Unsplash, downloaded December 17, 2026 and free for commercial
// use under https://unsplash.com/license
//   harbor-hero.webp: Mathew Schwartz, https://unsplash.com/photos/GjzJFMnJZYg
//   harbor-salmon.webp: Orkun Orcan, https://unsplash.com/photos/xEr4D8ADUNU
//   harbor-fish.webp: Davey Gravy, https://unsplash.com/photos/YpQGo0QTshE
//   harbor-shrimp.webp: Farhad Ibrahimzade, https://unsplash.com/photos/HNmcgpzPHag
//   harbor-table.webp: CJ Toscano, https://unsplash.com/photos/bWccSy5Ivcc

import { useEffect, useState } from 'react';
import Image from 'next/image';
import s from './harbor.module.css';

const menu: Record<string, [string, string, string][]> = {
  'To start': [
    ['Clam chowder', 'Local clams, cream, smoked bacon, oyster crackers', '12'],
    [
      'Peel-and-eat shrimp',
      'Half pound, chilled, lemon and cocktail sauce',
      '16',
    ],
    ['Garlic herb shrimp', 'Served in the skillet with lemon and basil', '15'],
    ['Grilled sourdough', 'Seaweed butter, sea salt', '7'],
    ['Little gem salad', 'Radish, herbs, buttermilk dressing', '11'],
  ],
  Mains: [
    ['Grilled salmon', 'Lemon butter, mash, seasonal vegetables', '32'],
    ['Fish and chips', 'Beer-battered cod, hand-cut fries, tartar sauce', '20'],
    ['Lobster roll', 'Cold Maine lobster, toasted brioche, drawn butter', '30'],
    ['Harbor burger', 'Two patties, cheddar, pickles, fries', '18'],
  ],
  Desserts: [
    ['Key lime pie', 'Graham crust, whipped cream', '9'],
    ['Warm brownie', 'Vanilla ice cream, sea salt caramel', '10'],
  ],
  Drinks: [
    ['Dockside lemonade', 'Mint, crushed ice', '6'],
    ['House white', 'Crisp and dry, by the glass', '11'],
    ['Local lager', 'On draft, 16 oz', '8'],
  ],
};

const times = ['5:00', '5:30', '6:00', '6:30', '7:00', '7:30', '8:00', '8:30'];
const taken = ['6:30', '7:00'];

export default function Harbor() {
  const [tab, setTab] = useState('Mains');
  const [party, setParty] = useState(2);
  const [date, setDate] = useState('');
  const [today, setToday] = useState('');
  const [time, setTime] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const d = new Date();
    const iso = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    setToday(iso);
    setDate(iso);
  }, []);

  const niceDate =
    date &&
    new Date(`${date}T12:00`).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });

  return (
    <div className={s.site}>
      <header className={s.header}>
        <nav className={s.nav}>
          <a href="#menu">Menu</a>
          <a href="#visit">Visit</a>
        </nav>
        <a href="#top" className={s.logo}>
          Harbor Grill
        </a>
        <a href="#reserve" className={s.btn}>
          Reserve
        </a>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroPic}>
          <Image
            src="/demos/harbor-hero.webp"
            alt="Tables on a wooden deck beside the beach"
            fill
            priority
            sizes="100vw"
            className={s.cover}
          />
        </div>
        <div className={s.heroCard}>
          <h1>Dinner with the tide coming in</h1>
          <p>
            Seafood off the grill and a table on the deck. Open every day from
            11 to 10.
          </p>
          <a href="#reserve" className={s.btn}>
            Reserve a table
          </a>
        </div>
      </section>

      <section id="menu" className={s.menu}>
        <div className={s.menuList}>
          <h2>The menu</h2>
          <div className={s.tabs}>
            {Object.keys(menu).map((m) => (
              <button
                key={m}
                aria-pressed={tab === m}
                onClick={() => setTab(m)}
              >
                {m}
              </button>
            ))}
          </div>
          <ul>
            {menu[tab].map(([name, desc, price]) => (
              <li key={name}>
                <div className={s.dish}>
                  <h3>{name}</h3>
                  <span aria-hidden="true" />
                  <b>${price}</b>
                </div>
                <p>{desc}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.pics}>
          <div>
            <Image
              src="/demos/harbor-salmon.webp"
              alt="Grilled salmon with vegetables and lemon"
              fill
              sizes="(max-width: 860px) 100vw, 45vw"
              className={s.cover}
            />
          </div>
          <div>
            <Image
              src="/demos/harbor-fish.webp"
              alt="Basket of battered fish with fries"
              fill
              sizes="(max-width: 860px) 50vw, 22vw"
              className={s.cover}
            />
          </div>
          <div>
            <Image
              src="/demos/harbor-shrimp.webp"
              alt="Skillet of shrimp with herbs"
              fill
              sizes="(max-width: 860px) 50vw, 22vw"
              className={s.cover}
            />
          </div>
        </div>
      </section>

      <section id="reserve" className={s.reserve}>
        <div className={s.reserveInner}>
          <div>
            <h2>Save a table</h2>
            <p>
              Pick a night and we&apos;ll hold it for 15 minutes past your time.
              Parties over 8, please call.
            </p>
          </div>
          {done ? (
            <div className={s.ticket} role="status">
              <h3>Table for {party}</h3>
              <p>
                {niceDate}, {time} PM
              </p>
              <p className={s.small}>
                This is a sample, so no table was booked. On a real site the
                restaurant gets this right away.
              </p>
              <button className={s.link} onClick={() => setDone(false)}>
                Change it
              </button>
            </div>
          ) : (
            <form
              className={s.form}
              onSubmit={(e) => {
                e.preventDefault();
                if (time) setDone(true);
              }}
            >
              <div className={s.two}>
                <div>
                  <span className={s.label}>Guests</span>
                  <div className={s.stepper}>
                    <button
                      type="button"
                      aria-label="Fewer guests"
                      disabled={party === 1}
                      onClick={() => setParty(party - 1)}
                    >
                      −
                    </button>
                    <output>{party}</output>
                    <button
                      type="button"
                      aria-label="More guests"
                      disabled={party === 8}
                      onClick={() => setParty(party + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <label>
                  <span className={s.label}>Date</span>
                  <input
                    type="date"
                    required
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </label>
              </div>
              <span className={s.label}>Time (PM)</span>
              <div className={s.times}>
                {times.map((t) => (
                  <button
                    type="button"
                    key={t}
                    disabled={taken.includes(t)}
                    aria-pressed={time === t}
                    onClick={() => setTime(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button className={s.btn} disabled={!time}>
                {time ? `Reserve for ${party} at ${time}` : 'Pick a time'}
              </button>
            </form>
          )}
        </div>
      </section>

      <section id="visit" className={s.visit}>
        <div className={s.visitPic}>
          <Image
            src="/demos/harbor-table.webp"
            alt="Wine glasses and napkins set on a long table"
            fill
            sizes="(max-width: 860px) 100vw, 55vw"
            className={s.cover}
          />
        </div>
        <div>
          <h2>Come find us</h2>
          <dl>
            <div>
              <dt>Where</dt>
              <dd>12 Pier Road, Harbor Bay</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>Every day, 11 AM to 10 PM</dd>
            </div>
            <div>
              <dt>Parking</dt>
              <dd>Free behind the boathouse</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>(555) 010-0187</dd>
            </div>
          </dl>
        </div>
      </section>

      <footer className={s.footer}>
        <span className={s.logo}>Harbor Grill</span>
        <p>Walk-ins are always welcome at the bar.</p>
      </footer>
    </div>
  );
}
