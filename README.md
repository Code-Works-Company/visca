# VISCA

Website for the Vietnam International Schools Counselor Association (VISCA): a directory of member schools in Hanoi for university representatives planning visits, with one page per school, a map, and recommended hotels.

Built with Next.js 14 (Pages Router), Tailwind CSS and OpenLayers. All content lives in plain JavaScript files in `src/data/`. There is no database, CMS or Google Sheet.

## Getting started

You need Node.js 18 or newer.

```bash
npm install
cp .env.example .env.local   # then paste in the map key (see below)
npm run dev                  # http://localhost:3000
```

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Local dev server with hot reload     |
| `npm run build` | Production build (run before pushing) |
| `npm start`     | Serve the production build           |
| `npm run lint`  | ESLint                               |

### Environment variables

| Name                         | Needed for                                                              |
| ---------------------------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_STADIAMAPS_API` | Dark map tiles from [Stadia Maps](https://client.stadiamaps.com). Without it the map may show no tiles. |

Set it in `.env.local` for local work and in the hosting dashboard for the live site.

## Editing content

Everything a non-developer is likely to change is in **`src/data/`**. Each file starts with a comment explaining every field.

| What                          | File                    | Images go in                   |
| ----------------------------- | ----------------------- | ------------------------------ |
| Member schools                | `src/data/schools.js`   | `public/schools/`              |
| Recommended hotels            | `src/data/hotels.js`    | `public/hotels/`               |
| Map landmarks (airport, lake) | `src/data/places.js`    | `public/`                      |
| University fair section       | `src/data/fair.js`      | (poster is a link)             |

### Add a school

1. Add the school's images to `public/schools/`, using a short key such as `dwight`:
   - `dwight-logo.png`: square logo, about 200 × 200, preferably with a transparent background
   - `dwight-1.jpg`, `dwight-2.jpg`, …: 3–4 landscape campus photos, about 2000px wide
2. In `src/data/schools.js`, copy an existing block and fill it in. Several counselor emails go in the `emails` list; several visit times are separated with `;`.
3. Run `npm run dev` and check the home page, the map and `/schools/<name-in-lowercase-with-dashes>`.

The school's page address is made from its name, so renaming a school changes its link.

### Remove or edit a school

Delete or edit its block in `src/data/schools.js`. The order of the file is the order on the map. The home directory sorts schools A–Z on its own.

### Add a hotel

Copy a block in `src/data/hotels.js` and give it a short `id`. Then add `public/hotels/<id>.jpg` (main photo) and `<id>-2.jpg`, `<id>-3.jpg`, …, and record how many photos there are in `PHOTO_COUNTS` in the same file. If a photo's license needs a credit, add it to `PHOTO_CREDITS`.

> After replacing an image with one of the same name, delete `.next/cache/images` (or restart the dev server) or the old version keeps showing.

## Project structure

```
src/
  data/                 Content: schools, hotels, places, fair  ← start here
  pages/
    index.js            Home: banner, school directory, plan a visit, fair, hotels
    schools/[id].js     One page per school (built from src/data/schools.js)
    map.js              Full-screen map of schools, hotels and places
    hotels.js           Hotels page
    _app.js, _document.js  Fonts, global styles, <head>
  components/
    layout/             Header and Footer
    home/               Home page sections (Directory also exports SchoolLogo, CopyButton)
    schools/Stage.js    Photo carousel at the top of a school page
    hotels/Showcase.js  Photo stage at the top of the hotels page
    map/                MapExplorer (search, filters, side panel) and MapView (OpenLayers)
    ui/                 shadcn/ui primitives (dialog, input, label, textarea)
    Reveal.js           Scroll animations; ScrollCues.js: section snapping, progress bar
    ContactDialog.js, ContactForm.js  "Contact" form in the header (Netlify Forms)
  lib/
    schools.js          School helpers: normalizeSchool, districtOf, visitSlots, mailtoHref
    loadSchools.js      Reads src/data/schools.js for getStaticProps
    hotels.js           Builds the hotel list (photos, credits) from src/data/hotels.js
    site.js             Navigation links, fair visibility, places
    utils.js            cn() class-name helper
  styles/globals.css    Design tokens, bands and shared classes (.wrap, .card, .t-display …)
public/                 Images: schools/, hotels/, icons, favicon
docs/design-systems/    Design references the look is based on
CLAUDE.md               Detailed notes on the design system and each page
```

### How data flows

`src/data/schools.js` → `loadSchools()` (`src/lib/loadSchools.js`) → `normalizeSchool()` (`src/lib/schools.js`) adds an `id` from the name plus a few derived fields (`pic`, `pics`, `counselor_email`) → pages receive the list through `getStaticProps`. Every page is generated at build time, so a content change goes live when the site is rebuilt and deployed.

## Design

The look follows `docs/design-systems/integrated-biosciences.md` with a VISCA twist. In short:

- Pages are built from colored **bands**: `.band-dark` (deep green ink), `.band-light` (bone white) and `.band-void` (black). Color tokens such as `ink`, `muted` and `line` switch automatically inside each band.
- One font weight (400) everywhere: Inter Tight for text and Roboto Mono for labels and buttons.
- The lime `signal` color is used only in small accents: arrow buttons, dots and active pills.
- There are no shadows or decorative gradients. Depth comes from band contrast and 1px hairlines.

See `CLAUDE.md` for the full rules and per-page notes.

## Deploying

The repository is `Code-Works-Company/visca` on GitHub. The contact form uses Netlify Forms (the `netlify` attribute in `ContactForm.js`), so the site is meant to be hosted on Netlify:

- Build command: `npm run build`
- Environment variable: `NEXT_PUBLIC_STADIAMAPS_API`

Pushing to `main` triggers a new deploy if the Netlify site is connected to the repository.
