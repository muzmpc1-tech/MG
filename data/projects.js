// ─────────────────────────────────────────────────────────────
//  PORTFOLIO PROJECTS
//
//  HOW TO ADD A PROJECT
//  1. Create a folder: /public/images/projects/<your-slug>/
//  2. Put your images in it (JPG or WebP, around 2400px wide is ideal).
//  3. Copy one of the objects below, give it a unique `slug`
//     (lowercase-with-dashes) and fill in the fields.
//  4. Set `cover` and `gallery` paths, e.g.
//       cover: '/images/projects/<your-slug>/cover.jpg',
//       gallery: [{ src: '/images/projects/<your-slug>/01.jpg', caption: 'Front elevation' }],
//
//  Any field left as `null` shows "To be added" on the site, so nothing is ever invented.
//  The project page is created automatically at /work/<your-slug>.
// ─────────────────────────────────────────────────────────────

export const categories = [
  { id: 'exhibition', label: 'Exhibition Stands' },
  { id: 'interior', label: 'Interior Design' },
  { id: 'branding', label: 'Branding & Graphic Design' },
  { id: 'events', label: 'Event & Stage Production' },
  { id: 'visualization', label: '3D Visualization' },
  { id: 'technical', label: 'Technical & Fabrication Design' },
];

// Projects delivered at Colour Dubai. Photos come from the Colour Dubai company profile (2026).
// `company` shows a "Delivered with" line; `credit` adds a small note under the result.
const cd = 'Colour Dubai';
const cdCredit = 'Delivered as part of the Colour Dubai production team. Photos: Colour Dubai.';
const gal = (slug, captions) =>
  captions.map((caption, i) => ({ src: `/images/projects/${slug}/0${i + 1}.jpg`, caption }));

