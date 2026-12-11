// Manufacturers and service partners CG Powertech represents.
// Copy is reused from cgpowertech.com (typos corrected, lightly tightened).
// `plate: 'dark'` = logo artwork is light and needs a dark plate.

const L = (f) => `/img/partners/${f}.png`;

export const CAPITAL = [
  {
    name: 'ACME Engineering', logo: L('acme-logo'), url: 'https://www.acmeprod.com/',
    body: 'Automatic scraper-strainers for intake, process and effluent filtration.',
    specs: ['Scraper-strainers', 'Intake · process · effluent'],
  },
  {
    name: 'Atlas Industrial', logo: L('atlaslogo'), url: 'http://atlasindustrial.com/',
    body: 'Shell & tube heat exchangers for the process industries, including pharmaceutical, petroleum/petrochemical and sanitary applications.',
    specs: ['Shell & tube', 'Pharma · petrochem · sanitary'],
  },
  {
    name: 'Bachmann Dampjoint', logo: L('logo-bachmann-1024x152-1'), url: 'https://www.bachmann.ca/en/',
    body: 'Efficient, custom-designed specialty gas-flow equipment for the most demanding industrial applications — a complete line of butterfly, louver, guillotine, tee, vane and poppet dampers. Serving power plants, SCR systems, metallurgical plants, incinerators, pulp & paper, chemical plants, and diesel and gas turbine exhaust systems.',
    specs: ['Dampers', 'SCR · turbine exhaust'],
  },
  {
    name: 'Cooling Towers', photo: '/img/brand/20160211-101910.webp',
    body: 'Cooling towers and parts that are custom built for your needs and resilient in cold weather. Counterflow and crossflow, film and splash fill, cell additions to existing towers, modular packaged towers, and replacement parts ready to order.',
    specs: ['Counterflow · crossflow', 'Film · splash fill', 'Modular packaged'],
  },
  {
    name: 'Diversified Heat Transfer', logo: L('dht-logo'), url: 'https://www.dhtnet.com/',
    body: 'High-alloy heat exchangers for sanitary, food, refinery, pharmaceutical and biotech applications, plus high-efficiency brazed and gasketed plate & frame exchangers for power generation, industrial and commercial facilities.',
    specs: ['High alloy', 'Plate & frame'],
  },
  {
    name: 'Indeck', logo: L('indeck-red-logo-3'), url: 'https://indeck.com/',
    body: 'Packaged and shop-assembled water tube and fire tube boilers, hot water heaters and chillers — available to rent, lease or purchase. Design, engineering and installation of HRSGs, waste heat boilers, generators, chillers and combustion control equipment.',
    specs: ['Boilers · HRSGs', 'Rent · lease · buy'],
  },
  {
    name: 'Kansas City Deaerator', logo: L('kcdeaer'), url: 'http://www.kansascitydeaerator.com/',
    body: 'Spray, tray and custom deaerators with associated accessories, pump packages and ancillary equipment.',
    specs: ['Spray · tray · custom'],
  },
  {
    name: 'Komax Systems', logo: L('komax-1024x142-1'), url: 'https://komax.com/',
    body: 'Static mixers, tank heaters, inline steam heaters, steam desuperheaters and Klean Wall sludge heat exchangers for power, petrochemical, pharmaceutical and pulp & paper — backed by 300+ combined years of fluids-mixing experience and over 100,000 installations worldwide.',
    specs: ['Static mixers', '100,000+ installs'],
  },
  {
    name: 'Nitech', logo: L('nitech-logo'), url: 'https://www.nitech-vac.com/',
    body: 'Custom-engineered vacuum systems: steam ejectors, liquid ring vacuum pumps and hybrid systems for power, chemical, pharmaceutical, food, steel and petroleum. Gas removal systems, deaerator ejectors, thermocompressors, condensers, turbine gland exhausters and waterbox priming — plus the exclusive source of OEM parts for Nitech and Worthington steam ejector systems.',
    specs: ['Steam ejectors', 'Worthington OEM parts'],
  },
  {
    name: 'Northern Blower', logo: L('logo-12pi'), url: 'https://www.northernblower.com/',
    body: 'Heavy-duty industrial fans and blowers for OEMs and end-users in petrochemical, power generation, pollution control, pulp & paper and other heavy industries.',
    specs: ['Industrial fans', 'Heavy duty'],
  },
  {
    name: 'SPX FLOW — APV', logo: L('spxflow-apv'), url: 'https://www.spxflow.com/',
    body: 'Engineered flow components, process equipment and turnkey systems to process, blend, meter and transport fluids — plus air and gas filtration and dehydration, and related aftermarket parts.',
    specs: ['Process equipment', 'Turnkey systems'],
  },
  {
    name: 'SPX Heat Transfer — Yuba / Ecolaire', logo: L('spx-ht-logo-r-rgb'), url: 'https://www.spxflow.com/',
    body: 'Yuba and Ecolaire products for the electric utility market: high/low pressure feedwater heaters, power plant and shell & tube exchangers, preheaters, steam generators, superheaters, reheaters, steam surface condensers, direct contact condensers, moisture separator reheaters, aftermarket parts and field service.',
    specs: ['Feedwater heaters', 'Surface condensers', 'MSRs'],
  },
];

