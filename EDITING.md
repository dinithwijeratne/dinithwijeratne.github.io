# Editing the site

How to add projects and change content now that the site runs on Astro.

You no longer edit finished HTML pages.
You edit the files in `src/` and `public/`, and Astro builds the HTML from them.

## Preview your changes

Run these from the repository root.
You need Node.js 22.23.4 or later.

```sh
npm install      # first time, or after dependencies change
npm run dev      # open the address it prints, usually http://localhost:4321
```

The page reloads when you save a file.

## Add a project

### 1. Add the project entry

Open `src/data/projects.ts` and add an entry to the `projects` list:

```ts
{
  title: "Line Following Robot",
  shortTitle: "Line Follower",
  category: "Robotics",
  kind: "Personal project",
  description: "One or two sentences about what you built and why.",
},
```

This is enough to show the project in the home page carousel and on the All projects page.

| Field | Required | Where it appears |
| --- | --- | --- |
| `title` | Yes | Carousel and All projects page |
| `shortTitle` | Yes | All projects page, in place of a missing photo |
| `category`, `kind` | Yes | Carousel ("Field" and "For") and All projects page |
| `description` | Yes | Carousel and All projects page |
| `image` | No | Cover photo (without it, the site shows the project name) |
| `alt` | With an image | Description of the photo for screen readers |
| `imageFit` | No | Set to `"contain"` to show a whole chart or diagram instead of cropping it |
| `link` | No | "Explore project" link (without it, no link is shown) |

The order of the list is the order on the site, and the numbers update themselves.
Keep it sorted from most recent to oldest by end date, with ongoing projects first.
The first entry is the one open when the home page loads.

### 2. Add a cover image (optional)

Put the image in `src/assets/`, for example `src/assets/line-follower-cover.jpg`.
Import it at the top of `src/data/projects.ts`:

```ts
import lineFollowerCover from "../assets/line-follower-cover.jpg";
```

Then add these fields to the project entry:

```ts
image: lineFollowerCover,
alt: "Line following robot on a test track",
```

Astro resizes and compresses imported images, so you can use a large original.
Use a landscape photo, because covers are cropped to fill a wide frame.

You can also write a path such as `image: "/images/cover.jpg"` for a file in `public/images/`.
That works, but the file is not optimized, and the build does not warn you if it is missing.

### 3. Add a project page (optional)

1. Copy `src/pages/projects/two-month-robotic-arm.astro`, a short page with photos, to a new file such as `src/pages/projects/line-follower.astro`.
   The file name becomes the address: `/projects/line-follower/`.
2. Fill in the values at the top of the page:

   | Value | What it is |
   | --- | --- |
   | `pageTitle` | Browser tab title |
   | `description` | Summary for search engines |
   | `title` | Page heading |
   | `intro` | Paragraph under the heading |
   | `details` | Short facts under the introduction, such as `{["Personal project", "December 2026"]}` |
   | `sourceUrl` | "Source code" link at the bottom |
   | `documentationUrl` | "Documentation" link at the bottom |

   All of them are required except `sourceUrl` and `documentationUrl`.
   Leave those out if the project does not have them.
3. Replace the text between `<ProjectLayout ...>` and `</ProjectLayout>`.
4. Link the page from its entry in `src/data/projects.ts`:

   ```ts
   link: "/projects/line-follower/",
   ```

   Keep the slash at the end, and match the capitalization of the file name exactly.

### 4. Add images and documents to the page

Files for a project page go in `public/projects/<page name>/`:

```text
public/projects/line-follower/
  images/project-hero.jpg
  docs/report.pdf
```

The folder name must match the page's file name.
Leave `public` out when you refer to a file:

```html
<img src="images/project-hero.jpg" alt="Finished robot" />
<a href="docs/report.pdf">Read the report</a>
```

For `documentationUrl`, use the full path, such as `/projects/line-follower/docs/report.pdf`.

These files are served exactly as they are, so shrink large photos first.
You can also put photos in `src/assets/` and show them with `<Figure>`, which shrinks them for you.
`src/pages/projects/two-month-robotic-arm.astro` does this.
Add `zoom` to a `<Figure>` to open the full-size image on click, which helps with schematics.
Avoid spaces in file names.

## Write project page content

The content is plain HTML, and the layout styles it for you.

| To add | Use |
| --- | --- |
| Section heading | `<h2>` or `<h3>` |
| Paragraph | `<p>` |
| List | `<ul>` or `<ol>` with `<li>` |
| Photo with a caption | `<figure>` with `<img>` and `<figcaption>` |
| Main photo, limited in height | `<img class="hero-image" ...>` |
| Rows of two or three photos with one caption | `<ImageRow>`, as in `fluid-model.astro` |
| Two photos side by side | `<div class="image-pair">` around two `<figure>` elements |
| Highlighted note | `<aside class="note">` |
| Code block | `<pre><code>` |
| Smaller heading | `<h4>` |
| Table | `<table>` inside `<div class="table-scroll">`, as in `auto-lawnmower.astro` |
| Video | `<iframe>` inside `<div class="video-embed">`, as in `smart-music-player.astro` |

Curly braces have a special meaning in `.astro` files.
To show code that contains them, add `is:raw`, which makes Astro print the content as written:

```html
<pre is:raw><code>void loop() { readSensors(); }</code></pre>
```

You still need to write `<` as `&lt;` inside code blocks.

## Change, hide or remove a project

- **Change its summary:** edit its entry in `src/data/projects.ts`.
- **Change its page:** edit its file in `src/pages/projects/`.
- **Reorder:** move its entry up or down the list.
- **Remove:** delete its entry, its page in `src/pages/projects/`, and its folder in `public/projects/`.
  If you delete only the entry, the page stays online at its address.

## Edit everything else

| To change | Edit |
| --- | --- |
| Name, email, GitHub link, CV link, footer year | `src/data/site.ts` |
| Home page introduction and buttons | `src/components/Hero.astro` |
| Profile photo | Replace `src/assets/profile.jpg` |
| Heading and text above the carousel | `src/pages/index.astro` |
| Navigation links | `src/components/Header.astro` |
| All projects page | `src/pages/projects/index.astro` |
| Layout shared by every project page | `src/layouts/ProjectLayout.astro` |
| Colors, fonts and article styles | `src/styles/global.css` |

Most other styling is in the `class` attributes, which use [Tailwind CSS](https://tailwindcss.com/docs).

### Update the CV

Put the new PDF in `public/docs/`, then change `cv` in `src/data/site.ts` to match, such as `"/docs/CV2027.pdf"`.
Every CV link on the site uses that value.

## Publish

Check that the site builds:

```sh
npm run check
npm run build
npm run preview  # optional, serves the built site
```

Then commit and push to `main`.
GitHub Actions builds and publishes the site, and the repository's Actions tab shows the progress.
If the build fails, the live site stays as it was.

Do not edit or commit `dist/`, because every build recreates it.

## Fix common problems

| Problem | Likely cause |
| --- | --- |
| The project name shows instead of the cover | The image path is wrong or the file is missing |
| A page image is broken | The folder in `public/projects/` does not match the page name, or the path includes `public` |
| A project link gives a 404 | The slash at the end is missing, or the capitalization is different |
| It works on your Mac but not on the live site | The capitalization of a file name is different, which matters on GitHub but usually not on a Mac |
| The build fails after you add code to a page | The code has curly braces and needs `is:raw` |
