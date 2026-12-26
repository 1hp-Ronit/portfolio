# Portfolio

My personal site: https://ronit-psi-six.vercel.app

Vite + React 19 + TypeScript + Tailwind CSS 4. The design is a printed technical record - paper ground, hairline rules, one accent colour, a serif display face - rather than a card grid. Each project opens as a sheet with the problem it solved, the approach, and a spec table.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build to dist/
npm run preview  # serve the production build
```

Node 20 or newer.

## Where the content lives

| Path | What it holds |
| --- | --- |
| `src/data/portfolioData.ts` | all copy: projects, awards, stack, links |
| `src/components/` | one component per section (Hero, Work, Recognition, Stack, About, Contact), plus ProjectSheet, MediaViewer and Modal |
| `src/index.css` | palette, type scale, layout rules |
| `public/images/` | certificates, stage photos, portrait |
| `public/logos/` | stack logos |
| `public/resume.pdf` | the resume the site links to |

Text changes belong in `portfolioData.ts`; the components read from it. Projects, awards and the stack are all typed in that one file.

## Deploy

Vercel builds from `main` on every push. No environment variables are needed. Fonts are loaded from Google Fonts at runtime; everything else is in the bundle.
