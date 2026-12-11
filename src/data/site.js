// Single source of truth for site-wide facts and repeated content.
// Rendered into the static HTML at build time by the plugin in vite.config.js,
// so the shipped pages are plain HTML (no client-side rendering).

export const SITE = {
  name: 'CG Powertech, Inc.',
  // Used for absolute share-preview URLs. Update if the site moves to a custom domain.
  siteUrl: 'https://cg-powertech.vercel.app',
  short: 'CG Powertech',
  // Homepage says "Over 29 Years", About says "over 28 years" — confirm with the owner.
  years: 29,
  phone: '973-628-0777',
  phoneHref: 'tel:+19736280777',
  fax: '973-628-0990',
  email: 'sales@cgpowertech.com',
  address: ['CG Powertech Inc.', 'PO Box 368', 'Pequannock, NJ 07440'],
};

export const SERVICE_LINES = [
  {
    id: 'capital',
    num: '01',
    title: 'Capital Equipment',
    href: '/capital-equipment.html',
    icon: 'exchanger',
    image: '/img/stock/cooling-towers',
    body: 'Capital equipment for the electric generation industry: heat recovery steam generators (HRSGs), feedwater heaters, heat exchangers, deaerators, industrial fans, stacks, emission control systems and cooling towers.',
    tags: ['HRSGs', 'Feedwater heaters', 'Deaerators', 'Cooling towers'],
  },
  {
    id: 'flow',
    num: '02',
    title: 'Flow Control Components & Instrumentation',
    href: '/valves-expansion-joints-steam-traps.html',
    icon: 'valve',
    image: '/img/stock/handwheel',
    body: 'Specialty valves, control valves and instrumentation used in conjunction with all capital equipment products and balance-of-plant operation.',
    tags: ['Specialty valves', 'Control valves', 'Instrumentation'],
  },
  {
    id: 'repair',
    num: '03',
    title: 'Repair & Reconditioning Services',
    href: '/services.html',
    icon: 'wrench',
    image: '/img/stock/welding',
    body: 'Repair and reconditioning of all types of gate, globe, check and control valves, as well as all safety, safety relief, relief and multiport relief valves.',
    tags: ['Gate / globe / check', 'Safety relief', 'Multiport relief'],
  },
  {
    id: 'outage',
    num: '04',
    title: 'Complete Outage & Aftermarket Support',
    href: '/services.html',
    icon: 'outage',
    image: '/img/stock/valves-piping',
    body: 'Labor, engineering, consulting and aftermarket support for extended outages — plus hole watch, fire watch and confined space extraction. OEM spare parts for the power, industrial, institutional, pharmaceutical and chemical industries, with reverse engineering available on client approval.',
    tags: ['Outage labor', 'Hole & fire watch', 'Confined space', 'OEM spares'],
  },
  {
    id: 'thermal',
    num: '05',
    title: 'Thermal Transfer & Movement',
    href: '/valves-expansion-joints-steam-traps.html',
    icon: 'bellows',
    image: '/img/stock/tube-sheet',
    body: 'Metal and rubber expansion joints, non-metallic flue gas joints, ball joints, and struts and snubbers for every type of thermal and seismic movement.',
    tags: ['Expansion joints', 'Flue gas joints', 'Struts & snubbers'],
  },
];

// Customer list from the About page (spelling corrected), grouped for the filter.
export const CUSTOMERS = [
  ['AES', 'generation'],
  ['Babcock Power, Inc.', 'oem'],
  ['Brooklyn Navy Yard', 'institutional'],
  ['Burns & Roe / Power Engineers', 'oem'],
  ['Caithness Energy', 'generation'],
  ['CBI', 'oem'],
  ['Circor / Leslie Controls', 'oem'],
  ['Consolidated Edison', 'generation'],
  ['Covanta Energy', 'environmental'],
  ['Doosan Heavy Industries', 'oem'],
  ['Dynegy Northeast Generation', 'generation'],
  ['Foster Wheeler', 'oem'],
  ['General Electric', 'oem'],
  ['LS Power', 'generation'],
  ['Memorial Sloan Kettering', 'institutional'],
  ['Merck Pharmaceuticals', 'institutional'],
  ['MH Power', 'oem'],
  ['NAES', 'generation'],
  ['National Grid', 'generation'],
  ['New York Power Authority', 'generation'],
  ['NRG', 'generation'],
  ['Pfizer', 'institutional'],
  ['PSE&G', 'generation'],
  ['Sapphire Energy', 'environmental'],
  ['Siemens', 'oem'],
  ['SNC-Lavalin', 'oem'],
  ['TransCanada', 'generation'],
  ['USPowerGen', 'generation'],
  ['Veolia Environmental Services', 'environmental'],
  ['Wheelabrator', 'environmental'],
];

export const CUSTOMER_GROUPS = {
  generation: 'Utilities & Generation',
  oem: 'OEMs, EPCs & Engineers',
  institutional: 'Institutional & Pharma',
  environmental: 'Environmental & Energy',
};

export const TEAM = [
  { name: 'Richard Gorczynski', role: 'Sales Engineer', group: 'Sales Engineers' },
  { name: 'Ed Yost', role: 'Sales Engineer', group: 'Sales Engineers' },
  { name: 'Robert Mondelli', role: 'Sales / Service', group: 'Inside Sales' },
  { name: 'Robert Krzastek', role: 'Service Manager', group: 'Inside Sales' },
  { name: 'Lori Whitzell', role: 'Accounts / Inside Sales', group: 'Inside Sales' },
];
