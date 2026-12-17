// School projects SBI has installed in London and the Home Counties.
// Facts come only from SBI's own portfolio pages on sbiproducts.co.uk
// (checked 17 December 2026). Install dates are not published there, so none
// are given. Copy is written fresh for this site, never copied.

export type Area = 'london' | 'kent' | 'surrey';
export type Use = 'playground' | 'walkway' | 'classroom' | 'dining' | 'awning';

export interface Project {
  slug: string;
  school: string;
  town: string;
  borough: string;
  postcode: string;
  area: Area;
  product: string;
  uses: Use[];
  title: string;
  summary: string;
  body: string[];
  specs: [string, string][];
  photoPrefix: string;
  /** Gallery order by photo number (the hero, -1, always leads). Weak detail shots go last. */
  galleryOrder?: number[];
  source: string;
}

export const projects: Project[] = [
  {
    slug: 'parish-church-junior-school-croydon',
    school: 'Parish Church (CE) Junior School',
    town: 'Croydon', borough: 'Croydon', postcode: 'CR0', area: 'surrey',
    product: 'Polycarbonate school canopies',
    uses: ['playground', 'dining', 'walkway'],
    title: 'Three long canopies for a Croydon junior school',
    summary: 'Three canopies of 30.5m, 23.9m and 11.5m, each 4m deep, with opal polycarbonate roofs and white frames.',
    body: [
      'Parish Church (CE) Junior School wanted more of its grounds usable whatever the weather. SBI supplied and installed canopies in three lengths, 30.5m, 23.9m and 11.5m, all with a 4m projection.',
      'Each canopy has a 35mm structured polycarbonate roof in opal, which softens direct sun and keeps the space under it bright. The aluminium frames, posts and integral gutters are powder coated white, with marine-grade stainless steel fixings. The photos show picnic tables set out under the cover, so the space works for lunch and outdoor activities as well as play.',
    ],
    specs: [
      ['Sizes', '30.5m × 4m, 23.9m × 4m and 11.5m × 4m'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
      ['Fixings', '316 marine-grade stainless steel'],
    ],
    photoPrefix: 'school-canopy-croydon-surrey-parish-church-ce-junior-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-croydon-surrey-2/',
  },
  {
    slug: 'primary-school-streatham',
    school: 'A primary school in Streatham',
    town: 'Streatham', borough: 'Lambeth', postcode: 'SW16', area: 'london',
    product: 'Simplicity 16 canopy',
    uses: ['playground', 'classroom'],
    title: 'A second canopy for a Streatham primary school',
    summary: 'A Simplicity 16 canopy in anthracite grey, the school\u2019s second canopy from SBI.',
    body: [
      'This Streatham primary school came back to SBI for its second canopy, to give pupils more covered space for outdoor learning and play.',
      'SBI fitted a Simplicity 16 canopy with a 16mm structured polycarbonate roof, which lets daylight through while cutting glare. The aluminium frame is powder coated in RAL 7016 anthracite grey to suit the school buildings. It is fixed to the wall on brackets, with reinforced post bases on deep concrete foundations and integrated guttering.',
    ],
    specs: [
      ['System', 'Simplicity 16, wall mounted'],
      ['Roof', '16mm structured polycarbonate'],
      ['Frame', 'Aluminium, RAL 7016 anthracite grey'],
      ['Foundations', 'Reinforced post bases on deep concrete footings'],
    ],
    photoPrefix: 'school-canopy-streatham-london',
    galleryOrder: [4, 3, 2],
    source: 'https://sbiproducts.co.uk/p/premium-school-canopy-installation-in-streatham-london/',
  },
  {
    slug: 'horton-kirby-primary-school-dartford',
    school: 'Horton Kirby Primary School',
    town: 'Dartford', borough: 'Dartford', postcode: 'DA4', area: 'kent',
    product: 'Polycarbonate school canopy',
    uses: ['playground', 'classroom'],
    title: 'A 20m canopy along a Dartford primary school',
    summary: 'A 20m by 5m canopy with an opal polycarbonate roof and white frame.',
    body: [
      'Horton Kirby Primary School, near Dartford, wanted a covered outdoor space for its pupils. SBI supplied and installed a 20m wide canopy with a 5m projection along the front of a classroom block.',
      'The roof is 35mm structured polycarbonate in opal, on an aluminium frame powder coated white. Pupils and staff can now use the space through the year, out of the rain and the strongest sun.',
    ],
    specs: [
      ['Size', '20m wide × 5m projection'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
    ],
    photoPrefix: 'school-canopy-dartford-kent-horton-kirby-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-dartford-kent/',
  },
  {
    slug: 'spring-park-primary-school-croydon',
    school: 'Spring Park Primary School',
    town: 'Croydon', borough: 'Croydon', postcode: 'CR0', area: 'surrey',
    product: 'Free-standing school canopy',
    uses: ['playground', 'classroom'],
    title: 'A 24.6m free-standing canopy in Croydon',
    summary: 'A free-standing canopy 24.6m wide and 4m deep, with an opal polycarbonate roof.',
    body: [
      'Spring Park Primary School asked SBI for a large covered area for its pupils. The answer was a free-standing canopy 24.6m wide with a 4m projection.',
      'Being free-standing, it carries its own weight on posts rather than fixing to the building. The 35mm structured polycarbonate roof is opal, and the aluminium frame, posts and gutters are powder coated white.',
    ],
    specs: [
      ['Size', '24.6m wide × 4m projection'],
      ['Type', 'Free-standing'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
    ],
    photoPrefix: 'school-canopy-croydon-surrey-spring-park-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-croydon-surrey/',
  },
  {
    slug: 'new-city-primary-school-newham',
    school: 'New City Primary School',
    town: 'Plaistow', borough: 'Newham', postcode: 'E13', area: 'london',
    product: 'Polycarbonate school canopy',
    uses: ['playground'],
    title: 'A 22m playground canopy in Newham',
    summary: 'A 22.1m by 3m canopy along the playground, with an opal roof and white frame.',
    body: [
      'New City Primary School in Newham wanted pupils to be able to use the playground edge in any weather. SBI supplied and installed a canopy 22.1m wide with a 3m projection.',
      'It has a 35mm structured polycarbonate roof in opal and an aluminium frame powder coated white, with marine-grade stainless steel fixings.',
    ],
    specs: [
      ['Size', '22.1m wide × 3m projection'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
    ],
    photoPrefix: 'school-canopy-newham-london-new-city-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-newham-london/',
  },
  {
    slug: 'st-james-primary-school-tunbridge-wells',
    school: 'St James\u2019 Church of England Primary School',
    town: 'Tunbridge Wells', borough: 'Tunbridge Wells', postcode: 'TN2', area: 'kent',
    product: 'Simplicity 16 canopy',
    uses: ['classroom', 'playground'],
    title: 'A free-standing outdoor classroom canopy in Tunbridge Wells',
    summary: 'A free-standing Simplicity 16 canopy, 20m by 3m, beside the infant play area.',
    body: [
      'St James\u2019 Church of England Primary School in Tunbridge Wells wanted a usable outdoor space for its pupils. SBI installed a free-standing Simplicity 16 canopy, 20m wide with a 3m projection.',
      'The 16mm structured polycarbonate roof is opal, and the aluminium frame is powder coated white. The photos show it sheltering a play and learning area, with picnic benches and planters underneath.',
    ],
    specs: [
      ['System', 'Simplicity 16, free-standing'],
      ['Size', '20m wide × 3m projection'],
      ['Roof', '16mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
    ],
    photoPrefix: 'school-canopy-tunbridge-wells-kent-st-james-church-of-england-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-tunbridge-wells-kent/',
  },
  {
    slug: 'christ-church-primary-school-forest-hill',
    school: 'Christ Church Primary School',
    town: 'Forest Hill', borough: 'Lewisham', postcode: 'SE23', area: 'london',
    product: 'Simplicity 16 canopies',
    uses: ['walkway', 'playground'],
    title: 'Linked canopies and a covered route in Forest Hill',
    summary: 'Several bespoke canopies, including a covered route across the playground.',
    body: [
      'Christ Church Primary School in Forest Hill needed cover in more than one place, so SBI designed and installed several bespoke canopies as one scheme.',
      'They use a 16mm structured polycarbonate roof in opal on aluminium frames powder coated white. The photos show a canopy along the building and a separate covered run across the playground, giving pupils a dry route between areas.',
    ],
    specs: [
      ['Scheme', 'Several bespoke canopies'],
      ['Roof', '16mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
    ],
    photoPrefix: 'school-canopy-forest-hill-london-christ-church-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-forest-hill-london/',
  },
  {
    slug: 'noel-park-primary-school-haringey',
    school: 'Noel Park Primary School',
    town: 'Wood Green', borough: 'Haringey', postcode: 'N22', area: 'london',
    product: 'Simplicity 16 canopies',
    uses: ['walkway', 'playground'],
    title: 'Black-framed canopies at a Haringey primary school',
    summary: 'Several bespoke canopies with jet black frames, including cover over a school entrance.',
    body: [
      'Noel Park Primary School in Haringey asked for covered outdoor space in several places. SBI installed a set of bespoke canopies.',
      'The frames are powder coated in jet black (RAL 9005) with 16mm opal polycarbonate roofs. The photos show one canopy running past the main entrance, with padded post protectors at child height.',
    ],
    specs: [
      ['Scheme', 'Several bespoke canopies'],
      ['Roof', '16mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, RAL 9005 jet black'],
    ],
    photoPrefix: 'school-canopy-haringey-london-noel-park-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-haringey-london/',
  },
  {
    slug: 'townsend-primary-school-walworth',
    school: 'Townsend Primary School',
    town: 'Walworth', borough: 'Southwark', postcode: 'SE17', area: 'london',
    product: 'Polycarbonate school canopy',
    uses: ['classroom', 'playground'],
    title: 'A 13.5m canopy over an early years area in Walworth',
    summary: 'A 13.5m by 3.9m canopy with an opal roof, sheltering an outdoor play and learning area.',
    body: [
      'Townsend Primary School in Walworth wanted its outdoor area usable all year. SBI supplied and installed a canopy 13.5m wide with a 3.9m projection.',
      'The roof is 35mm structured polycarbonate in opal and the aluminium frame is powder coated white. The photos show it over a soft-surfaced area outside the classrooms.',
    ],
    specs: [
      ['Size', '13.5m wide × 3.9m projection'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
    ],
    photoPrefix: 'school-canopy-walworth-london-townsend-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-walworth-london/',
  },
  {
    slug: 'james-wolfe-primary-school-greenwich',
    school: 'James Wolfe Primary School',
    town: 'Greenwich', borough: 'Greenwich', postcode: 'SE10', area: 'london',
    product: 'Polycarbonate school canopy',
    uses: ['playground'],
    title: 'A navy-framed canopy in Greenwich',
    summary: 'A 10m by 4.3m canopy with a navy blue frame and opal roof.',
    body: [
      'James Wolfe Primary School in Greenwich asked SBI for a covered area for its pupils. SBI installed a canopy 10m wide with a 4.3m projection.',
      'The aluminium frame is powder coated navy blue to match the school, under a 35mm structured polycarbonate roof in opal.',
    ],
    specs: [
      ['Size', '10m wide × 4.3m projection'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated navy blue'],
    ],
    photoPrefix: 'school-canopy-greenwich-london-james-wolfe-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-greenwich-london/',
  },
  {
    slug: 'st-dominics-catholic-primary-school-hackney',
    school: 'St Dominic\u2019s Catholic Primary School',
    town: 'Homerton', borough: 'Hackney', postcode: 'E9', area: 'london',
    product: 'Free-standing apex canopy',
    uses: ['playground', 'classroom'],
    title: 'A free-standing apex canopy in Hackney',
    summary: 'A free-standing, back-to-back apex canopy 6m long over a play area.',
    body: [
      'St Dominic\u2019s Catholic Primary School in Hackney wanted shelter in the middle of a play area, away from the buildings. SBI installed a free-standing apex canopy: two 3m roof slopes back to back, 6m long.',
      'The roof is 35mm structured polycarbonate in opal on a white aluminium frame. The photos show the posts wrapped in brightly coloured padding.',
    ],
    specs: [
      ['Type', 'Free-standing apex (back to back)'],
      ['Size', '2 × 3m wide, 6m long'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
    ],
    photoPrefix: 'school-canopy-hackney-london-st-dominics-catholic-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-hackney-london/',
  },
  {
    slug: 'hollydale-primary-school-nunhead',
    school: 'Hollydale Primary School',
    town: 'Nunhead', borough: 'Southwark', postcode: 'SE15', area: 'london',
    product: 'Polycarbonate school canopy',
    uses: ['walkway', 'playground'],
    title: 'A forest green canopy along a Nunhead school',
    summary: 'A 13m by 1.95m canopy with a forest green frame, running along the building.',
    body: [
      'Hollydale Primary School in Nunhead wanted a covered strip along one of its buildings. SBI installed a canopy 13m wide with a 1.95m projection.',
      'The frame is powder coated forest green (RAL 6005), under a 35mm structured polycarbonate roof in opal.',
    ],
    specs: [
      ['Size', '13m wide × 1.95m projection'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, RAL 6005 forest green'],
    ],
    photoPrefix: 'school-canopy-nunhead-london-hollydale-primary-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-nunhead-london/',
  },
  {
    slug: 'city-of-london-academy-southwark',
    school: 'City of London Academy Southwark',
    town: 'Bermondsey', borough: 'Southwark', postcode: 'SE1', area: 'london',
    product: 'Simplicity 16 veranda',
    uses: ['walkway'],
    title: 'A clear-roofed veranda at a Southwark academy',
    summary: 'A 12m by 2.5m Simplicity 16 veranda in anthracite grey, with safety post pads.',
    body: [
      'City of London Academy Southwark wanted a sheltered area along one of its buildings for students and staff. SBI installed a Simplicity 16 veranda, 12m by 2.5m.',
      'It has a clear 16mm polycarbonate roof and an anthracite grey (RAL 7016) frame. SBI also fitted safety pads to the posts, so the area is safer at break and social times.',
    ],
    specs: [
      ['System', 'Simplicity 16'],
      ['Size', '12m × 2.5m'],
      ['Roof', '16mm polycarbonate, clear'],
      ['Frame', 'Aluminium, RAL 7016 anthracite grey'],
      ['Extras', 'Safety post pads'],
    ],
    photoPrefix: 'school-veranda-southwark-london-city-of-london-academy-bermondsey',
    source: 'https://sbiproducts.co.uk/p/school-veranda-in-southwark-london/',
  },
  {
    slug: 'st-marys-primary-school-swanley',
    school: 'St Mary\u2019s Primary School',
    town: 'Swanley', borough: 'Sevenoaks', postcode: 'BR8', area: 'kent',
    product: 'Polycarbonate school canopies',
    uses: ['playground', 'walkway'],
    title: 'Bespoke canopies for a Swanley primary school',
    summary: 'Canopies in several bespoke sizes, with opal roofs and white frames.',
    body: [
      'St Mary\u2019s Primary School in Swanley wanted covered outdoor space for its pupils. SBI supplied and installed canopies in several bespoke sizes to suit the site.',
      'All have 35mm structured polycarbonate roofs in opal and aluminium frames powder coated white.',
    ],
    specs: [
      ['Sizes', 'Several, made to measure'],
      ['Roof', '35mm structured polycarbonate, opal'],
      ['Frame', 'Aluminium, powder coated white'],
    ],
    photoPrefix: 'school-canopy-swanley-kent-st-marys-primary-school',
    galleryOrder: [4, 5, 6, 2, 3],
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-swanley-kent/',
  },
  {
    slug: 'st-barnabas-pre-school-sutton',
    school: 'St Barnabas Pre-school',
    town: 'Sutton', borough: 'Sutton', postcode: 'SM1', area: 'surrey',
    product: 'Polycarbonate canopy',
    uses: ['classroom'],
    title: 'A canopy for a Sutton pre-school',
    summary: 'A canopy giving a pre-school a covered outdoor area outside its hall.',
    body: [
      'St Barnabas Pre-school meets at St Barnabas Hall in Sutton and wanted a covered outdoor space for its children. SBI supplied and installed a polycarbonate canopy against the hall.',
      'The photos show a white frame and translucent roof sheltering the area outside the doors, so the children can play outside in most weather.',
    ],
    specs: [
      ['Roof', 'Structured polycarbonate'],
      ['Frame', 'Aluminium, white'],
    ],
    photoPrefix: 'school-canopy-sutton-surrey-st-barnabas-pre-school',
    source: 'https://sbiproducts.co.uk/p/school-canopy-in-sutton-surrey/',
  },
  {
    slug: 'perry-mount-primary-school-forest-hill',
    school: 'Perry Mount Primary School',
    town: 'Forest Hill', borough: 'Lewisham', postcode: 'SE23', area: 'london',
    product: 'weinor K2000 awning',
    uses: ['awning', 'dining'],
    title: 'A 7m cassette awning over outdoor seating in Forest Hill',
    summary: 'A 7m by 3.5m weinor K2000 cassette awning in blue, over picnic tables.',
    body: [
      'Perry Mount Primary School in Forest Hill wanted shade over an outdoor seating area. SBI supplied and installed a weinor K2000 full cassette awning, 7m wide with a 3.5m projection.',
      'It has three commercial-strength arms with built-in wind locking, mounted on four bespoke steel brackets. The acrylic cover is solid blue and denim blue with a matching 200mm scalloped valance, on a white frame. When the awning is closed the fabric is stored inside the cassette.',
    ],
    specs: [
      ['Product', 'weinor K2000 full cassette awning'],
      ['Size', '7m wide × 3.5m projection'],
      ['Cover', 'Acrylic, solid blue and denim blue, scalloped valance'],
      ['Frame', 'Powder coated white, 3 wind-locking arms'],
    ],
    photoPrefix: 'weinor-school-awning-forest-hill-london-perry-mount-primary-school',
    source: 'https://sbiproducts.co.uk/p/weinor-school-awning-in-forest-hill-london/',
  },
  {
    slug: 'st-alfege-with-st-peters-primary-school-greenwich',
    school: 'St Alfege with St Peter\u2019s C of E Primary School',
    town: 'Greenwich', borough: 'Greenwich', postcode: 'SE10', area: 'london',
    product: 'weinor i2000 awning',
    uses: ['awning', 'playground'],
    title: 'An electric awning on an existing steel frame in Greenwich',
    summary: 'An 8.64m weinor awning built on site in two halves, with motor and wind sensor.',
    body: [
      'St Alfege with St Peter\u2019s C of E Primary School in Greenwich wanted shade over part of its playground. SBI supplied and installed a weinor i2000 full cassette awning, 8.64m wide with a 2.5m projection, built on site in two halves.',
      'The awning is bolted to the school\u2019s existing steel structure using treated, painted timber mounting boards. It is electric, with a wireless wall switch, a remote control and a safety wind sensor, and has a green and cream striped acrylic cover.',
    ],
    specs: [
      ['Product', 'weinor i2000 full cassette awning'],
      ['Size', '8.64m wide × 2.5m projection'],
      ['Operation', 'Electric, wall switch, remote and wind sensor'],
      ['Cover', 'Acrylic, green and cream stripes'],
    ],
    photoPrefix: 'weinor-school-awning-greenwich-london-st-alfege-with-st-peters-c-of-e-primary-school',
    source: 'https://sbiproducts.co.uk/p/weinor-school-awning-in-greenwich-london/',
  },
  {
    slug: 'dalmain-primary-school-forest-hill',
    school: 'Dalmain Primary School',
    town: 'Forest Hill', borough: 'Lewisham', postcode: 'SE23', area: 'london',
    product: 'markilux 1600 awnings',
    uses: ['awning', 'classroom'],
    title: 'Five colourful awnings along a Forest Hill school',
    summary: 'Five markilux 1600 awnings, each 6.5m by 3.5m, with remote control and wind sensors.',
    body: [
      'Dalmain Primary School in Forest Hill wanted shade along the front of its classrooms. SBI supplied and installed five markilux 1600 semi-cassette awnings, each 6.5m wide with a 3.5m projection.',
      'They have white frames on face-fixed brackets and run on remote control and wireless wall switches, with a safety wind sensor. Each awning has a different bright cover colour.',
    ],
    specs: [
      ['Product', '5 × markilux 1600 semi-cassette awnings'],
      ['Size', '6.5m wide × 3.5m projection each'],
      ['Operation', 'Remote control, wall switches, wind sensor'],
      ['Frame', 'White'],
    ],
    photoPrefix: 'markilux-school-awning-forest-hill-london-dalmain-primary-school',
    source: 'https://sbiproducts.co.uk/p/markilux-school-awning-in-forest-hill-london/',
  },
  {
    slug: 'william-davis-primary-school-bethnal-green',
    school: 'William Davis Primary School',
    town: 'Bethnal Green', borough: 'Tower Hamlets', postcode: 'E2', area: 'london',
    product: 'weinor i2000 awning',
    uses: ['awning'],
    title: 'A bright cassette awning in Bethnal Green',
    summary: 'A weinor i2000 full cassette commercial awning with a bright yellow cover.',
    body: [
      'William Davis Primary School in Bethnal Green wanted a shaded outdoor space for its pupils. SBI supplied and installed a weinor i2000 full cassette commercial awning.',
      'The bright cover was chosen to fit the school\u2019s colours. When it is closed, the fabric and arms retract fully into the cassette, out of the weather.',
    ],
    specs: [
      ['Product', 'weinor i2000 full cassette awning'],
      ['Cover', 'Acrylic, bright yellow'],
    ],
    photoPrefix: 'weinor-school-awning-bethnal-green-london-william-davis-primary-school',
    source: 'https://sbiproducts.co.uk/p/weinor-school-awning-in-bethnal-green-london/',
  },
  {
    slug: 'rachel-mcmillan-nursery-school-deptford',
    school: 'Rachel McMillan Nursery School and Children\u2019s Centre',
    town: 'Deptford', borough: 'Lewisham', postcode: 'SE8', area: 'london',
    product: 'Dutch canopies',
    uses: ['awning'],
    title: 'Five Dutch canopies shading nursery windows in Deptford',
    summary: 'Five made-to-measure Dutch canopies in red and white stripes over classroom windows.',
    body: [
      'Rachel McMillan Nursery School and Children\u2019s Centre in Deptford wanted to keep its rooms cooler and cut glare. SBI supplied and installed five commercial Dutch canopies, each made to fit its window.',
      'They have white powder coated aluminium frames and red and white striped acrylic covers, and open and close with a pulley and cord.',
    ],
    specs: [
      ['Product', '5 × Dutch canopies'],
      ['Size', 'Made to fit each window'],
      ['Cover', 'Acrylic, red and white stripes'],
      ['Operation', 'Pulley and cord'],
    ],
    photoPrefix: 'school-dutch-canopy-deptford-london-rachel-mcmillan-nursery-school-and-childrens-centre',
    source: 'https://sbiproducts.co.uk/p/school-dutch-canopy-in-deptford-london/',
  },
];

export const areaInfo: Record<Area, { name: string; href: string }> = {
  london: { name: 'London', href: '/areas/london/' },
  kent: { name: 'Kent', href: '/areas/kent/' },
  surrey: { name: 'Surrey', href: '/areas/surrey/' },
};

export const byUse = (u: Use) => projects.filter((p) => p.uses.includes(u));
export const byArea = (a: Area) => projects.filter((p) => p.area === a);
export const bySlug = (s: string) => projects.find((p) => p.slug === s)!;
