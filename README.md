# LAMINAR website

Built with [Astro](https://astro.build). Content lives in `src/content`; you rarely need to touch anything else.

| To change | Edit |
|---|---|
| A person | `src/content/people`, one file each (copy one to add someone; photos go in `public/img`) |
| A publication | `src/content/publications.yaml` |
| A project | `src/content/projects` (`recent: true` lists it under Recent research) |
| A course | `src/content/courses.yaml` |
| A research theme | `src/content/themes` |
| News and photos | `src/content/news` |
| Lab name, description, contact email | `src/lab.ts` |

To preview: install Node.js 22 (22.23.4 or later), run `npm install` once, then `npm run dev`.

To publish: push to `main`. In the GitHub repository, Settings > Pages > Source must be set to "GitHub Actions".

Do not put CVs in this folder: everything in the repository is public.