export const VALVES = [
  {
    name: 'Accuseal', logo: L('accuseal-logo'), url: 'https://f-e-t.com/valve-solutions/accuseal/',
    body: 'Severe-service metal-seated ball valves for the toughest applications in power plants, refineries, chemical plants and paper mills. Optimized ball and seat geometry with Omni-lap 360 for tight shutoff and maximum valve life.',
    specs: ['½″–36″', 'Class 150–4500', 'Uni / bi-directional'],
  },
  {
    name: 'Adams Valves', logo: L('adams-blue'), url: 'https://adams-armaturen.de/wp/adams-usa/',
    body: 'Zero-leakage rotary tight-shutoff valves, automatic steam turbine check valves, and pump check & control valves.',
    specs: ['3″–144″', 'ANSI 150–2500', 'Zero leakage'],
  },
  {
    name: 'General Rubber', logo: L('general-rubber-logo'), url: 'https://general-rubber.com/',
    body: 'Non-metallic expansion joints in Teflon®, Viton, EPDM and other specialty materials — molded and Teflon-lined wide-arch, single and multiple arch, reducer, high-pressure/high-temperature and dismantling joints, spherical connectors, sleeve type, and duct type & composite belt expansion joints.',
    specs: ['Non-metallic', 'Hand-built', 'Duct & belt types'],
  },
  {
    name: 'Gestra', logo: L('gestra-logo-strapline'), url: 'https://www.gestra.com/global/en-GB/products/steam-traps',
    body: 'A comprehensive portfolio of steam products — from boiler controls and blowdown valves to steam traps and condensate return pumps — plus special equipment and vessels for heat recovery.',
    specs: ['Steam traps', 'Boiler controls', 'Heat recovery'],
  },
  {
    name: 'Goodwin International', logo: L('goodwin-international-ltd-logo-rgb-1024x250-1'), url: 'https://www.checkvalves.co.uk/',
    body: 'Dual plate check valves and non-lubricated plug valves in five body styles — wafer, flanged, solid lug, buttweld and hub end. Retainerless as standard, with a patented slim-plate design for better flow efficiency and superior metal-to-metal shutoff.',
    specs: ['Dual plate check', 'Retainerless'],
  },
  {
    name: 'Grayloc', logo: L('grayloc-logo'), url: 'https://www.oceaneering.com/grayloc-home/',
    body: 'Metal ring joint connectors and clamp connectors.',
    specs: ['Ring joint', 'Clamp connectors'],
  },
  {
    name: 'Hyspan', logo: L('midblue-hyspan-logo-large'), url: 'https://www.hyspan.com/', plate: 'dark',
    body: 'Expansion joints of all types — laminated bellows, round and rectangular low pressure, externally pressurized, braided pump connectors, packed joints, formed metal bellows, compensators and alignment guides. Metal bellows and hose assemblies for OEM, military-spec and scientific projects, and service parts for Anamet/Anaconda metal hose.',
    specs: ['Metal bellows', 'Hose assemblies'],
  },
  {
    name: 'R.G. Laurence', logo: L('laurence-logo'),
    body: 'Valves for combustion turbines and fuel oil shutdown systems, on/off valves, OEM replacement parts and gas turbine valves. UL and FM listed valves, and deluge valves for fire systems.',
    specs: ['UL / FM listed', 'Gas turbine'],
  },
  {
    name: 'Leslie Controls', logo: L('lesliecontrols-1'), url: 'http://www.lesliecontrols.com/',
    body: 'Valves for the power generation, industrial, marine and oil & gas markets for over a century — from regulators with 99% accuracy to zero-leakage severe-service control valves. Steam conditioning and desuperheater valves, pressure and temperature regulators, steam water heaters, and remanufacturing and repair.',
    specs: ['100+ years', '99% accuracy regulators'],
  },
  {
    name: 'RTK', logo: L('rtk-logo'), url: 'https://www.rtk.de/en-us/',
    body: 'Electrically actuated control valves and fail-closed bellows seal valves, plus level control devices, process controls and complete building management systems.',
    specs: ['Electric actuation', 'Bellows seal'],
  },
  {
    name: 'Schroedahl', logo: L('schroedahl-logo'), url: 'https://www.schroedahl.com/en',
    body: 'Pump protection (automatic recirculation) valves that protect pumps against overheating, cavitation and destruction. Dependable, low maintenance and self-contained — no electric or input signals required. Compatible with crude oil, LPG, process, booster, seawater-injection and fire fighting pumps.',
    specs: ['1″–12″+', 'Class 150–2500', 'Self-contained'],
  },
];

