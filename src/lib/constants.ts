import type { NavLink, Stat, Testimonial, ProcessStep } from '@/types';

export const COMPANY = {
  name: 'Irish Metal Systems',
  tagline: 'Precision Steel Frame Construction',
  description: 'Premium steel frame construction across Ireland. From residential new builds to large-scale commercial projects, we deliver engineered steel solutions built to last.',
  phone: '+353 1 234 5678',
  email: 'info@irishmetalsystems.ie',
  address: {
    street: 'Unit 12, Industrial Estate',
    town: 'Dublin',
    county: 'Co. Dublin',
    eircode: 'D12 AB34',
    country: 'Ireland',
  },
  coordinates: { lat: 53.3498, lng: -6.2603 },
  url: 'https://irishmetalsystems.ie',
  social: {
    instagram: 'https://www.instagram.com/irishmetalsystems',
    facebook: '',
  },
  founded: '2015',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
];

export const STATS: Stat[] = [
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Projects Completed' },
  { value: 26, suffix: '', label: 'Counties Served' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Irish Metal Systems delivered our new build steel frame ahead of schedule and to an exceptional standard. Their attention to detail and professionalism was outstanding from start to finish.',
    author: 'Michael O\'Brien',
    role: 'Homeowner',
    location: 'Co. Galway',
  },
  {
    quote: 'We\'ve used IMS for three agricultural buildings now. The quality of their steel work is second to none, and they understand the specific needs of farm buildings in the Irish climate.',
    author: 'Aoife Murphy',
    role: 'Farm Owner',
    location: 'Co. Cork',
  },
  {
    quote: 'From initial consultation to final handover, the team at Irish Metal Systems made our warehouse project seamless. Competitive pricing without compromising on quality.',
    author: 'Sean Walsh',
    role: 'Business Owner',
    location: 'Co. Meath',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    description: 'We discuss your project requirements, site conditions, and budget to develop the optimal steel frame solution.',
  },
  {
    number: '02',
    title: 'Design & Engineering',
    description: 'Our engineers create detailed structural designs and specifications tailored to your exact requirements.',
  },
  {
    number: '03',
    title: 'Fabrication',
    description: 'Precision fabrication of all steel components in our facility, ensuring quality control at every stage.',
  },
  {
    number: '04',
    title: 'Erection',
    description: 'Our experienced crew erects the steel frame on site with efficiency and precision, minimising disruption.',
  },
  {
    number: '05',
    title: 'Completion',
    description: 'Final inspections, certification, and handover. We ensure everything meets the highest standards.',
  },
];

export const VALUE_PROPOSITIONS = [
  {
    title: 'Fully Certified',
    description: 'All work completed to Irish Building Regulations and European standards.',
    icon: 'shield',
  },
  {
    title: 'Irish Owned',
    description: 'Proudly Irish owned and operated, supporting local communities nationwide.',
    icon: 'flag',
  },
  {
    title: 'End-to-End Service',
    description: 'From initial design consultation through to final handover and beyond.',
    icon: 'workflow',
  },
  {
    title: 'Competitive Pricing',
    description: 'Premium quality steel frame construction at fair, transparent prices.',
    icon: 'coins',
  },
];
