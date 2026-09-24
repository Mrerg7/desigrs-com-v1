export const SITE = {
  domain: 'desigrs.com',
  name: 'desigrs.com',
  url: 'https://desigrs.com',
  tagline: 'Short brandable .com domain for sale',
  description:
    'desigrs.com is a short, brandable .com domain for sale — ideal for a design studio, agency or SaaS brand. Make an offer; secure Escrow.com transfer in days.',
  ogImage: 'https://desigrs.com/og-image.jpg',
  logoImage: 'https://desigrs.com/favicon.png',
  contactEmail: 'sales@desertrich.com',
};

export interface FAQ {
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    question: 'Is desigrs.com for sale?',
    answer:
      'Yes. desigrs.com is listed for sale and is available to acquire now. Email sales@desertrich.com with your offer and you will receive a reply, usually within one business day.',
  },
  {
    question: 'How much does desigrs.com cost?',
    answer:
      'desigrs.com is offered at a fair market price by enquiry. Serious, funded offers are considered, and every enquiry receives a firm price in writing rather than a vague range.',
  },
  {
    question: 'How do I buy desigrs.com?',
    answer:
      'Send your offer by email, agree the price, then pay securely through Escrow.com. Once funds clear, the domain is pushed to your registrar — most purchases complete in one to three business days.',
  },
  {
    question: 'Is buying desigrs.com safe?',
    answer:
      'Yes. Every sale is completed through Escrow.com, so your payment stays protected until the domain has been transferred into your account. You also receive a signed bill of sale with the transfer.',
  },
  {
    question: 'How long does the domain transfer take?',
    answer:
      'Transfers usually finish in one to three business days. If you already control the receiving registrar, the change can be immediate after funds clear.',
  },
  {
    question: 'What can I build on desigrs.com?',
    answer:
      'desigrs.com is a natural fit for a design agency, studio, portfolio, marketplace or design-focused software product. It is seven letters, easy to spell, and reads as “designers” — so it is memorable in conversation and strong for direct type-in traffic.',
  },
];

export function generateWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    inLanguage: 'en',
    publisher: { '@id': `${SITE.url}/#organization` },
  };
}

export function generateOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: `${SITE.domain} — premium domain name offered for sale by its owner.`,
    email: SITE.contactEmail,
    logo: {
      '@type': 'ImageObject',
      url: SITE.logoImage,
      width: 512,
      height: 512,
    },
    image: SITE.ogImage,
  };
}

export function generateWebPageSchema(opts: { name: string; description: string; url: string }) {
  return {
    '@type': 'WebPage',
    '@id': `${opts.url}#webpage`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: SITE.ogImage,
      width: 1200,
      height: 630,
    },
  };
}

export function generateFAQSchema(faqs: readonly FAQ[] = FAQS) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateDomainOfferSchema() {
  return {
    '@type': 'Product',
    '@id': `${SITE.url}/#offer`,
    name: `${SITE.domain} — Premium Domain Name`,
    category: 'Domain Name',
    description:
      'Short, brandable seven-letter .com domain name available for acquisition. Suited to a design studio, creative agency, portfolio, marketplace or design software brand.',
    url: `${SITE.url}/`,
    image: SITE.ogImage,
    brand: {
      '@type': 'Brand',
      name: SITE.domain,
    },
    offers: {
      '@type': 'Offer',
      url: `${SITE.url}/#inquire`,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': `${SITE.url}/#organization` },
    },
  };
}
