# Muhammad Muazzam Iqbal — Portfolio

Premium 3D portfolio for a Dubai-based Experiential Designer & Creative Production Specialist.

**Stack:** Next.js 14 (App Router) · React 18 · Three.js / React Three Fiber · Framer Motion · Lenis smooth scroll

## Run it locally

1. Install [Node.js LTS](https://nodejs.org) (version 18.18 or newer).
2. In this folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to edit content

Everything you'll want to change lives in `/data`. You don't need to touch the components.

| File | What it controls |
| --- | --- |
| `data/site.js` | Name, titles, email, LinkedIn, WhatsApp, portrait photo |
| `data/projects.js` | Portfolio projects and case studies, plus categories |
| `data/services.js` | "What I Do" cards |
| `data/content.js` | Process steps, experience timeline, software & capabilities |

Images go in `/public/images` (see `public/images/README.txt`).

### Add a new project

1. Create `public/images/projects/my-new-project/` and add `cover.jpg`, `01.jpg`, `02.jpg`, and so on.
2. In `data/projects.js`, copy an existing project object and change it:

```js
{
  slug: 'my-new-project',             // becomes /work/my-new-project
  title: 'Project Title',
  category: 'exhibition',             // exhibition | interior | branding | events | visualization | technical
  featured: true,
  client: 'Client Name',              // or null → shows "To be added"
  year: '2025',
  location: 'Dubai World Trade Centre',
  role: 'Concept, 3D, technical drawings, production & installation',
  tools: ['3ds Max', 'AutoCAD'],
  cover: '/images/projects/my-new-project/cover.jpg',
  gallery: [
    { src: '/images/projects/my-new-project/01.jpg', caption: 'Final installation' },
    { src: '/images/projects/my-new-project/02.jpg', caption: '3D render' },
  ],
  summary: 'One sentence shown in search results and link previews.',
  overview: '…',
  concept: '…',
  responsibilities: ['…', '…'],
  process: [{ title: 'Concept', text: '…' }],
  result: '…',
}
```

The project automatically appears in the gallery, the category filter, the sitemap and gets its own case-study page. Projects with no images show designed blueprint placeholders.

## Deploy (free Vercel URL)

1. Create a free GitHub account and a new **empty** repository, e.g. `portfolio`.
2. Push this folder to it:

```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

3. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**, import the repository and click **Deploy**. No settings needed.
4. You'll get a public URL like `https://portfolio-xxxx.vercel.app`. Every later `git push` redeploys automatically.

### Optional environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your final domain, e.g. `https://muazzamiqbal.com` (used for SEO and sitemap) |
| `NEXT_PUBLIC_FORMSPREE_ID` | Free form ID from https://formspree.io. With it, the contact form sends messages straight to your inbox; without it, the form opens the visitor's email app. |

## Project structure

```
app/
  layout.js            Fonts, SEO metadata, JSON-LD, nav/footer
  page.js              Homepage sections
  template.js          Cinematic page transitions
  work/[slug]/page.js  Case study pages (generated from data/projects.js)
  icon.svg             Favicon
  opengraph-image.js   Social share image
  sitemap.js, robots.js, manifest.js
components/
  sections/            Hero, About, Services, Work, Process, Experience, Skills, Contact
  three/HeroScene.jsx  Interactive 3D exhibition-architecture scene
  case/CaseGallery.jsx Case study gallery + full-screen lightbox
  Media.jsx, Placeholder.jsx, Nav.jsx, Footer.jsx …
data/                  All editable content
public/images/         Your photos
```
