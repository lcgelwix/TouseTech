'use client';

// Photos are from Unsplash, downloaded December 17, 2026 and free for commercial
// use under https://unsplash.com/license. Some are cropped or retouched to
// remove product logos.
//   apex-hero.webp: Victor Freitas, https://unsplash.com/photos/vqDAUejnwKw
//   apex-strength.webp: Sven Mieke, https://unsplash.com/photos/jO6vBWX9h9Y
//   apex-conditioning.webp: Redd Francisco, https://unsplash.com/photos/akytYnQ5_3I
//   apex-mobility.webp: Vitaly Gariev, https://unsplash.com/photos/DmNj1ZyXzqQ
//   apex-floor.webp: Palak Pitroda, https://unsplash.com/photos/8MCy6GeU490

import { useState } from 'react';
import Image from 'next/image';
import s from './apex.module.css';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
type Day = (typeof days)[number];

const timetable: Record<Day, [string, string, string, number][]> = {
  Mon: [
    ['6:00 AM', 'Barbell Basics', 'Strength', 4],
    ['12:15 PM', 'Lunch Circuit', 'Conditioning', 7],
    ['5:30 PM', 'Heavy Lower', 'Strength', 2],
    ['7:00 PM', 'Slow Flow', 'Mobility', 9],
  ],
  Tue: [
    ['6:00 AM', 'Engine Room', 'Conditioning', 6],
    ['9:30 AM', 'Morning Mobility', 'Mobility', 11],
    ['5:30 PM', 'Heavy Upper', 'Strength', 3],
    ['6:45 PM', 'Intervals 45', 'Conditioning', 0],
  ],
  Wed: [
    ['6:00 AM', 'Barbell Basics', 'Strength', 5],
    ['12:15 PM', 'Lunch Circuit', 'Conditioning', 8],
    ['5:30 PM', 'Olympic Lifting', 'Strength', 1],
    ['7:00 PM', 'Slow Flow', 'Mobility', 10],
  ],
  Thu: [
    ['6:00 AM', 'Engine Room', 'Conditioning', 4],
    ['9:30 AM', 'Morning Mobility', 'Mobility', 12],
    ['5:30 PM', 'Heavy Lower', 'Strength', 6],
    ['6:45 PM', 'Intervals 45', 'Conditioning', 3],
  ],
  Fri: [
    ['6:00 AM', 'Full Body Strength', 'Strength', 7],
    ['12:15 PM', 'Lunch Circuit', 'Conditioning', 5],
    ['5:00 PM', 'Team Workout', 'Conditioning', 2],
  ],
  Sat: [
    ['8:00 AM', 'Open Barbell', 'Strength', 9],
    ['9:30 AM', 'Team Workout', 'Conditioning', 4],
    ['11:00 AM', 'Long Stretch', 'Mobility', 13],
  ],
};

const plans = [
  {
    name: 'Open gym',
    month: 39,
    perks: [
      'Full gym floor, 5 AM to 11 PM',
      'Locker room and showers',
      'One free intro session',
    ],
  },
  {
    name: 'Unlimited',
    month: 79,
    perks: [
      'Everything in Open gym',
      'Every class on the timetable',
      'Two guest passes a month',
    ],
  },
  {
    name: 'Coached',
    month: 149,
    perks: [
      'Everything in Unlimited',
      'Weekly one-to-one coaching',
      'A program written for you',
    ],
  },
];

const classes = [
  {
    name: 'Strength',
    img: 'strength',
    alt: 'Lifter gripping a barbell across her back before a squat',
    text: 'Squat, press and pull with a coach checking every rep.',
  },
  {
    name: 'Conditioning',
    img: 'conditioning',
    alt: 'Battle ropes stretched across the gym floor',
    text: 'Short, hard intervals that build your engine.',
  },
  {
    name: 'Mobility',
    img: 'mobility',
    alt: 'Group doing side stretches on yoga mats',
    text: 'Move better, recover faster, keep lifting for years.',
  },
];

