// ─────────────────────────────────────────────────────────────
//  SITE PROFILE — edit your personal details here.
// ─────────────────────────────────────────────────────────────

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const site = {
  name: 'Muazzam',
  shortName: 'Muazzam',
  monogram: 'M',
  title: 'Technical Production Designer',
  // Big hero headline (each item is one line; the second is shown in gold italic).
  heroLines: ['Muazzam', 'Technical', 'Production Designer'],
  roles: ['Technical Production Designer', 'Exhibition & Event Design', '3D Visualization', 'Fabrication Drawings'],
  tagline: 'Turning Creative Ideas Into Real-World Experiences.',
  description:
    'Dubai-based technical production designer with 7+ years in exhibitions, events, brand activations, 3D visualization and fabrication drawings — from first concept to final installation.',
  // Current employer (shown in About and Experience).
  company: 'Colour Dubai',
  location: 'Dubai, United Arab Emirates',
  locationShort: 'Dubai, UAE',
  experienceYears: 7,

  // Contact
  email: 'info.muazzamiqbal@gmail.com',
  linkedin: 'https://linkedin.com/in/muazzamdesigner/',
  // WhatsApp: international format, digits only, e.g. '971501234567'. Leave empty to hide the link.
  whatsapp: '971567985774',

  // Your professional photograph. Put the file in /public/images/profile/ and set the path,
  // e.g. '/images/profile/portrait.jpg'. Leave null to show the monogram placeholder.
  portrait: '/images/profile/portrait.jpg',

  // Optional: create a free form at https://formspree.io and paste the form ID into
  // the NEXT_PUBLIC_FORMSPREE_ID environment variable. Without it, the form opens the visitor's email app.
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || '',

  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000'),
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'What I Do' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
];
