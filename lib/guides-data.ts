// Take-home PDF guides (public/guides). Each one is a rebuilt spec sheet a
// reader can download and read at home. Listed on the Water 101 hub, on the
// service pages in `services`, and in articles that feature those systems.

export interface Guide {
  slug: string;
  title: string;
  description: string;
  file: string; // path under public/
  pages: number;
  services: string[]; // services-data.ts slugs this guide belongs to
}

export const guides: Guide[] = [
  {
    slug: 'filter-tech-water-aio',
    title: 'Filter Tech Water AIO®',
    description:
      'How the AIO removes iron, sulfur, and manganese with air, how it compares to the AIO Ozone, the cutaway diagram, and specifications.',
    file: '/guides/filter-tech-water-aio.pdf',
    pages: 4,
    services: ['iron-removal'],
  },
  {
    slug: 'filter-tech-carbon-series',
    title: 'Carbon Series',
    description:
      'What catalytic carbon removes, how the C Series backwashes itself, and the specifications.',
    file: '/guides/filter-tech-carbon-series.pdf',
    pages: 3,
    services: ['whole-house-filtration'],
  },
  {
    slug: 'filter-tech-nc-series',
    title: 'NC Series Neutralizing Filter',
    description:
      'Why low pH water corrodes plumbing, how calcite and Corosex raise it, a cutaway of the tank, and the specifications.',
    file: '/guides/filter-tech-nc-series.pdf',
    pages: 4,
    services: ['acid-neutralizers'],
  },
  {
    slug: 'filter-tech-residential-water-softeners',
    title: 'Residential Water Softeners',
    description:
      'What soft water does in each room of the house, a cutaway of the softener and brine tank, and the specifications.',
    file: '/guides/filter-tech-residential-water-softeners.pdf',
    pages: 4,
    services: ['water-softeners'],
  },
  {
    slug: 'filter-tech-softpac',
    title: 'SoftPAC',
    description:
      'How SoftPAC media turns hardness into tiny crystals that rinse away, plus its operating conditions and limitations.',
    file: '/guides/filter-tech-softpac.pdf',
    pages: 3,
    services: ['water-softeners'],
  },
  // Manufacturer products: Filter Tech overviews with the factual specs and a
  // credit to the maker. The manufacturers' own wording is not reproduced.
  {
    slug: 'guide-aqua-flo-platinum-reverse-osmosis',
    title: 'Aqua Flo Platinum Reverse Osmosis',
    description:
      'How reverse osmosis works, the four cartridges in this system, and the specifications from Canature WaterGroup.',
    file: '/guides/guide-aqua-flo-platinum-reverse-osmosis.pdf',
    pages: 2,
    services: ['reverse-osmosis'],
  },
  {
    slug: 'guide-filtersorb-sp3',
    title: 'FilterSorb® SP3',
    description:
      'How FilterSorb SP3 prevents scale without salt, where it fits, and the specifications from Watch Water.',
    file: '/guides/guide-filtersorb-sp3.pdf',
    pages: 2,
    services: ['water-softeners'],
  },
  {
    slug: 'guide-viqua-uv-systems',
    title: 'VIQUA UV Systems',
    description:
      'How UV disinfection works, what the three flow ratings mean, and the model specifications from VIQUA.',
    file: '/guides/guide-viqua-uv-systems.pdf',
    pages: 2,
    services: ['uv-lights'],
  },
];

export function guidesForService(slug: string): Guide[] {
  return guides.filter((g) => g.services.includes(slug));
}

// Filename offered when the reader downloads, e.g. "Filter Tech Water AIO.pdf".
export function downloadName(guide: Guide): string {
  return `${guide.title.replace(/[®™]/g, '').trim()}.pdf`;
}
