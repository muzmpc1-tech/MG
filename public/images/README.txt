IMAGE FOLDERS
=============

profile/      Your professional photograph, e.g. portrait.jpg
              Then set `portrait: '/images/profile/portrait.jpg'` in data/site.js

projects/     One folder per project, named after the project's slug, e.g.
                projects/custom-exhibition-stand/cover.jpg
                projects/custom-exhibition-stand/01.jpg
                projects/custom-exhibition-stand/02.jpg
              Then list them in data/projects.js (cover + gallery).

process/      Optional real photos for the "From Concept to Reality" steps
              (brief, concept, 3D, drawings, production, installation).
              Set the `image` paths in data/content.js.

services/     Optional preview images for "What I Do". Otherwise the first
              project image in the matching category is used automatically.

Tips
- JPG or WebP, about 2400px on the long side, under ~1 MB each.
- Use lowercase file names without spaces (e.g. stand-front.jpg).
- Next.js automatically creates optimized, responsive versions.
