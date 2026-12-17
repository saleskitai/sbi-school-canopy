import { site } from '../data/site';

const areaServed = [
  { '@type': 'City', name: 'London' },
  ...['Surrey', 'Kent', 'Essex', 'Hertfordshire', 'Buckinghamshire', 'Berkshire'].map((name) => ({
    '@type': 'AdministrativeArea', name,
  })),
];

export const orgSchema = {
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${site.url}/#business`,
  name: 'SBI School Canopies',
  legalName: 'SBI Ltd',
  alternateName: 'Sun Blinds Installations',
  url: `${site.url}/`,
  logo: `${site.url}/sbi-logo.png`,
  image: `${site.url}/sbi-logo.png`,
  telephone: site.phoneIntl,
  email: site.email,
  foundingDate: site.founded,
  description: 'SBI designs, supplies and installs school canopies, covered walkways and school awnings across London and the Home Counties.',
  areaServed,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  sameAs: [
    site.mainSite,
    'https://www.facebook.com/SBIVerandas/',
    'https://www.linkedin.com/company/sbi-ltd-products/',
    'https://www.instagram.com/sbiproductsltd',
    'https://www.youtube.com/channel/UC7L8lsHL2a2sc3vhEcSBWJw',
  ],
};

export function serviceSchema(name: string, description: string, path: string) {
  return {
    '@type': 'Service',
    name,
    description,
    serviceType: name,
    url: new URL(path, site.url).href,
    provider: { '@id': `${site.url}/#business` },
    areaServed,
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
