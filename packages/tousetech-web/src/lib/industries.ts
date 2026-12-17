import { homeServiceAds, medSpaAds, type Ad } from './ads';
import type { PhotoName } from './photos';

export type Industry = {
  href: string;
  name: string;
  card: string;
  cardPhoto: PhotoName;
  heroPhoto: PhotoName;
  storyPhoto: PhotoName;
  metaDescription: string;
  headline: string;
  lead: string;
  problemTitle: string;
  problem: string;
  offers: { title: string; desc: string; photo: PhotoName }[];
  claimsNote?: string;
  ads: Ad[];
};

export const medSpas: Industry = {
  href: '/med-spas',
  name: 'Med Spas',
  card: 'Injectables, facials, laser and the consults that lead to them.',
  cardPhoto: 'spaRoom',
  heroPhoto: 'spaSmile',
  storyPhoto: 'spaCare',
  metaDescription:
    'Facebook and Instagram ads for med spas. Fill your calendar with consults for injectables, facials and laser.',
  headline: 'Ads that fill your consult calendar.',
  lead: 'We make and run Facebook and Instagram ads for med spas, built around the treatments you want to book more of.',
  problemTitle: 'People are curious. They are also nervous.',
  problem:
    'Someone thinking about their first treatment wants to know who is holding the needle, what it costs and whether they will be pressured. A discount does not answer any of that. We answer the questions first, then ask for the booking.',
  offers: [
    {
      title: 'First-time consults',
      desc: 'A low-pressure first step for people who have never had a treatment.',
      photo: 'consult',
    },
    {
      title: 'Seasonal treatments',
      desc: 'Laser before summer, facials before events, timed to when people look.',
      photo: 'seasonal',
    },
    {
      title: 'Your providers',
      desc: 'People book a person. We put your injectors front and center.',
      photo: 'provider',
    },
    {
      title: 'New treatments',
      desc: 'Explain something new in one image and one sentence.',
      photo: 'serum',
    },
  ],
  claimsNote:
    'Health claims in ads have to be true and backed up. We ask you to confirm every one before it runs, and we do not use guaranteed outcomes or made-up reviews.',
  ads: medSpaAds,
};

export const homeServices: Industry = {
  href: '/home-services',
  name: 'Home Services',
  card: 'HVAC, roofing and other trades that live on the next call.',
  cardPhoto: 'ladder',
  heroPhoto: 'roofers',
  storyPhoto: 'family',
  metaDescription:
    'Facebook and Instagram ads for HVAC and roofing companies. Get more tune-ups, inspections and quote requests.',
  headline: 'Ads that get the next job on the schedule.',
  lead: 'We make and run Facebook and Instagram ads for HVAC companies, roofers and other trades.',
  problemTitle: 'Nobody thinks about their roof until it leaks.',
  problem:
    'By then they are calling whoever they remember. Ads before the heat and before storm season put your name in front of homeowners early, with a small first job that is easy to say yes to.',
  offers: [
    {
      title: 'Tune-ups',
      desc: 'A fixed-price visit before summer or winter, while there is still time.',
      photo: 'wiring',
    },
    {
      title: 'Inspections',
      desc: 'A simple first visit that shows homeowners what shape things are in.',
      photo: 'inspection',
    },
    {
      title: 'Storm season',
      desc: 'Ads made ahead of time, ready to go live when the forecast turns.',
      photo: 'clouds',
    },
    {
      title: 'Replacements',
      desc: 'Quote requests for bigger jobs, aimed at the neighborhoods you serve.',
      photo: 'newRoof',
    },
  ],
  ads: homeServiceAds,
};

export const industries = [medSpas, homeServices];
