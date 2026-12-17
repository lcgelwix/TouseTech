import type { ArtName } from '../components/AdArt';

export type Ad = {
  id: string;
  brand: string;
  /** Profile picture stand-in. */
  initials: string;
  brandColor: string;
  headline: string;
  caption: string;
  cta: string;
  /** Drawn background, used until `image` is set. */
  art: ArtName;
  /** Text color on top of the visual. */
  ink: string;
  headlineAt: 'top' | 'bottom';
  font: 'spa' | 'trade';
  /**
   * To use a real picture, put a square file in public/ads and set e.g.
   * image: { src: '/ads/first-visit.webp', alt: 'Treatment room' }
   */
  image?: { src: string; alt: string };
};

const spa = {
  brand: 'Lumière Aesthetics',
  initials: 'LA',
  brandColor: '#2c6e73',
  font: 'spa',
} as const;

// Every business here is made up. These are concepts, not client work.
export const medSpaAds: Ad[] = [
  {
    ...spa,
    id: 'first-visit',
    headline: 'Your first wrinkle relaxer visit, done right.',
    caption:
      'Natural results from licensed injectors. New clients save $50 this month.',
    cta: 'Book Consult',
    art: 'contour',
    ink: '#4a2620',
    headlineAt: 'top',
  },
  {
    ...spa,
    id: 'lip-flip',
    headline: 'Lip flip > lip filler?',
    caption:
      "Subtle, quick, and done in 15 minutes. See if it's right for you.",
    cta: 'Learn More',
    art: 'lips',
    ink: '#5c1220',
    headlineAt: 'top',
  },
  {
    ...spa,
    id: 'summer-skin',
    headline: 'Summer skin starts now.',
    caption:
      'Laser hair removal packages for Wilmington. Fewer razors, more beach days.',
    cta: 'Get Pricing',
    art: 'beach',
    ink: '#4b1a10',
    headlineAt: 'top',
  },
  {
    ...spa,
    id: 'glow-up',
    headline: 'The 30-minute glow-up.',
    caption: 'Hydrating facial for clear, refreshed skin with zero downtime.',
    cta: 'Book Now',
    art: 'water',
    ink: '#0b3540',
    headlineAt: 'bottom',
  },
  {
    ...spa,
    id: 'meet-your-injector',
    headline: 'Meet your injector.',
    caption:
      'Free consults with our nurse injector. Ask anything, no pressure.',
    cta: 'Book Free Consult',
    art: 'portrait',
    ink: '#26371f',
    headlineAt: 'top',
  },
];

export const homeServiceAds: Ad[] = [
  {
    id: 'ac-tune-up',
    brand: 'Northfield Heating & Air',
    initials: 'NH',
    brandColor: '#0c2f66',
    headline: 'AC acting up before summer?',
    caption:
      '$89 tune-up for Wilmington homes. Catch problems before they get expensive.',
    cta: 'Book Tune-Up',
    art: 'airflow',
    ink: '#ffffff',
    headlineAt: 'bottom',
    font: 'trade',
  },
  {
    id: 'storm-season',
    brand: 'Summit Ridge Roofing',
    initials: 'SR',
    brandColor: '#8a3a26',
    headline: 'Storm season is coming.',
    caption:
      'Free roof inspection with photos of everything we find. No pressure.',
    cta: 'Get Free Inspection',
    art: 'roof',
    ink: '#ffffff',
    headlineAt: 'top',
    font: 'trade',
  },
];
