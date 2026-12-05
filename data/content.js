// Process, experience and software content.

// "From Concept to Reality" — set `image` to a real photo of that stage of a project,
// e.g. '/images/process/production.jpg'. `category` picks the placeholder drawing.
export const processSteps = [
  {
    id: 'brief',
    title: 'Client Brief',
    category: 'branding',
    image: null,
    text: 'Every project starts by listening: objectives, audience, budget, space, timeline and the brand story the client wants to tell.',
    deliverables: ['Requirements', 'Site / space review', 'Budget & timeline'],
  },
  {
    id: 'concept',
    title: 'Creative Concept',
    category: 'branding',
    image: null,
    text: 'Ideas become a clear direction — layout, materials, mood and graphics — shaped around what can actually be built.',
    deliverables: ['Sketches & moodboards', 'Layout options', 'Material direction'],
  },
  {
    id: 'visualization',
    title: '3D Visualization',
    category: 'visualization',
    image: null,
    text: 'Photoreal renders let the client see the final result, approve details and avoid surprises before production.',
    deliverables: ['3D model', 'Realistic renders', 'Client revisions'],
  },
  {
    id: 'technical',
    title: 'Technical Drawings',
    category: 'technical',
    image: null,
    text: 'The approved design is converted into dimensioned AutoCAD drawings, fabrication details and CNC / laser cutting files.',
    deliverables: ['Plans & elevations', 'Fabrication details', 'CNC & laser files'],
  },
  {
    id: 'production',
    title: 'Production & Fabrication',
    category: 'exhibition',
    image: null,
    text: 'Working directly with fabricators, CNC operators, printers and suppliers to keep quality, materials and schedule on track.',
    deliverables: ['Material coordination', 'Workshop follow-up', 'Printing & branding'],
  },
  {
    id: 'installation',
    title: 'Final Installation',
    category: 'events',
    image: null,
    text: 'On site with the installation team until every panel, light and graphic is in place — and the space is ready to open.',
    deliverables: ['Site supervision', 'Quality checks', 'Handover'],
  },
];

// Experience timeline. Add `period` (e.g. '2021 — Present') and `org` (company name)
// when you are ready to publish them. Empty values are simply not shown.
export const experience = [
  {
    phase: 'Today',
    period: 'Present',
    org: 'Colour Dubai',
    title: 'Technical Production Designer',
    place: 'Al Quoz, Dubai',
    text: 'Part of the in-house team at Colour Dubai, a production company that designs, fabricates and delivers events, retail displays, exhibitions and installations for brands across the UAE — every stage under one roof, from 3D concept to fabrication and installation.',
    tags: ['Exhibitions', 'Events', 'Brand Activations', '3D Renders', 'Fabrication'],
  },
  {
    phase: 'Production',
    period: '',
    org: '',
    title: 'Event Production & On-site Execution',
    place: 'Dubai, UAE',
    text: 'Hands-on experience coordinating suppliers, fabricators, printing teams and installers to deliver stages, events and branded spaces on schedule.',
    tags: ['Production Supervision', 'Fabrication', 'Installation'],
  },
  {
    phase: 'Technical',
    period: '',
    org: '',
    title: 'Technical & Fabrication Design',
    place: 'Dubai, UAE',
    text: 'Preparing AutoCAD fabrication drawings, CNC and laser cutting files, and acrylic, MDF, LED and lightbox details that workshops build from directly.',
    tags: ['AutoCAD', 'CNC', 'Laser Cutting', 'Lightboxes'],
  },
  {
    phase: 'Spatial',
    period: '',
    org: '',
    title: 'Exhibition, Interior Design & 3D Visualization',
    place: 'Dubai, UAE',
    text: 'Designing exhibition stands, retail displays and commercial interiors, and presenting them through realistic 3D renders for client approval.',
    tags: ['Exhibition Stands', 'Interiors', '3ds Max', 'SketchUp'],
  },
  {
    phase: 'Foundation',
    period: '',
    org: '',
    title: 'Graphic Design & Visual Communication',
    place: '',
    text: 'Where it started: brand identities, logos, marketing artwork and print design — the visual foundation behind every space designed since.',
    tags: ['Brand Identity', 'Print', 'Illustrator', 'Photoshop'],
  },
];

export const disciplines = [
  { id: 'graphic', label: 'Graphic Design' },
  { id: 'exhibition', label: 'Exhibition' },
  { id: 'interior', label: 'Interior' },
  { id: 'visualization', label: '3D Visualization' },
  { id: 'technical', label: 'Technical' },
  { id: 'events', label: 'Event Production' },
];

export const tools = [
  { name: 'Adobe Illustrator', short: 'Ai', group: 'Design', use: 'Logos, brand identities, vector artwork, large-format print files and laser-ready vector paths.', disciplines: ['graphic', 'technical', 'events'] },
  { name: 'Adobe Photoshop', short: 'Ps', group: 'Design', use: 'Marketing artwork, image editing and post-production of 3D renders.', disciplines: ['graphic', 'visualization', 'interior'] },
  { name: 'CorelDRAW', short: 'Cd', group: 'Design', use: 'Production artwork, signage layouts and cutting files for CNC, vinyl and laser machines.', disciplines: ['graphic', 'technical', 'events'] },
  { name: 'Affinity', short: 'Af', group: 'Design', use: 'Layout, illustration and photo work for fast print and digital output.', disciplines: ['graphic'] },
  { name: 'Blender', short: 'Bl', group: '3D', use: '3D modeling, lighting and rendering of stands, displays and concept visuals.', disciplines: ['visualization', 'exhibition', 'events'] },
  { name: 'SketchUp', short: 'Su', group: '3D', use: 'Fast spatial modeling for concept development, space planning and client walkthroughs.', disciplines: ['exhibition', 'interior', 'visualization'] },
  { name: '3ds Max', short: '3ds', group: '3D', use: 'High-end photoreal visualization of exhibition stands, interiors, stages and events.', disciplines: ['visualization', 'exhibition', 'interior', 'events'] },
  { name: 'AutoCAD', short: 'AC', group: 'Technical', use: 'Plans, elevations, sections, fabrication details and production-ready technical drawings.', disciplines: ['technical', 'interior', 'exhibition', 'events'] },
];

export const capabilities = [
  'Fabrication Drawings',
  'CNC Cutting Files',
  'Laser Cutting Files',
  'Acrylic & MDF Details',
  'LED & Lightbox Details',
  'Material Selection',
  'Supplier Coordination',
  'Production Supervision',
  'On-site Installation',
  'Space Planning',
];
