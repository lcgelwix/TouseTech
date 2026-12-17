import type { ArtName } from '../components/AdArt';
import { homeServiceAds, medSpaAds, type Ad } from './ads';

export type Industry = {
  href: string;
  name: string;
  card: string;
  art: ArtName;
  metaDescription: string;
  headline: string;
  lead: string;
  problemTitle: string;
  problem: string;
  offersTitle: string;
  offers: { title: string; desc: string }[];
  claimsNote?: string;
  adsTitle: string;
  adsNote: string;
  ads: Ad[];
};

const madeUp =
  'These businesses are made up. We designed the ads to show how we work.';

export const medSpas: Industry = {
  href: '/med-spas',
  name: 'Med Spas',
  card: 'Injectables, facials, laser and the consults that lead to them.',
  art: 'water',
  metaDescription:
    'Facebook and Instagram ads for med spas in Wilmington, NC. Fill your calendar with consults for injectables, facials and laser.',
  headline: 'Ads that fill your consult calendar.',
  lead: 'We make and run Facebook and Instagram ads for med spas in the Wilmington area, built around the treatments you want to book more of.',
  problemTitle: 'People are curious. They are also nervous.',
  problem:
    'Someone thinking about their first treatment wants to know who is holding the needle, what it costs and whether they will be pressured. A discount does not answer any of that. We answer the questions first, then ask for the booking.',
  offersTitle: 'What we would advertise',
  offers: [
    {
      title: 'First-time consults',
      desc: 'A low-pressure first step for people who have never had a treatment.',
    },
    {
      title: 'Seasonal treatments',
      desc: 'Laser before summer, facials before events, timed to when people look.',
    },
    {
      title: 'Your providers',
      desc: 'People book a person. We put your injectors front and center.',
    },
    {
      title: 'New treatments',
      desc: 'Explain something new in one image and one sentence.',
    },
  ],
  claimsNote:
    'Health claims in ads have to be true and backed up. We ask you to confirm every one before it runs, and we do not use guaranteed outcomes or made-up reviews.',
  adsTitle: 'Sample ad concepts',
  adsNote: madeUp,
  ads: medSpaAds,
};

export const homeServices: Industry = {
  href: '/home-services',
  name: 'Home Services',
  card: 'HVAC, roofing and other trades that live on the next call.',
  art: 'roof',
  metaDescription:
    'Facebook and Instagram ads for HVAC and roofing companies in Wilmington, NC. Get more tune-ups, inspections and quote requests.',
  headline: 'Ads that get the next job on the schedule.',
  lead: 'We make and run Facebook and Instagram ads for HVAC companies, roofers and other trades in the Wilmington area.',
  problemTitle: 'Nobody thinks about their roof until it leaks.',
  problem:
    'By then they are calling whoever they remember. Ads before the heat and before storm season put your name in front of homeowners early, with a small first job that is easy to say yes to.',
  offersTitle: 'What we would advertise',
  offers: [
    {
      title: 'Tune-ups',
      desc: 'A fixed-price visit before summer or winter, while there is still time.',
    },
    {
      title: 'Inspections',
      desc: 'A simple first visit that shows homeowners what shape things are in.',
    },
    {
      title: 'Storm season',
      desc: 'Ads made ahead of time, ready to go live when the forecast turns.',
    },
    {
      title: 'Replacements',
      desc: 'Quote requests for bigger jobs, aimed at the neighborhoods you serve.',
    },
  ],
  adsTitle: 'Sample ad concepts',
  adsNote: madeUp,
  ads: homeServiceAds,
};

export const dental: Industry = {
  href: '/dental',
  name: 'Dental & Clinics',
  card: 'New patients for dental offices and local clinics.',
  art: 'smile',
  metaDescription:
    'Facebook and Instagram ads for dental offices and clinics in Wilmington, NC. Bring in more new patients.',
  headline: 'Ads that bring in new patients.',
  lead: 'We make and run Facebook and Instagram ads for dental offices and local clinics in the Wilmington area.',
  problemTitle: 'Most people already know they are overdue.',
  problem:
    'They do not need a lecture. They need to see a friendly office nearby, know roughly what to expect and have an easy way to book. That is the whole job of the ad.',
  offersTitle: 'What we would advertise',
  offers: [
    {
      title: 'New patient visits',
      desc: 'A clear first appointment, with what is included spelled out.',
    },
    {
      title: 'Cosmetic consults',
      desc: 'Whitening, aligners and veneers, starting with a conversation.',
    },
    {
      title: 'Family appointments',
      desc: 'Back-to-school and holiday breaks, when parents are booking.',
    },
    {
      title: 'Your team',
      desc: 'Show the people behind the mask before the first visit.',
    },
  ],
  adsTitle: 'Sample concepts from other industries',
  adsNote: `We don't have dental samples up yet, so here is our style for other local businesses. ${madeUp}`,
  ads: [medSpaAds[4], medSpaAds[3], homeServiceAds[0]],
};

export const industries = [medSpas, homeServices, dental];
