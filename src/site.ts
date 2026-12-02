import config from '../public/config.json';

export const EMAIL = config.email;
export const PHONE_DISPLAY = config.phoneDisplay;
export const PHONE_TEL = config.phoneTel;
/** Empty string means the contact page renders no Calendly embed. */
export const CALENDLY_URL = config.calendlyUrl.startsWith('https://')
  ? config.calendlyUrl
  : '';

export const SITE_URL = 'https://dotimellc.com';
export const LEGAL_NAME = 'Dotime LLC';
export const BRAND = 'DoTime';
export const POLICY_DATE = 'December 2, 2026';

export const ADDRESS_LINES = [
  '30 N Gould St Ste R',
  'Sheridan, WY 82801',
  'USA',
] as const;

export interface Plan {
  slug: string;
  name: string;
  price: number;
  propertiesLabel: string;
  propertiesDetail: string;
  hours: number;
  blurb: string;
}

export const PLANS: Plan[] = [
  {
    slug: 'starter',
    name: 'Starter',
    price: 570,
    propertiesLabel: 'Up to 35 properties',
    propertiesDetail: 'up to 35 properties',
    hours: 10,
    blurb: 'Daily operations support for a portfolio you still want close at hand.',
  },
  {
    slug: 'growth',
    name: 'Growth',
    price: 1000,
    propertiesLabel: 'Up to 50 properties',
    propertiesDetail: 'up to 50 properties',
    hours: 10,
    blurb: 'The same skilled daily coverage, with room for more homes.',
  },
  {
    slug: 'pro',
    name: 'Pro',
    price: 1700,
    propertiesLabel: 'Up to 100 properties',
    propertiesDetail: 'up to 100 properties',
    hours: 13,
    blurb: 'The longest daily coverage we offer, for a busier portfolio.',
  },
];

export interface ServiceItem {
  name: string;
  text: string;
}

export const SERVICES: ServiceItem[] = [
  {
    name: 'Guest communication & inbox management',
    text: 'Inbox support, questions, requests, and follow-through from check-in to checkout.',
  },
  {
    name: 'Reservations & calendar coordination',
    text: 'Coordinate bookings, schedule changes, and the details that keep stays on track.',
  },
  {
    name: 'Pricing & listing optimization',
    text: 'Support pricing and listing updates so your homes stay clear and current.',
  },
  {
    name: 'Owner updates & reports',
    text: 'Keep owners posted on the house, the bookings, and the work underway.',
  },
  {
    name: 'Maintenance & issue resolution',
    text: 'Follow a problem from the first report through the fix, under your direction.',
  },
  {
    name: 'Supplies & inventory tracking',
    text: 'Track what homes need and coordinate replenishment before the next stay.',
  },
  {
    name: 'Cleaner & vendor coordination',
    text: 'Keep cleaners, handymen, and other vendors in the loop so turns stay on schedule.',
  },
  {
    name: 'Reviews, claims & reputation management',
    text: 'Watch guest feedback, organize what a claim needs, and help with reviews and Airbnb claims.',
  },
];