export default function Apex() {
  const [day, setDay] = useState<Day>('Mon');
  const [type, setType] = useState('All');
  const [yearly, setYearly] = useState(false);
  const [booked, setBooked] = useState<string[]>([]);
  const [joined, setJoined] = useState(false);

  const rows = timetable[day].filter((r) => type === 'All' || r[2] === type);

  return (
    <div className={s.site}>
      <header className={s.header}>
        <a href="#top" className={s.logo}>
          Apex<b>/</b>Fitness
        </a>
        <nav className={s.nav}>
          <a href="#classes">Classes</a>
          <a href="#timetable">Timetable</a>
          <a href="#plans">Plans</a>
        </nav>
        <a href="#trial" className={s.btn}>
          Try a class free
        </a>
      </header>

      <section id="top" className={s.hero}>
        <Image
          src="/demos/apex-hero.webp"
          alt="Lifter setting up for a deadlift"
          fill
          priority
          sizes="100vw"
          className={s.cover}
        />
        <div className={s.heroText}>
          <h1>
            Pick it up.
            <br />
            Put it down.
            <br />
            Come back.
          </h1>
          <p>
            Coached strength, conditioning and mobility classes for people who
            are just starting and people who never stopped.
          </p>
          <div className={s.row}>
            <a href="#trial" className={s.btn}>
              Try a class free
            </a>
            <a href="#timetable" className={s.btnLine}>
              See the timetable
            </a>
          </div>
        </div>
      </section>

      <section id="classes" className={s.section}>
        <h2>Three ways to train</h2>
        <div className={s.classes}>
          {classes.map((c) => (
            <a
              key={c.name}
              href="#timetable"
              className={s.classCard}
              onClick={() => setType(c.name)}
            >
              <Image
                src={`/demos/apex-${c.img}.webp`}
                alt={c.alt}
                fill
                sizes="(max-width: 800px) 100vw, 33vw"
                className={s.cover}
              />
              <div>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="timetable" className={`${s.section} ${s.dark}`}>
        <div className={s.headRow}>
          <h2>This week</h2>
          <div className={s.filters}>
            {['All', 'Strength', 'Conditioning', 'Mobility'].map((t) => (
              <button
                key={t}
                aria-pressed={type === t}
                onClick={() => setType(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className={s.days}>
          {days.map((d) => (
            <button key={d} aria-pressed={day === d} onClick={() => setDay(d)}>
              {d}
            </button>
          ))}
        </div>
        <ul className={s.table}>
          {rows.map(([time, name, kind, spots]) => {
            const id = day + time;
            const mine = booked.includes(id);
            return (
              <li key={id}>
                <span className={s.time}>{time}</span>
                <span className={s.cname}>
                  {name}
                  <small>{kind}</small>
                </span>
                <span className={s.spots}>
                  {spots === 0
                    ? 'Full'
                    : `${mine ? spots - 1 : spots} spots left`}
                </span>
                <button
                  disabled={spots === 0}
                  aria-pressed={mine}
                  onClick={() =>
                    setBooked(
                      mine ? booked.filter((b) => b !== id) : [...booked, id],
                    )
                  }
                >
                  {spots === 0 ? 'Class full' : mine ? 'Booked ✓' : 'Book'}
                </button>
              </li>
            );
          })}
          {rows.length === 0 && (
            <li className={s.empty}>
              No {type.toLowerCase()} classes on {day}. Try another day.
            </li>
          )}
        </ul>
      </section>

      <section id="plans" className={s.section}>
        <div className={s.headRow}>
          <h2>Pick a plan</h2>
          <div className={`${s.filters} ${s.onLight}`}>
            <button aria-pressed={!yearly} onClick={() => setYearly(false)}>
              Monthly
            </button>
            <button aria-pressed={yearly} onClick={() => setYearly(true)}>
              Yearly, 2 months free
            </button>
          </div>
        </div>
        <div className={s.plans}>
          {plans.map((p) => (
            <div key={p.name} className={s.plan}>
              <h3>{p.name}</h3>
              <p className={s.price}>
                ${yearly ? p.month * 10 : p.month}
                <span>/{yearly ? 'year' : 'month'}</span>
              </p>
              <ul>
                {p.perks.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
              <a href="#trial" className={s.btn}>
                Start with {p.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="trial" className={s.trial}>
        <div className={s.trialPic}>
          <Image
            src="/demos/apex-floor.webp"
            alt="Long rack of dumbbells along the gym floor"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            className={s.cover}
          />
        </div>
        <div className={s.trialForm}>
          <h2>Your first class is free</h2>
          {joined ? (
            <p className={s.done} role="status">
              You&apos;re in. On a real site, this would email the gym and send
              you a confirmation.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setJoined(true);
              }}
            >
              <label>
                Name
                <input required autoComplete="off" />
              </label>
              <label>
                Email
                <input type="email" required autoComplete="off" />
              </label>
              <label>
                I want to try
                <select defaultValue="Strength">
                  <option>Strength</option>
                  <option>Conditioning</option>
                  <option>Mobility</option>
                </select>
              </label>
              <button className={s.btn}>Claim my free class</button>
            </form>
          )}
        </div>
      </section>

      <footer className={s.footer}>
        <span className={s.logo}>
          Apex<b>/</b>Fitness
        </span>
        <p>Open daily, 5 AM to 11 PM</p>
        <p>(555) 010-0142</p>
      </footer>
    </div>
  );
}