export const SERVICES = [
  {
    name: 'CFM / VR-TESCO — Global Field', logo: L('cfm-logo'), url: 'https://www.globalfield.net/',
    body: 'On-site field machining and welding, automated weld cladding, hard facing, corrosion-resistant overlays, piping replacement and pressure seal bore repairs. Complete outage support specializing in shaft & journal restoration, manual and semi-automatic MIG & TIG, full shop services and CNC turning.',
    specs: ['Field machining', 'Weld cladding', 'Bore repair'],
  },
  {
    name: 'Complete Hydraulic Works (CHW)', logo: L('chw-logo'),
    body: 'Hydraulic lifecycle services, machinery installation, troubleshooting and repair, preventive maintenance and machinery rehabilitation. Expert field service of hydraulic systems including electrical control circuits, plus design, manufacturing, installation and repair of all motion control systems — from turbine control systems and water control gates to presses, conveyors and material handling.',
    specs: ['Six Sigma', 'Avetta', 'ISN certified'],
  },
  {
    name: 'Innovative Energy', logo: L('innovative-energy-logo'), url: 'https://innovativeenergy.com/',
    body: 'Predictive and preventive maintenance — vibration analysis, oil sampling, infrared and motor testing, laser alignment, balancing, leak detection, airborne ultrasonics and UT/MT/PT testing. Mechanical engineering for failure analysis, system optimization, inspections, field engineering, and project & outage management.',
    specs: ['Vibration analysis', 'NDT: UT · MT · PT', 'Outage mgmt'],
  },
  {
    name: 'Kansas City Deaerator', logo: L('kcdeaer'), url: 'http://www.kansascitydeaerator.com/',
    body: 'Retrofit services and replacement parts for all deaerator manufacturers, with diagnostic and engineering support. Replacement OEM parts for Chicago Heater equipment, including obsolete designs.',
    specs: ['All DA makes', 'Obsolete parts'],
  },
  {
    name: 'SPX Heat Transfer — Yuba / Ecolaire', logo: L('spx-ht-logo-r-rgb'), url: 'https://www.spxflow.com/',
    body: 'Aftermarket parts and field service for feedwater heaters, surface condensers, heat exchangers, MSRs and more — including diagnostic and analytical studies on feedwater heaters, surface condensers and heat exchangers.',
    specs: ['Field service', 'Diagnostic studies'],
  },
  {
    name: 'SVI Industrial', logo: L('svi-industrial'),
    body: 'Valve modifications and repair, specialty machining, custom welding and fabrication, industrial masonry and engineered gas path solutions.',
    specs: ['Valve mods', 'Masonry', 'Gas path'],
  },
];

// Homepage marquee: one tile per unique manufacturer logo.
export const MARQUEE = [
  ...CAPITAL, ...VALVES, ...SERVICES,
  { name: 'Flowserve Gestra', logo: L('flowserve-gestra-rot') },
  { name: 'APV', logo: L('apv-300-rgb') },
]
  .filter((b) => b.logo)
  .filter((b, i, a) => a.findIndex((x) => x.logo === b.logo) === i)
  .filter((b) => !/gestra-logo-strapline|spxflow-apv/.test(b.logo));

export const COUNT = new Set(
  [...CAPITAL, ...VALVES, ...SERVICES].filter((b) => b.logo).map((b) => b.name.split(' —')[0])
).size;
