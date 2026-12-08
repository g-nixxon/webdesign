export const site = {
  name: 'Filter Tech Inc.',
  shortName: 'Filter Tech',
  tagline: "Know What You're Drinking Before You Drink It.",
  description:
    'Free in-home water sampling and custom filtration systems for Georgia, North Carolina, South Carolina, Alabama, and North Florida. Filter Tech Inc. since 2010, 30+ years in the water filtration trade.',
  // The www host is the one Vercel serves; the bare domain 308s to it, so
  // canonical tags, the sitemap, and JSON-LD should all point here.
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.filtertechinc.com',
  phone: '+17704871066',
  phoneDisplay: '(770) 487-1066',
  email: 'filtertechinc@gmail.com',
  address: {
    // Street address and ZIP intentionally omitted — HQ is at a private
    // residence. City + region are kept for local SEO context only.
    city: 'Hogansville',
    region: 'GA',
    country: 'US',
  },
  hours: 'Mon–Fri 8:00 AM – 5:00 PM',
  serviceArea: ['Georgia', 'Alabama', 'North Carolina', 'Florida'],
  social: {
    facebook: 'https://www.facebook.com/filtertechinc',
    google: 'https://g.page/filtertechinc',
  },
};

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/water-101', label: 'Water 101' },
  { href: '/service-area', label: 'Service Area' },
  { href: '/contact', label: 'Contact' },
];

// The three service categories. Drives the homepage grid, the services hub,
// the footer, and the sitemap. Each category lists the slugs of its systems
// (keys in services-data.ts), in display order. Water Testing and Financing
// still live in services-data.ts and their URLs resolve, but they're not
// listed under any category.
export interface ServiceCategory {
  id: string; // anchor on /services, e.g. /services#whole-house
  eyebrow: string; // where the water gets treated
  title: string;
  blurb: string; // short, for homepage and footer cards
  intro: string; // longer, for the services hub
  image?: { src: string; alt: string; caption?: string };
  systems: string[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'whole-house',
    eyebrow: 'Every faucet in the home',
    title: 'Whole-House Filtration',
    blurb:
      'Cleaner water at every faucet, shower, and appliance, at the point water enters your home.',
    intro:
      'A whole-house water filter system treats water on the main line, before it reaches any faucet. Depending on what your test shows, that can be one system or several working together. Iron, hardness, low pH, bacteria, and chlorine each call for a different tool.',
    image: {
      src: '/images/system-whole-house.jpg',
      alt: 'A Filter Tech whole-house install in a customer garage: an iron filter, a water softener with its salt tank, a sediment filter, and a UV light',
      caption: 'Several whole-house systems working together in one garage',
    },
    systems: [
      'whole-house-filtration',
      'iron-removal',
      'water-softeners',
      'acid-neutralizers',
      'uv-lights',
    ],
  },
  {
    id: 'reverse-osmosis',
    eyebrow: 'At the kitchen sink',
    title: 'Reverse Osmosis',
    blurb:
      'One of our most popular drinking water systems. The same filtration hospitals, labs, and bottling plants rely on, right at your kitchen sink.',
    intro:
      'A reverse osmosis water system is the deepest filtration we install for drinking and cooking water. It sits under the kitchen sink and runs to its own faucet.',
    image: {
      src: '/images/system-ro.jpg',
      alt: 'A Filter Tech reverse osmosis system installed under a kitchen sink',
      caption: 'Reverse osmosis under a customer’s kitchen sink',
    },
    systems: ['reverse-osmosis'],
  },
  {
    id: 'alkaline-hydrogen',
    eyebrow: 'At the kitchen sink',
    title: 'Alkaline-Hydrogen Drinking Water',
    blurb:
      'Filtered, ionized water enriched with molecular hydrogen, the Delphi H2 by AlkaViva, installed at your kitchen sink for daily antioxidant-rich drinking water.',
    intro:
      'Filtered drinking water that also raises the pH and adds dissolved molecular hydrogen, delivered from a dedicated faucet at the kitchen sink.',
    image: {
      src: '/images/delphi-h2.jpg',
      alt: 'The Delphi H2 by AlkaViva installed in a customer kitchen cabinet',
      caption: 'The Delphi H2 by AlkaViva',
    },
    systems: ['hydrogen-systems'],
  },
];

// Every listed system slug, in category order. Used by the sitemap.
export const listedServiceSlugs = serviceCategories.flatMap((c) => c.systems);

export function categoryForService(slug: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.systems.includes(slug));
}

// The original three top-level entries, one per category, each pointing at
// its lead page. Same slugs, titles, and blurbs as before the categories
// existed, so the homepage grid and footer keep linking to the same pages.
export const services = serviceCategories.map((c) => ({
  slug: c.systems[0],
  title: c.title,
  blurb: c.blurb,
}));
