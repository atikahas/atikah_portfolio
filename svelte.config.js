import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// The portfolio is a single static page: `npm run build` writes plain
		// HTML/CSS/JS to build/, which any static host can serve
		// (Cloudflare Pages, GitHub Pages, Netlify).
		adapter: adapter({ pages: 'build', assets: 'build', fallback: undefined, strict: true })
	}
};

export default config;
