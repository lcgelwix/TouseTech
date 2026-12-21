import type { PhotoName } from './photos';

export type Ad = {
  id: string;
  brand: string;
  /** Small profile picture beside the brand name. */
  logo: PhotoName;
  headline: string;
  caption: string;
  cta: string;
  photo: PhotoName;
  headlineAt: 'top' | 'bottom';
};

const spa = { brand: 'Lumière Aesthetics', logo: 'spaLogo' } as const;

// Concept ads for made-up businesses, shown with a "Concept" badge.
export const medSpaAds: Ad[] = [
  {
    ...spa,
    id: 'first-visit',
    headline: 'Your first wrinkle relaxer visit, done right.',
    caption:
      'Natural results from licensed injectors. New clients save $50 this month.',
    cta: 'Book Consult',
    photo: 'firstVisit',
    headlineAt: 'bottom',
  },
  {
    ...spa,
    id: 'lip-flip',
    headline: 'Lip flip > lip filler?',
    caption:
      "Subtle, quick, and done in 15 minutes. See if it's right for you.",
    cta: 'Learn More',
    photo: 'lips',
    headlineAt: 'top',
  },
  {
    ...spa,
    id: 'summer-skin',
    headline: 'Summer skin starts now.',
    caption: 'Laser hair removal packages. Fewer razors, more beach days.',
    cta: 'Get Pricing',
    photo: 'beach',
    headlineAt: 'top',
  },
  {
    ...spa,
    id: 'glow-up',
    headline: 'The 30-minute glow-up.',
    caption: 'Hydrating facial for clear, refreshed skin with zero downtime.',
    cta: 'Book Now',
    photo: 'facial',
    headlineAt: 'bottom',
  },
  {
    ...spa,
    id: 'meet-your-injector',
    headline: 'Meet your injector.',
    caption:
      'Free consults with our nurse injector. Ask anything, no pressure.',
    cta: 'Book Free Consult',
    photo: 'injector',
    headlineAt: 'bottom',
  },
];

const hvac = { brand: 'Northfield Heating & Air', logo: 'hvacLogo' } as const;
const roof = { brand: 'Summit Ridge Roofing', logo: 'roofLogo' } as const;

export const homeServiceAds: Ad[] = [
  {
    ...hvac,
    id: 'ac-tune-up',
    headline: 'AC acting up before summer?',
    caption: '$89 tune-up. Catch problems before they get expensive.',
    cta: 'Book Tune-Up',
    photo: 'acRepair',
    headlineAt: 'bottom',
  },
  {
    ...roof,
    id: 'storm-season',
    headline: 'Storm season is coming.',
    caption:
      'Free roof inspection with photos of everything we find. No pressure.',
    cta: 'Get Free Inspection',
    photo: 'storm',
    headlineAt: 'bottom',
  },
  {
    ...hvac,
    id: 'furnace-check',
    headline: 'Is your furnace ready for the first cold night?',
    caption:
      'Furnace safety check before winter. Pick a time that works for you.',
    cta: 'Book Check',
    photo: 'snowHouse',
    headlineAt: 'top',
  },
  {
    ...roof,
    id: 'gutters',
    headline: 'Clogged gutters can lead to roof leaks.',
    caption: 'Gutter cleaning and a quick roof check in one visit.',
    cta: 'Book Cleaning',
    photo: 'gutters',
    headlineAt: 'bottom',
  },
  {
    ...hvac,
    id: 'ac-replacement',
    headline: 'Is your AC over 10 years old?',
    caption: 'Free written replacement quote. No pressure, no surprise fees.',
    cta: 'Get Free Quote',
    photo: 'acUnit',
    headlineAt: 'top',
  },
];

/** Alternates the two industries so the hero feed shows both evenly. */
export const allAds = medSpaAds.flatMap((ad, i) => [ad, homeServiceAds[i]]);

/** The hero phone shows the ads the home page's sample section doesn't (it shows the first 3 of each). */
export const heroAds = allAds.filter(
  (ad) =>
    !medSpaAds.slice(0, 3).includes(ad) &&
    !homeServiceAds.slice(0, 3).includes(ad),
);
