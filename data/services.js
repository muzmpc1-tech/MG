// The six disciplines shown in "What I Do".
// `category` links each discipline to a portfolio category (see data/projects.js),
// so the preview image is taken from your first project in that category.
// Set `image` to a path to override it, e.g. '/images/services/exhibition.jpg'.

export const services = [
  {
    id: 'graphic',
    number: '01',
    title: 'Graphic Design',
    category: 'branding',
    image: null,
    description:
      'Brand identities and visual communication built to work in print, on screens and at full scale in physical spaces.',
    items: ['Brand Identity', 'Logo Design', 'Marketing Artwork', 'Print Design', 'Visual Communication'],
  },
  {
    id: 'exhibition',
    number: '02',
    title: 'Exhibition Design',
    category: 'exhibition',
    image: null,
    description:
      'Trade show booths and custom structures that turn a brand into a space people want to walk into.',
    items: ['Exhibition Stand Design', 'Trade Show Booths', 'Custom Exhibition Structures', 'Brand Activation Spaces', 'Retail Displays'],
  },
  {
    id: 'interior',
    number: '03',
    title: 'Interior Design',
    category: 'interior',
    image: null,
    description:
      'Commercial and retail interiors planned around how people move, shop and experience a brand.',
    items: ['Commercial Interiors', 'Retail Spaces', 'Wall & Feature Designs', 'Space Planning', 'Interior 3D Renders'],
  },
  {
    id: 'visualization',
    number: '04',
    title: '3D Visualization',
    category: 'visualization',
    image: null,
    description:
      'Realistic renders that let clients see and approve the final result before anything is built.',
    items: ['3D Modeling', 'Realistic Rendering', 'Interior Visualization', 'Event & Stage Visualization', 'Product & Display Visualization'],
  },
  {
    id: 'technical',
    number: '05',
    title: 'Technical Design',
    category: 'technical',
    image: null,
    description:
      'Production-ready drawings and machine files that fabricators can build from with confidence.',
    items: ['AutoCAD Drawings', 'Fabrication Drawings', 'CNC Cutting Files', 'Laser Cutting Files', 'Acrylic & MDF Details', 'LED & Lightbox Details'],
  },
  {
    id: 'events',
    number: '06',
    title: 'Event Production',
    category: 'events',
    image: null,
    description:
      'Hands-on execution, from fabrication and printing to supervising the team on site until the doors open.',
    items: ['Stage & Event Production', 'Custom Fabrication', 'Printing & Branding', 'Material Coordination', 'Production Supervision', 'On-site Installation'],
  },
];
