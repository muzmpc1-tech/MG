// ─────────────────────────────────────────────────────────────
//  SITE PROFILE — edit your personal details here.
// ─────────────────────────────────────────────────────────────

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const site = {
  name: 'Muhammad Muazzam Iqbal',
  shortName: 'Muazzam Iqbal',
  monogram: 'MMI',
  title: 'Experiential Designer & Creative Production Specialist',
  roles: ['Experiential Designer', 'Production Designer', '3D Visualizer', 'Creative Production Specialist'],
  tagline: 'Turning Creative Ideas Into Real-World Experiences.',
  description:
    'Dubai-based experiential designer with 7+ years in exhibition stand design, interior design, 3D visualization, technical drawings and event production — from first concept to final installation.',
  location: 'Dubai, United Arab Emirates',
  locationShort: 'Dubai, UAE',
  experienceYears: 7,

  // Contact
  email: 'info.muazzamiqbal@gmail.com',
  linkedin: 'https://linkedin.com/in/muazzamdesigner/',
  // WhatsApp: international format, digits only, e.g. '971501234567'. Leave empty to hide the link.
  whatsapp: '',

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
