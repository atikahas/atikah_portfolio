import adapter from '@sveltejs/adapter-cloudflare';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Deployed on Cloudflare Pages (atikah-portfolio.pages.dev), which builds
		// from GitHub on every push to main. adapter-cloudflare writes to
		// .svelte-kit/cloudflare, the output directory of the Pages SvelteKit
		// preset. Every route is prerendered (src/routes/+layout.js), so the site
		// is served as static files.
		adapter: adapter(),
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
