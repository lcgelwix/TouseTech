// Every photo is from Unsplash and free for commercial use under
// https://unsplash.com/license (downloaded December 17, 2026).
// To swap one, replace its file in public/photos and update the line here.
export const photos = {
  // Sum Sum, https://unsplash.com/photos/Vx71zsOqtSU
  firstVisit: {
    src: '/photos/firstVisit.webp',
    alt: 'Smiling woman checking her skin in a hand mirror',
  },
  // Zulfugar Karimov, https://unsplash.com/photos/ZEStZ2VgfJc
  lips: {
    src: '/photos/lips.webp',
    alt: 'Close-up of a woman’s lips in profile against a blue sky',
  },
  // Alef Morais, https://unsplash.com/photos/3iE5Ef6q5ZM
  beach: {
    src: '/photos/beach.webp',
    alt: 'Woman laughing on the beach at sunset',
  },
  // kimia kazemi, https://unsplash.com/photos/RbIcMsh0NSk
  facial: {
    src: '/photos/facial.webp',
    alt: 'Facial mask being brushed onto a client’s skin',
  },
  // Nate Johnston, https://unsplash.com/photos/fNSPSQAH1mQ
  injector: {
    src: '/photos/injector.webp',
    alt: 'Smiling provider in a white coat',
  },
  // Joel Muniz, https://unsplash.com/photos/L5sEqpQukJI
  acRepair: {
    src: '/photos/acRepair.webp',
    alt: 'Technician repairing an outdoor air conditioning unit',
  },
  // Arturo De la Rivera, https://unsplash.com/photos/OfdrtyAxwcU
  storm: {
    src: '/photos/storm.webp',
    alt: 'Storm clouds gathering over a house',
  },
  // Content Pixie, https://unsplash.com/photos/WdJ4WnLxyDs
  spaLogo: { src: '/photos/spaLogo.webp', alt: '' },
  // Erik Mclean, https://unsplash.com/photos/vcSgtEae0o8
  hvacLogo: { src: '/photos/hvacLogo.webp', alt: '' },
  // Raze Solar, https://unsplash.com/photos/RGkNFjRPyO0
  roofLogo: { src: '/photos/roofLogo.webp', alt: '' },
  // Andreas Andreas Conrad, https://unsplash.com/photos/oEuI9peQY6w
  spaRoom: {
    src: '/photos/spaRoom.webp',
    alt: 'Bright spa treatment room with a sea view',
  },
  // Raze Solar, https://unsplash.com/photos/eFOkg4ZMiBs
  roofers: {
    src: '/photos/roofers.webp',
    alt: 'Roofer in a safety harness working on a shingle roof',
  },
  // Nolan Manning, https://unsplash.com/photos/Ll9YOG20UFI
  spaSmile: {
    src: '/photos/spaSmile.webp',
    alt: 'Smiling woman with healthy, natural skin',
  },
  // kimia kazemi, https://unsplash.com/photos/u93nTfWqR9w
  spaCare: {
    src: '/photos/spaCare.webp',
    alt: 'Esthetician giving a client a facial',
  },
  // Zohair Mirza, https://unsplash.com/photos/-1l0iZaM8ms
  ladder: {
    src: '/photos/ladder.webp',
    alt: 'Roofer standing on a brick house beside a ladder',
  },
  // Vitaly Gariev, https://unsplash.com/photos/hXKqWugt0-A
  family: {
    src: '/photos/family.webp',
    alt: 'Mother and son relaxing on the sofa at home',
  },
  // Alexander Mass, https://unsplash.com/photos/qV0uZSffBb4
  consult: {
    src: '/photos/consult.webp',
    alt: 'Provider sitting down with a client for a consultation',
  },
  // Graca Assane, https://unsplash.com/photos/B5PePsccOLc
  seasonal: {
    src: '/photos/seasonal.webp',
    alt: 'Woman walking through the waves in summer',
  },
  // Alexander Mass, https://unsplash.com/photos/PVVflwvbaIk
  provider: {
    src: '/photos/provider.webp',
    alt: 'Provider in white greeting a client',
  },
  // Kate Glotova, https://unsplash.com/photos/ZkZkWq8cxHo
  serum: {
    src: '/photos/serum.webp',
    alt: 'Dropper of clear serum on a blue background',
  },
  // Joel Muniz, https://unsplash.com/photos/8RbiLgfqoqQ
  wiring: {
    src: '/photos/wiring.webp',
    alt: 'Technician connecting copper lines on an AC unit',
  },
  // Zohair Mirza, https://unsplash.com/photos/GXITWKvgm-k
  inspection: {
    src: '/photos/inspection.webp',
    alt: 'Worker checking the edge of a shingle roof',
  },
  // Peter Robbins, https://unsplash.com/photos/8whEpio29X4
  clouds: {
    src: '/photos/clouds.webp',
    alt: 'Dark clouds over a row of houses',
  },
  // Raze Solar, https://unsplash.com/photos/RGkNFjRPyO0
  newRoof: {
    src: '/photos/newRoof.webp',
    alt: 'Two roofers laying new shingles',
  },
  // Lauren Mancke, https://unsplash.com/photos/aOC7TSLb1o8
  desk: {
    src: '/photos/desk.webp',
    alt: 'Laptop, coffee and notepad on a desk',
  },
  // Artem Beliaikin, https://unsplash.com/photos/0wyy5mAj1-o
  scrolling: {
    src: '/photos/scrolling.webp',
    alt: 'Person scrolling on a phone outdoors',
  },
  // Tracy Adams, https://unsplash.com/photos/ljrQbQoOqhk
  snowHouse: {
    src: '/photos/snowHouse.webp',
    alt: 'White house covered in snow',
  },
  // Sam Jotham Sutharson, https://unsplash.com/photos/gSvCiyLnCeU
  acUnit: {
    src: '/photos/acUnit.webp',
    alt: 'Outdoor air conditioner unit in the rain',
  },
  // Jon Sailer, https://unsplash.com/photos/fYwPrfAQcMo
  gutters: {
    src: '/photos/gutters.webp',
    alt: 'Roof gutter filled with dry leaves',
  },
} as const;

export type PhotoName = keyof typeof photos;
