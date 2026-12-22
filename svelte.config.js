import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// The portfolio is fully static: `npm run build` writes plain
		// HTML/CSS/JS to build/, which any static host can serve
		// (Cloudflare Pages, GitHub Pages, Netlify).
		adapter: adapter({ pages: 'build', assets: 'build', fallback: undefined, strict: true }),
		prerender: {
			handleHttpError: ({ path, message }) => {
				// static/resume.pdf and static/cv.pdf are produced by `npm run cv`,
				// which renders /resume and /cv first, so they can be missing on a first build.
				if (path.endsWith('.pdf')) {
					console.warn(`[prerender] ${path} not found yet. Run \`npm run cv\` to generate it.`);
					return;
				}
				throw new Error(message);
			}
		}
	}
};

export default config;