export const CHECKS = [
  'You stay in the loop.',
  'We take care of everyday ops.',
  'Same care, same standards, with your guidance.',
  'More time for your life, family, and next big move.',
] as const;

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'What does DoTime do?',
    a: 'DoTime is the brand of Dotime LLC, a Wyoming limited liability company run by Dibya Chowdhury and Hurain, a husband-and-wife team. We do vacation rental property management support: guest communication and inbox management, reservations and calendar coordination, pricing and listing support, owner updates and reports, maintenance follow-up, supplies and inventory, cleaner and vendor coordination, and reviews, claims, and reputation. We also cover 30+ more day-to-day operations. We work in your tools, under your brand, and follow your directions.',
  },
  {
    q: 'Who is DoTime for?',
    a: 'DoTime is for vacation rental and Airbnb property managers who want skilled people on the daily work. Monthly plans cover up to 35, up to 50, or up to 100 properties. A larger portfolio can contact us for a custom quote.',
  },
  {
    q: 'Is DoTime a short-term rental virtual assistant?',
    a: 'Yes. Property managers use us as a short-term rental virtual assistant and as Airbnb co-host support for STR operations. The work is white-label. Guests, owners, and vendors still experience your brand, and you stay in charge.',
  },
  {
    q: 'What does white-label mean?',
    a: 'White-label means we are your shadow. We work under your name, inside the tools you already use, and by your directions. We do not put the DoTime name on your listings.',
  },
  {
    q: 'How much does DoTime cost?',
    a: 'Plans are a flat monthly fee in USD, billed by invoice. Starter is $570 USD per month for up to 35 properties. Growth is $1,000 USD per month for up to 50 properties. Pro is $1,700 USD per month for up to 100 properties. We do not take payment on this website. Portfolios over 100 properties are quoted before any invoice. The Pricing page lists coverage hours and the free trial.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. The trial is 30 days free, and no card is required. You commit to working together and you sign an NDA. After the trial, the plan you choose is billed monthly by invoice. You can stop during the trial.',
  },
  {
    q: 'What hours do you cover? Are you 24/7?',
    a: 'No. DoTime is not a 24/7 service. Starter and Growth include 10 hours of coverage a day. Pro includes 13 hours a day. The work is done by skilled people whose job is to protect the reputation you built.',
  },
  {
    q: 'Can I cancel any time?',
    a: 'Yes. There is no lock-in contract. You can end the service immediately, any time, by email or phone. Service stops when you say so, and we do not bill future months. The Refund & Cancellation Policy explains how the current month is handled.',
  },
  {
    q: 'How do refunds work?',
    a: 'Email hello@dotimellc.com or call +1 (307) 922-0995 and say you want to cancel. If a refund is due, we start it within 10 business days after we confirm by email, and we send it back by the same method you used to pay the invoice. Your bank can take more days to show the money. The Refund & Cancellation Policy is the full version.',
  },
  {
    q: 'What tools do you use?',
    a: 'We work in your tools. We do not move you onto a platform of ours. You tell us which inbox, calendar, and property tools you already use, and you decide what access we get.',
  },
  {
    q: 'How does onboarding work?',
    a: 'We talk about your portfolio, your busy hours, and the work you want to hand off. You sign an NDA. We learn your tools, your standards, and the way you like things said. Then we handle the agreed daily work and keep you in the loop. The first 30 days are free. Paid work starts only after that agreement.',
  },
  {
    q: 'Do you help with Airbnb claims?',
    a: 'Yes. Reviews, claims, and reputation management are part of the work. Across client portfolios we have won $16,000+ in Airbnb claims, and the largest single claim was $9,000. Those numbers are past results for those stays. We do not promise a future rating or a future claim result.',
  },
  {
    q: 'How do I start?',
    a: 'Call +1 (307) 922-0995, email hello@dotimellc.com, or send the contact form with your name and how many properties you have. The form does not ask for a card or a bank account. Sending it does not start billing.',
  },
  {
    q: 'How does billing work?',
    a: 'Billing is monthly, in USD, by invoice. There is no online checkout on this website and no card or bank fields. Service continues month to month until you cancel. If you cancel, we do not invoice future months.',
  },
  {
    q: 'Who will I work with?',
    a: 'Dibya Chowdhury and Hurain, a husband-and-wife team. They run Dotime LLC. The brand is DoTime. You stay the decision maker. We shadow you and follow your directions.',
  },
];

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/about/', label: 'About' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const POLICIES = [
  { href: '/privacy/', label: 'Privacy Policy' },
  { href: '/terms/', label: 'Terms and Conditions' },
  { href: '/refund/', label: 'Refund & Cancellation Policy' },
] as const;

export function href(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (path === '/' || path === '') return base;
  return base + path.replace(/^\//, '');
}

export function currentPath(pathname: string): string {
  const base = import.meta.env.BASE_URL || '/';
  let p = pathname || '/';
  if (base !== '/' && p.startsWith(base)) {
    p = p.slice(base.length - 1);
  }
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

export function money(amount: number): string {
  return `$${amount.toLocaleString('en-US')} USD`;
}

export function jsonScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function organization() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: LEGAL_NAME,
    legalName: LEGAL_NAME,
    alternateName: ['DoTime', 'Do Time', 'Dotime', 'DoTime LLC'],
    url: `${SITE_URL}/`,
    email: EMAIL,
    telephone: '+1-307-922-0995',
    image: `${SITE_URL}/og.png`,
    logo: `${SITE_URL}/logo.png`,
    slogan: "You take care of the big picture. We've got your back.",
    description:
      'White-label operations support for vacation rental and Airbnb property managers. DoTime works remotely in the client’s tools, under the client’s brand and directions.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '30 N Gould St Ste R',
      addressLocality: 'Sheridan',
      addressRegion: 'WY',
      postalCode: '82801',
      addressCountry: 'US',
    },
    founders: [
      { '@type': 'Person', name: 'Dibya Chowdhury' },
      { '@type': 'Person', name: 'Hurain' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+1-307-922-0995',
        email: EMAIL,
        contactType: 'customer support',
        availableLanguage: ['English'],
      },
    ],
  };
}

function offers() {
  return PLANS.map((plan) => ({
    '@type': 'Service',
    '@id': `${SITE_URL}/pricing/#${plan.slug}`,
    name: `${plan.name} vacation rental operations support`,
    serviceType: 'Short-term rental operations support',
    url: `${SITE_URL}/pricing/`,
    description: `${plan.blurb} Flat monthly fee for ${plan.propertiesDetail}, with ${plan.hours} hours of coverage a day. Billed monthly by invoice in USD. Not a 24/7 service.`,
    provider: { '@id': `${SITE_URL}/#organization` },
    offers: {
      '@type': 'Offer',
      name: `${plan.name} monthly plan`,
      price: String(plan.price),
      priceCurrency: 'USD',
      url: `${SITE_URL}/pricing/#${plan.slug}`,
      description: `${plan.price} USD per month, billed by invoice. ${plan.propertiesLabel}. ${plan.hours} hours a day. Not 24/7.`,
    },
  }));
}

function faqPage() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/faq/#faq`,
    url: `${SITE_URL}/faq/`,
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function pageGraph(options: { offers?: boolean; faq?: boolean } = {}) {
  const graph: Record<string, unknown>[] = [organization()];
  if (options.offers) graph.push(...offers());
  if (options.faq) graph.push(faqPage());
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
