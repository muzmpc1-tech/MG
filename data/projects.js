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

export const projects = [
  {
    slug: 'custom-exhibition-stand',
    title: 'Custom Exhibition Stand',
    category: 'exhibition',
    featured: true,
    client: null,
    year: null,
    location: null,
    role: 'Concept design, 3D visualization, technical drawings, production coordination and installation',
    tools: ['3ds Max', 'AutoCAD', 'Adobe Illustrator'],
    cover: null,
    gallery: [],
    summary:
      'A custom trade show stand taken from the first sketch through fabrication and on-site installation.',
    overview:
      'A bespoke exhibition stand designed to give the brand a clear presence on a busy show floor, with zones for welcome, product display and private meetings.',
    concept:
      'An open, architectural layout with a strong brand wall, layered lighting and a reception counter that draws visitors in from the aisle.',
    responsibilities: [
      'Understanding the client brief and space requirements',
      'Concept design and stand layout',
      'Photoreal 3D visualization for client approval',
      'Fabrication and technical drawings',
      'Coordination with carpentry, printing and lighting teams',
      'On-site installation supervision',
    ],
    process: [
      { title: 'Brief & Layout', text: 'Defined visitor flow, brand zones and display needs within the booth footprint.' },
      { title: '3D Visualization', text: 'Developed the stand in 3D and refined materials and lighting through client feedback.' },
      { title: 'Technical Package', text: 'Prepared plans, elevations, sections and joinery details for the workshop.' },
      { title: 'Build & Install', text: 'Coordinated fabrication, graphics and electrical works, then supervised installation on site.' },
    ],
    result: null,
  },
  {
    slug: 'brand-activation-space',
    title: 'Brand Activation Space',
    category: 'exhibition',
    featured: false,
    client: null,
    year: null,
    location: null,
    role: 'Spatial concept, 3D visualization and production drawings',
    tools: ['Blender', 'SketchUp', 'AutoCAD'],
    cover: null,
    gallery: [],
    summary: 'An interactive brand activation designed to create a memorable, shareable moment.',
    overview:
      'A compact activation space built around one strong visual idea, designed for quick assembly and high visitor engagement.',
    concept:
      'A sculptural focal piece combined with branded backdrops and integrated lighting, designed to photograph well from every angle.',
    responsibilities: [
      'Concept development',
      '3D modeling and rendering',
      'Material and finish selection',
      'Production drawings and cutting files',
    ],
    process: [
      { title: 'Idea', text: 'Translated the campaign message into a physical, interactive centrepiece.' },
      { title: 'Visualize', text: 'Built and rendered the space to agree scale, colour and lighting.' },
      { title: 'Detail', text: 'Prepared drawings and machine files for fast, accurate fabrication.' },
    ],
    result: null,
  },
  {
    slug: 'retail-interior',
    title: 'Retail Interior Design',
    category: 'interior',
    featured: true,
    client: null,
    year: null,
    location: null,
    role: 'Space planning, interior design and 3D visualization',
    tools: ['3ds Max', 'AutoCAD', 'Adobe Photoshop'],
    cover: null,
    gallery: [],
    summary: 'A retail interior planned around product display, customer flow and brand atmosphere.',
    overview:
      'A commercial interior concept balancing display capacity, circulation and a premium in-store atmosphere.',
    concept:
      'Warm materials, feature walls and focused lighting guide customers through the space and highlight key products.',
    responsibilities: [
      'Space planning and layout',
      'Feature wall and fixture design',
      'Interior 3D renders',
      'Technical drawings for fit-out',
    ],
    process: [
      { title: 'Plan', text: 'Mapped zones, circulation and display requirements.' },
      { title: 'Design', text: 'Developed materials, joinery and lighting concepts.' },
      { title: 'Render', text: 'Produced realistic views for client presentation and approval.' },
      { title: 'Document', text: 'Prepared drawings for the fit-out contractor.' },
    ],
    result: null,
  },
  {
    slug: 'commercial-feature-wall',
    title: 'Commercial Feature Wall',
    category: 'interior',
    featured: false,
    client: null,
    year: null,
    location: null,
    role: 'Design, technical detailing and production follow-up',
    tools: ['SketchUp', 'AutoCAD', 'CorelDRAW'],
    cover: null,
    gallery: [],
    summary: 'A feature wall combining CNC-cut elements, backlit branding and layered finishes.',
    overview:
      'A statement wall that gives an interior a strong identity using layered materials and integrated lighting.',
    concept: 'Depth and rhythm created through repeated CNC-cut panels and soft LED backlighting.',
    responsibilities: ['Wall design', 'CNC and laser cutting files', 'LED and acrylic details', 'Installation coordination'],
    process: [
      { title: 'Design', text: 'Explored patterns and proportions in 3D.' },
      { title: 'Detail', text: 'Prepared cutting files and fixing details.' },
      { title: 'Install', text: 'Followed production and installation on site.' },
    ],
    result: null,
  },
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
    slug: 'stage-event-production',
    title: 'Stage & Event Production',
    category: 'events',
    featured: true,
    client: null,
    year: null,
    location: null,
    role: 'Stage design, visualization, production management and on-site installation',
    tools: ['3ds Max', 'AutoCAD', 'Adobe Illustrator'],
    cover: null,
    gallery: [],
    summary: 'A stage and event setup delivered from 3D concept to show-ready installation.',
    overview:
      'An event stage with branded backdrops, screens and lighting positions, delivered on a tight production schedule.',
    concept: 'A strong central stage frame that focuses the audience while keeping sponsor branding clearly visible.',
    responsibilities: [
      'Stage and backdrop design',
      'Event 3D visualization',
      'Printing and branding coordination',
      'Production supervision',
      'On-site installation',
    ],
    process: [
      { title: 'Visualize', text: 'Designed the stage and venue layout in 3D.' },
      { title: 'Produce', text: 'Coordinated fabrication, printing and suppliers.' },
      { title: 'Install', text: 'Supervised the build on site through to show day.' },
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
