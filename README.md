# Abdul-Samad Owoseni — Portfolio

Personal portfolio site: a single-page site for a data analyst & data engineering
enthusiast, with a typewriter hero, scroll-reveal sections (experience, projects,
skills, certifications), and a downloadable CV.

**Live:** https://abdul-samad-portfolio-lilac.vercel.app

## Stack

- [React 19](https://react.dev) + [Vite 8](https://vitejs.dev), plain JavaScript
- No backend and no runtime dependencies beyond React
- Deployed on [Vercel](https://vercel.com) (project `abdul-samad-portfolio`)

## Development

```sh
npm install
npm run dev      # start dev server with HMR
npm run lint     # oxlint
npm run build    # production build to dist/
npm run preview  # serve the production build locally
```

## Editing content

All site content lives in [`src/data.js`](src/data.js) — profile, highlights,
stats, experience, projects, skills and certifications.

## CV (generated automatically)

The downloadable CV is built from the same `src/data.js`, so you never upload
it by hand. Edit `src/data.js`, push to `main`, and the
[Build CV](.github/workflows/cv.yml) GitHub Action:

1. runs [`scripts/generate-cv.mjs`](scripts/generate-cv.mjs) to write
   [`cv/cv.tex`](cv/cv.tex) (a LaTeX CV);
2. compiles it to PDF;
3. commits `cv/cv.tex` and `public/Abdul-Samad_Owoseni_CV.pdf`, which
   triggers a Vercel deploy with the new CV.

The CV uses the summary, experience, projects, education, skills,
certifications and contact details. To change its layout, edit the template in
`scripts/generate-cv.mjs` rather than `cv/cv.tex`, which is overwritten.

To build it locally (needs a TeX distribution with `latexmk`):

```sh
npm run cv:tex   # just write cv/cv.tex
npm run cv       # write cv.tex, compile, copy PDF into public/
```

Social/SEO metadata (Open Graph, Twitter card, JSON-LD) is in `index.html`;
the social share image is `public/og.jpg`.

## Deploying

Pushes to `main` auto-deploy through Vercel's Git integration (this repo is
connected to the Vercel project). To deploy manually instead, from the project
root:

```sh
npx vercel --prod
```

The directory is linked to the Vercel project via `.vercel/project.json`.
