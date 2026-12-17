// Single source for contact details, tracking IDs and the service area.
export const site = {
  name: 'SBI School Canopies',
  company: 'SBI Ltd',
  companyLong: 'SBI Ltd (Sun Blinds Installations)',
  companyNumber: '05388587',
  founded: '1998',
  url: 'https://sbischoolcanopy.co.uk',
  phone: '0800 074 2721',
  phoneHref: 'tel:+448000742721',
  phoneIntl: '+44 800 074 2721',
  email: 'sales@sbischoolcanopy.co.uk',
  hours: 'Open 24 hours, every day',
  reviewCount: '400+',
  mainSite: 'https://sbiproducts.co.uk/',
  // GA4 measurement ID. Leave as the placeholder until the new GA4 property
  // exists: while it starts with G-XXXX no analytics code loads at all.
  ga4Id: 'G-XXXXXXXXXX',
  areas: ['London', 'Surrey', 'Kent', 'Essex', 'Hertfordshire', 'Buckinghamshire', 'Berkshire'],
};

export const gaEnabled = !site.ga4Id.startsWith('G-XXXX');

export const nav = [
  { href: '/playground-canopies/', label: 'Canopy types' },
  { href: '/funding-school-canopies/', label: 'Funding & costs' },
  { href: '/case-studies/', label: 'School projects' },
  { href: '/areas/', label: 'Areas' },
  { href: '/about/', label: 'About' },
];

export const canopyTypes = [
  { href: '/playground-canopies/', name: 'Playground canopies', short: 'playground canopies', line: 'Shade and rain cover so break times and PE carry on outside.', photo: 'school-canopy-haringey-london-noel-park-primary-school-1.webp' },
  { href: '/covered-walkways/', name: 'Covered walkways', short: 'covered walkways', line: 'Dry routes between buildings, entrances and the dining hall.', photo: 'school-canopy-forest-hill-london-christ-church-primary-school-1.webp' },
  { href: '/outdoor-classroom-canopies/', name: 'Outdoor classrooms', short: 'outdoor classrooms', line: 'A sheltered teaching space for EYFS, nursery and outdoor lessons.', photo: 'school-canopy-tunbridge-wells-kent-st-james-church-of-england-primary-school-1.webp' },
  { href: '/dining-canopies/', name: 'Dining canopies', short: 'dining canopies', line: 'Covered outdoor seating to ease lunchtime pressure on the hall.', photo: 'school-canopy-croydon-surrey-parish-church-ce-junior-school-1.webp' },
  { href: '/school-awnings/', name: 'School awnings', short: 'school awnings', line: 'Retractable shade for classroom windows, nurseries and play areas.', photo: 'weinor-school-awning-forest-hill-london-perry-mount-primary-school-1.webp' },
];

export const buyingHelp = [
  { href: '/funding-school-canopies/', title: 'Funding a canopy', line: 'How schools pay for canopies: capital budgets, CIF bids, PTA fundraising and trust budgets.' },
  { href: '/school-canopy-costs/', title: 'What it costs', line: 'What drives the price of a school canopy, and how to get a fixed quote.' },
  { href: '/planning-permission-school-canopies/', title: 'Planning permission', line: 'When a school canopy may be permitted development, and what to check first.' },
  { href: '/installation-process/', title: 'Installation process', line: 'From free site survey to a holiday install, step by step.' },
];
