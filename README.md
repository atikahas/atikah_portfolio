# atikah_portfolio

Personal portfolio of Nurfatin Atikah, a full-stack and AI developer. It is a single static page built with SvelteKit 2 (Svelte 5), Tailwind CSS v4, and IBM Plex fonts. It has dark and light themes.

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build     # writes static files to build/
npm run preview   # serves build/ locally
```

The site uses `@sveltejs/adapter-static` and prerenders every page, so any static host can serve `build/`.

## Deploy to Cloudflare Pages

Option 1, from the Cloudflare dashboard: connect this repo and use these settings:
- Framework preset: SvelteKit
- Build command: `npm run build`
- Output directory: `build`

Option 2, from the CLI:

```sh
npm run build
npx wrangler pages deploy build --project-name atikah-portfolio
```

## Before going live

Set these in `src/routes/+page.svelte`:

| Constant | What it does |
| --- | --- |
| `SITE_URL` | Your domain, e.g. `https://atikah.dev`. LinkedIn and WhatsApp need an absolute URL to show the `static/og.png` preview. |
| `CV_URL` | Set it to `/cv.pdf` after adding `static/cv.pdf`. This shows the **Download CV** button. |
| `role` / `period` / `team` on each case study | Leave them empty to hide them. Fill them in to show the line under each project title. Look for `TODO(Atikah)`. |

## Where things live

- `src/routes/+page.svelte` holds all the content (skills, case studies, awards, experience) as data at the top of the file, followed by the markup.
- `src/app.css` holds the theme tokens. Dark is the default, and the light overrides sit under `[data-theme='light']`.
- `static/selected-project-img/` holds the case study screenshots.
- `static/og.png` is the link preview image (1200×630).
