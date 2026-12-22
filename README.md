# atikah_portfolio

Personal portfolio of Nurfatin Atikah, a full-stack and AI developer. It is a single static page built with SvelteKit 2 (Svelte 5), Tailwind CSS v4, and IBM Plex fonts. It has dark and light themes.

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build     # writes the site to .svelte-kit/cloudflare
npm run preview   # serves the built site locally
```

The site uses `@sveltejs/adapter-cloudflare` and prerenders every page. The output goes to `.svelte-kit/cloudflare`.

## Deploy

The site is live at **https://atikah-portfolio.pages.dev**. The Cloudflare Pages project is connected to this GitHub repo, so every push to `main` deploys automatically.

```sh
npm run cv        # regenerate the resume/CV PDFs if content changed
git push origin main
```

## Resume and CV

The resume (`/resume`, 1 page) and the CV (`/cv`, 2 pages) use the same data as the portfolio. To regenerate the PDFs after changing any content:

```sh
npm run cv        # builds the site, prints /resume and /cv to static/*.pdf, then rebuilds
```

The portfolio hero links to `static/resume.pdf` and `static/cv.pdf`.

### ATS check

`npm run cv` finishes with an ATS readiness check, which you can also run on its own with `npm run cv:check`. It needs Python with pypdf (`python3 -m pip install pypdf`). It extracts the PDF text the way applicant tracking systems do and fails if any of these break:

- The resume is longer than 1 page.
- A font is not embedded, or is Type 3. Variable web fonts print as Type 3 and extract with broken spacing, which is why the resume bundles static IBM Plex files from `@fontsource`.
- The name, email, LinkedIn or WhatsApp username does not come out intact.
- A standard heading is missing (Summary, Skills, Work Experience, Projects, Education).
- Work dates are not in the `Mon YYYY – Present` form.

The layout follows common ATS guidance: one column, contact details in the body (not in a page header), plain section names, job title, company and dates on separate lines, and acronyms spelled out once, e.g. "Retrieval-Augmented Generation (RAG)".

## Brand

The logo is a 5×7 pixel "A" whose last pixel is a cursor. Its geometry lives in `src/lib/brand/pixel.js`, and the site header, the resume and the asset script all read from it.

```sh
npm run brand     # rebuilds static/brand/*, static/favicon.svg, static/apple-touch-icon.png and static/og.png
```

`static/brand/` contains:
- **Mark:** `atikah-mark.svg` for dark backgrounds, `atikah-mark-light.svg` for light ones.
- **App icon:** `atikah-icon.svg` / `-512.png`.
- **Horizontal logo:** `atikah-logo.svg`, `-light.svg`, `-on-dark.svg` / `.png`.
- **Square logo:** `atikah-logo-stacked.svg` / `.png`, for profile pictures and covers.

The text in the logo files is converted to outlines (IBM Plex Mono via opentype.js), so the files don't depend on installed fonts.

## Before going live

Edit `src/lib/content.js`:

| Field | What it does |
| --- | --- |
| `SITE_URL` | Set to `https://atikah-portfolio.pages.dev`. It is used for the link-preview image and printed on the resume and CV. |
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
