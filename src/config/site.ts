export const SITE = {
  name: 'desigrs.com',
  host: 'desigrs.com',
  url: 'https://desigrs.com',
  title: 'desigrs.com | The Premium Domain for Designers',
  description:
    'desigrs.com is the flagship premium domain for design brands, studios, platforms, and creative tooling. Short, brandable, and available for acquisition.',
  email: 'sales@desertrich.com',
  askingPrice: 15000,
  askingPriceLabel: '$15,000',
  locale: 'en_US',
  publishedDate: '2026-08-13',
  googleSiteVerification: '',
} as const;

export const HERO_IMAGE = '/hero.jpg';
export const OG_IMAGE = `${SITE.url}/og.svg`;

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent(
  'desigrs.com Domain Acquisition Inquiry',
)}&body=${encodeURIComponent(
  'Hello,\n\nI am interested in acquiring desigrs.com.\n\nIntended use:\nBudget range:\nTimeline:\n\nThank you.',
)}`;
