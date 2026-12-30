# dinithwijeratne.github.io

Personal website, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Development

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev      # local server with live reload
npm run check    # type and template checks
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Where things are

- `src/data/projects.ts`: every project, shown in the home page carousel and on the All projects page.
- `src/data/site.ts`: name, email, GitHub and CV links.
- `src/pages/projects/`: the All projects page and one page per project.
- `src/styles/global.css`: colors, fonts, breakpoints and article styles.
- `public/`: files served as they are, such as the CV and project documents.

## Editing the site

See [EDITING.md](EDITING.md) for how to add projects, images and pages, and how to change everything else.

## Deployment

Pushing to `main` builds and deploys the site through `.github/workflows/deploy.yml`.
This needs Settings > Pages > Source set to "GitHub Actions".