export const projects = [
  {
    slug: 'emirates-nbd',
    title: 'Emirates NBD',
    category: 'exhibition',
    featured: true,
    client: 'Emirates NBD',
    company: cd,
    year: null,
    location: 'UAE',
    role: null,
    tools: null,
    cover: '/images/projects/emirates-nbd/cover.jpg',
    gallery: gal('emirates-nbd', ['Branded LED stage and hexagon counter', 'Illuminated hexagon brand wall', 'Exhibition stand with backlit graphics']),
    summary: 'Exhibition stands and branded spaces for one of the UAE’s leading banks.',
    overview:
      'A series of branded environments for Emirates NBD, including a large two-level exhibition stand with a curved LED header, backlit graphic towers, a lounge and meeting area, and a separate LED-lit stage space.',
    concept:
      'A clean white architecture wrapped by a curved LED canopy, with tall backlit brand pillars framing the entrance and a calm hospitality lounge inside.',
    responsibilities: ['3D concept and renders', 'Layout planning and colour matching', 'Bespoke fabrication', 'On-site assembly, lighting setup and final checks'],
    process: [
      { title: 'Concept', text: 'Briefing, theming and moodboards built around the bank’s brand.' },
      { title: 'Design', text: '3D rendering, layout planning and brand colour matching.' },
      { title: 'Fabrication', text: 'Bespoke structures, backdrops and branded finishes.' },
      { title: 'Installation', text: 'Site assembly, lighting setup and final checks.' },
    ],
    result: null,
    credit: cdCredit,
  },
  {
    slug: 'f1-abu-dhabi',
    title: 'F1 Abu Dhabi',
    category: 'events',
    featured: true,
    client: 'Formula 1 — Abu Dhabi',
    company: cd,
    year: null,
    location: 'Abu Dhabi, UAE',
    role: null,
    tools: null,
    cover: '/images/projects/f1-abu-dhabi/cover.jpg',
    gallery: gal('f1-abu-dhabi', ['Trackside long-table dining setup', 'Colour-blocked banquet tables', 'Table styling with lanterns and florals']),
    summary: 'Trackside hospitality and long-table dining set up for the Abu Dhabi race weekend.',
    overview:
      'Large-scale trackside hospitality: custom colour-blocked banquet tables, clear seating, lantern and floral table styling, and a staging area with truss and lighting — all built on the circuit.',
    concept: 'Bold, solid-colour table structures that read as one long installation along the track.',
    responsibilities: ['Custom table structures and finishes', 'Event layout planning', 'Table styling and décor', 'On-site build and setup'],
    process: [
      { title: 'Plan', text: 'Layout of tables, seating and service areas along the track.' },
      { title: 'Build', text: 'Fabricated the colour-blocked table structures.' },
      { title: 'Style & Install', text: 'Set up seating, lanterns and florals on site before guests arrived.' },
    ],
    result: null,
    credit: cdCredit,
  },
  {
    slug: 'bmw-mini-jcw',
    title: 'BMW MINI — John Cooper Works',
    category: 'interior',
    featured: true,
    client: 'BMW MINI',
    company: cd,
    year: null,
    location: 'Dubai Autodrome, Dubai',
    role: null,
    tools: null,
    cover: '/images/projects/bmw-mini-jcw/cover.jpg',
    gallery: gal('bmw-mini-jcw', ['Branded lounge with coloured lighting', 'Dubai Autodrome reception counter', 'Illuminated John Cooper Works sign']),
    summary: 'A branded John Cooper Works reception and lounge for MINI at Dubai Autodrome.',
    overview:
      'A John Cooper Works branded hospitality space: green reception counter with the JCW logo, branded oil-drum tables, lounge seating, plants and coloured accent lighting, plus an illuminated JCW sign.',
    concept: 'Motorsport character through the brand’s racing green, oil-drum furniture and colour-washed walls.',
    responsibilities: ['Branded reception counter', 'Lounge furniture and props', 'Brand graphics and signage', 'Lighting and installation'],
    process: [
      { title: 'Design', text: 'Planned the reception and lounge around the JCW identity.' },
      { title: 'Fabrication', text: 'Built the counter, branded drums and illuminated sign.' },
      { title: 'Install', text: 'Set up furniture, plants and coloured lighting on site.' },
    ],
    result: null,
    credit: cdCredit,
  },
  {
    slug: 'harry-potter',
    title: 'Harry Potter Exhibition',
    category: 'exhibition',
    featured: false,
    client: 'Harry Potter',
    company: cd,
    year: null,
    location: 'UAE',
    role: null,
    tools: null,
    cover: '/images/projects/harry-potter/cover.jpg',
    gallery: gal('harry-potter', ['Stage with Hogwarts house banners', 'Dragon centrepiece', 'Costume display case']),
    summary: 'Themed exhibition environments, costume displays and a dragon centrepiece.',
    overview:
      'An immersive themed exhibition: a greenhouse-style corridor with potted plants and lanterns, glass costume display cases, a large dragon centrepiece and a stage dressed with the four Hogwarts house banners.',
    concept: 'Walk-through scenes that put visitors inside the films, using theatrical set dressing and low, warm lighting.',
    responsibilities: ['Themed set and corridor build', 'Display cases and props', 'Stage dressing and banners', 'Lighting and installation'],
    process: [
      { title: 'Theme', text: 'Developed each scene from the film references.' },
      { title: 'Build', text: 'Fabricated sets, display cases and props.' },
      { title: 'Install', text: 'Dressed and lit the spaces on site.' },
    ],
    result: null,
    credit: cdCredit,
  },
  {
    slug: 'home-centre',
    title: 'Home Centre Activations',
    category: 'events',
    featured: false,
    client: 'Home Centre',
    company: cd,
    year: null,
    location: 'Dubai, UAE',
    role: null,
    tools: null,
    cover: '/images/projects/home-centre/cover.jpg',
    gallery: gal('home-centre', ['Carnival-style entrance arch', '“Your Ramadan Answered” lit sign', 'Floral brand arch']),
    summary: 'Outdoor lounges, entrance arches and seasonal brand moments for Home Centre.',
    overview:
      'A set of brand activations: a draped timber pergola lounge, a red-carpet carnival entrance with striped towers, an illuminated Ramadan campaign sign on sand, and a floral brand arch.',
    concept: 'Warm, homely spaces that let visitors experience the brand’s furniture and seasonal campaigns.',
    responsibilities: ['Pergola and lounge build', 'Entrance arch fabrication', 'Illuminated signage', 'Floral and décor installation'],
    process: [
      { title: 'Concept', text: 'Seasonal themes for each activation.' },
      { title: 'Fabrication', text: 'Built the pergola, towers, arches and lit letters.' },
      { title: 'Install', text: 'Styled furniture, drapes and florals on site.' },
    ],
    result: null,
    credit: cdCredit,
  },
  {
    slug: 'jimmy-choo',
    title: 'Jimmy Choo Summer Activation',
    category: 'events',
    featured: true,
    client: 'Jimmy Choo',
    company: cd,
    year: null,
    location: 'Dubai, UAE',
    role: null,
    tools: null,
    cover: '/images/projects/jimmy-choo/cover.jpg',
    gallery: gal('jimmy-choo', ['Branded beach club setup', 'Neon “Jimmy Choo” sign', 'Illuminated letters by the pool']),
    summary: 'A beach-side brand activation with a branded swing, neon signage and poolside letters.',
    overview:
      'A summer brand activation by the beach: a stone-framed swing with an illuminated logo, branded loungers and umbrellas, a neon sign and large illuminated letters reflected in the pool.',
    concept: 'Photo-ready brand moments placed around the venue, each lit to glow at sunset.',
    responsibilities: ['Branded swing feature', 'Neon and illuminated letters', 'Beach furniture branding', 'Installation and lighting'],
    process: [
      { title: 'Design', text: 'Planned photo moments around the venue.' },
      { title: 'Fabrication', text: 'Built the swing feature, neon and lit letters.' },
      { title: 'Install', text: 'Placed and lit every element on site.' },
    ],
    result: null,
    credit: cdCredit,
  },

  // ── Personal work placeholders: replace with your own renders/photos ──
  {
    slug: 'brand-identity-system',
    title: 'Brand Identity System',
    category: 'branding',
    featured: true,
    client: null,
    year: null,
    location: null,
    role: 'Logo design, brand identity and print production artwork',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Affinity'],
    cover: null,
    gallery: [],
    summary: 'A complete visual identity, from logo to print collateral and large-format applications.',
    overview:
      'A brand identity designed to stay consistent across business stationery, marketing artwork, signage and exhibition graphics.',
    concept: 'A clear, flexible mark supported by a defined colour palette, typography and layout system.',
    responsibilities: ['Logo design', 'Brand guidelines', 'Marketing and print artwork', 'Signage and large-format files'],
    process: [
      { title: 'Discover', text: 'Understood the brand, audience and competitors.' },
      { title: 'Design', text: 'Developed and refined logo directions.' },
      { title: 'Apply', text: 'Rolled the identity out across print and physical applications.' },
    ],
    result: null,
  },
  {
    slug: 'photoreal-interior-visualization',
    title: 'Photoreal Interior Visualization',
    category: 'visualization',
    featured: false,
    client: null,
    year: null,
    location: null,
    role: '3D modeling, lighting, rendering and post-production',
    tools: ['3ds Max', 'Blender', 'Adobe Photoshop'],
    cover: null,
    gallery: [],
    summary: 'Realistic renders used to present and approve a design before production.',
    overview: 'A set of photoreal views showing materials, lighting and atmosphere as they will look when built.',
    concept: 'Accurate modeling, natural lighting and careful post-production for decision-ready visuals.',
    responsibilities: ['3D modeling', 'Material and lighting setup', 'Rendering', 'Post-production'],
    process: [
      { title: 'Model', text: 'Built the space accurately from drawings.' },
      { title: 'Light', text: 'Set up materials, cameras and lighting.' },
      { title: 'Finish', text: 'Rendered and refined final images.' },
    ],
    result: null,
  },
  {
    slug: 'cnc-laser-fabrication-package',
    title: 'CNC & Laser Fabrication Package',
    category: 'technical',
    featured: false,
    client: null,
    year: null,
    location: null,
    role: 'Fabrication drawings, CNC and laser cutting files, material coordination',
    tools: ['AutoCAD', 'CorelDRAW', 'Adobe Illustrator'],
    cover: null,
    gallery: [],
    summary: 'Production-ready drawings and machine files for acrylic, MDF and illuminated elements.',
    overview:
      'A technical package that bridges design and the workshop — dimensions, materials, joints and machine paths, ready to cut.',
    concept: 'Clear, buildable documentation that reduces mistakes and saves time on the workshop floor.',
    responsibilities: [
      'Fabrication drawings',
      'CNC and laser cutting files',
      'Acrylic and MDF detailing',
      'LED and lightbox details',
      'Coordination with CNC operators and fabricators',
    ],
    process: [
      { title: 'Detail', text: 'Converted design intent into dimensioned drawings.' },
      { title: 'Prepare', text: 'Created machine-ready vector and CAD files.' },
      { title: 'Verify', text: 'Checked prototypes and fit with the production team.' },
    ],
    result: null,
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

export const getCategory = (id) => categories.find((c) => c.id === id);

/** First available image for a category (used for section previews). */
export const getCategoryImage = (categoryId) => {
  const p = projects.find((x) => x.category === categoryId && (x.cover || x.gallery?.[0]?.src));
  return p ? p.cover || p.gallery[0].src : null;
};

export const getProjectImage = (p) => p.cover || p.gallery?.[0]?.src || null;
