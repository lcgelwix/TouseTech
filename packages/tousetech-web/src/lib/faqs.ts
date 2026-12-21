// `home: true` also shows the question on the home page, in this order.
export const faqs = [
  {
    q: 'What does the AI actually do?',
    a: 'It helps us write and design more versions of each ad, faster. A person edits every one, and nothing runs until you approve it.',
  },
  {
    q: 'What does it cost?',
    a: 'Plans start at $500 a month. The budget you spend on Facebook and Instagram is separate, and we agree on it before launch.',
    home: true,
  },
  {
    q: 'Who pays the ad budget?',
    a: 'You do. The budget you spend on Facebook and Instagram is separate from our fee, and we agree on it before anything goes live.',
    home: true,
  },
  {
    q: 'Do I approve every ad?',
    a: 'Yes. A person edits every ad, and nothing runs until you approve it.',
    home: true,
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Plans run month to month. Cancel any time and you will not be billed again. The full policy is linked at the bottom of this page.',
    home: true,
  },
  {
    q: 'How many customers will I get?',
    a: 'We will not promise a number, because it depends on your offer, your budget and your area. Your weekly report shows exactly what came in.',
  },
  {
    q: 'Do I need my own photos?',
    a: 'They help, especially of your team and your space. If you do not have any, we can start with licensed stock photos.',
  },
  {
    q: 'Where do you work?',
    a: "We work with local businesses anywhere in the US. Book a free consult and we'll tell you if we're a good fit.",
  },
];

export const homeFaqs = faqs.filter((f) => f.home);
