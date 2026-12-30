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

- `src/data/projects.ts`: the projects shown in the home page carousel.
- `src/data/site.ts`: name, email, GitHub and CV links.
- `src/pages/projects/`: one page per project.
- `src/styles/global.css`: colors, fonts, breakpoints and article styles.
- `public/`: files served as they are, such as the CV and project documents.

## Adding project images

Carousel covers for the fluid model and audio player projects go in `public/images/`, using the file names in `src/data/projects.ts`.
Images for a project page go in `public/projects/<name>/images/`, and the page refers to them as `images/<file>`.

## Deployment

Pushing to `main` builds and deploys the site through `.github/workflows/deploy.yml`.
This needs Settings > Pages > Source set to "GitHub Actions".
