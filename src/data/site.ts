// Single source of truth for company details (from the client's "Website Data" sheet).

export const company = {
  name: 'Smart Ultra Communications',
  legalName: 'Smart Ultra Communications (Pvt) Ltd',
  short: 'SUC',
  tagline: 'Radio, networking & security solutions across Pakistan',
  address: 'Car Chowk, Bostan Road, Chaklala Scheme 3, Rawalpindi',
  city: 'Rawalpindi, Pakistan',
  phones: [
    { label: '0333-6932661', link: '+923336932661', whatsapp: true },
    { label: '0312-6454966', link: '+923126454966', whatsapp: true },
    { label: '0322-1106061', link: '+923221106061', whatsapp: false },
  ],
  offices: ['Rawalpindi (Head Office)', 'Karachi', 'Lahore', 'Peshawar', 'Quetta', 'Sahiwal'],
  hours: 'Monday to Saturday, 9:00 AM – 6:00 PM',
};

export const primaryPhone = company.phones[0];
export const whatsappNumber = '923336932661';

export const waLink = (text = 'Assalam o Alaikum, I would like to ask about your services.') =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

export type Service = {
  slug: string;
  icon: string;
  title: string;
  short: string;
  body: string;
  points: string[];
  brands: string[];
};

export const services: Service[] = [
  {
    slug: 'vhf-uhf',
    icon: 'radio',
    title: 'VHF & UHF Solutions',
    short: 'Two-way handheld, mobile and base radios with repeaters for clear field communication.',
    body: 'We supply and set up VHF and UHF radio systems for teams that must stay connected on duty: handheld sets, vehicle radios, base stations and repeaters that stretch coverage across a city, a highway or a remote site.',
    points: ['Handheld, mobile & base stations', 'Repeater & coverage planning', 'Analog and digital (DMR) radios', 'Programming and frequency setup'],
    brands: ['Motorola', 'Kenwood', 'Hytera', 'Icom', 'Vertex', 'Baofeng', 'TYT', 'HQT'],
  },
  {
    slug: 'hf',
    icon: 'tower',
    title: 'HF Solutions',
    short: 'Long-range HF radio links for remote areas where there is no mobile signal.',
    body: 'HF radio reaches hundreds of kilometres without towers or mobile networks. We provide HF transceivers, antennas and installation for posts, camps and vehicles working far from any network.',
    points: ['Long-range HF transceivers', 'Antenna systems & tuners', 'Vehicle and base installation', 'Site survey and testing'],
    brands: ['Barrett', 'Micom', 'Icom', 'Kenwood'],
  },
  {
    slug: 'networking',
    icon: 'network',
    title: 'Networking Solutions',
    short: 'Switches, routers, Wi-Fi and structured cabling for offices and campuses.',
    body: 'From a small office to a multi-building campus, we design and install wired and wireless networks that are fast, secure and easy to manage: routers, switches, firewalls, access points and neat structured cabling.',
    points: ['LAN / WAN design & setup', 'Wi-Fi and point-to-point links', 'Structured cabling & racks', 'Configuration & support'],
    brands: ['Cisco', 'Huawei', 'Ruijie Networks', 'TP-Link', 'D-Link'],
  },
  {
    slug: 'cctv',
    icon: 'camera',
    title: 'Camera Solutions',
    short: 'CCTV and IP camera systems with recording and mobile viewing.',
    body: 'We plan, supply and install CCTV and IP camera systems for offices, checkposts, warehouses and homes, with NVR/DVR recording and live viewing on your phone.',
    points: ['IP & analog cameras', 'NVR / DVR recording', 'Remote mobile viewing', 'Installation & maintenance'],
    brands: ['Hikvision', 'Dahua'],
  },
  {
    slug: 'computers',
    icon: 'laptop',
    title: 'Computers & Accessories',
    short: 'Desktops, laptops and accessories supplied for offices and departments.',
    body: 'We supply desktop computers, laptops, printers and all common accessories for offices and government departments, in single units or bulk orders.',
    points: ['Desktops & laptops', 'Printers & peripherals', 'Bulk and tender supply', 'Setup and delivery'],
    brands: [],
  },
  {
    slug: 'telephony',
    icon: 'phone-exchange',
    title: 'Telephony & Exchange',
    short: 'PABX / IP exchange systems and phone networks for offices.',
    body: 'We install and maintain telephone exchanges (PABX and IP-PBX) and internal phone networks so every desk and department can reach each other easily.',
    points: ['PABX & IP-PBX systems', 'Extension cabling', 'Intercom setup', 'Upgrades & maintenance'],
    brands: [],
  },
  {
    slug: 'repair',
    icon: 'wrench',
    title: 'Repair & Service',
    short: 'Repair and maintenance of radios, networks and communication equipment.',
    body: 'Our service team repairs and maintains radios, repeaters, network equipment and cameras, with honest diagnosis, genuine parts and quick turnaround.',
    points: ['Radio & repeater repair', 'Programming & alignment', 'Genuine spare parts', 'Maintenance contracts'],
    brands: [],
  },
];

export const brandGroups = [
  { title: 'Radio communication', icon: 'radio', brands: ['Motorola', 'Kenwood', 'Hytera', 'Icom', 'Vertex', 'Barrett', 'Micom', 'Baofeng', 'TYT', 'HQT'] },
  { title: 'Networking', icon: 'network', brands: ['Cisco', 'Huawei', 'Ruijie Networks', 'TP-Link', 'D-Link'] },
  { title: 'Cameras & CCTV', icon: 'camera', brands: ['Hikvision', 'Dahua'] },
];

export const customers = [
  { name: 'Police', icon: 'shield' },
  { name: 'Pakistan Army', icon: 'star' },
  { name: 'Frontier Corps (FC)', icon: 'shield' },
  { name: 'Forest Department', icon: 'tree' },
  { name: 'Levies', icon: 'shield' },
  { name: 'FWO', icon: 'building' },
  { name: 'DHA', icon: 'home' },
];

export const nav = [
  { href: '', label: 'Home' },
  { href: 'about/', label: 'About' },
  { href: 'services/', label: 'Services' },
  { href: 'brands/', label: 'Brands' },
  { href: 'contact/', label: 'Contact' },
];

// Prefix a path with the site base (needed for GitHub Pages project sites).
export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
};
