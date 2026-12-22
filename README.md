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

## Resume and CV

The resume (`/resume`, 1 page) and the CV (`/cv`, 2 pages) use the same data as the portfolio. To regenerate the PDFs after changing any content:

```sh
npm run cv        # builds the site, prints /resume and /cv to static/*.pdf, then rebuilds
```

The portfolio hero links to `static/resume.pdf` and `static/cv.pdf`. The PDFs are single-column text, so ATS parsers can read them.

## Before going live

Edit `src/lib/content.js`:

| Field | What it does |
| --- | --- |
| `SITE_URL` | Your domain, e.g. `https://atikah.dev`. LinkedIn and WhatsApp need an absolute URL to show the `static/og.png` preview. It is also printed on the resume. |
| `CV_URL` / `RESUME_URL` | The download buttons. Set either to `''` to hide it. |
| `role` / `period` / `team` on each case study | Leave them empty to hide them. Fill them in to show the line on the site and on the resume. Look for `TODO(Atikah)`. |

## Where things live

- `src/lib/content.js` holds all the content (profile, skills, case studies, awards, experience, education, contacts). The portfolio, the resume and the CV all read from it.
- `src/routes/+page.svelte` holds the portfolio layout.
- `src/lib/ResumeDoc.svelte` holds the print layout shared by `/resume` and `/cv`.
- `src/app.css` holds the site theme tokens. Dark is the default, and the light overrides sit under `[data-theme='light']`.
- `scripts/make-cv.mjs` is the PDF generator. It uses headless Chrome, and you can set `CHROME_PATH` if Chrome is installed somewhere unusual.
- `static/selected-project-img/` holds the case study screenshots.
- `static/og.png` is the link preview image (1200×630).
