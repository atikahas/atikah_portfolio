// Builds the ATIKAH brand assets from src/lib/brand/pixel.js.
//
//   npm run brand
//
// Writes to static/brand/ (SVG + PNG), static/favicon.svg,
// static/apple-touch-icon.png and static/og.png. Text is converted to
// outlines with opentype.js, so the SVGs don't depend on installed fonts.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import opentype from 'opentype.js';
import { MARK_W, MARK_H, pixelSvg } from '../src/lib/brand/pixel.js';

const OUT = 'static/brand';
mkdirSync(OUT, { recursive: true });

const fontFile = (w) => `node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${w}-normal.woff`;
const load = (w) => {
	const b = readFileSync(fontFile(w));
	return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const mono600 = load(600);
const mono500 = load(500);

const DARK = { bg: '#0a0d12', fg: '#e6edf3', cursor: '#f5a524', sub: '#9aa7b4' };
const LIGHT = { bg: '#ffffff', fg: '#0a0d12', cursor: '#b45309', sub: '#47525e' };

/** Outlined text: returns { d, width } with the baseline at y. tracking is in em. */
function textPath(font, str, x, y, size, tracking = 0) {
	const scale = size / font.unitsPerEm;
	let cx = x;
	const parts = [];
	for (const ch of str) {
		const g = font.charToGlyph(ch);
		parts.push(g.getPath(cx, y, size).toPathData(2));
		cx += g.advanceWidth * scale + tracking * size;
	}
	return { d: parts.join(''), width: cx - x - tracking * size };
}

const capHeight = (font, size) => ((font.tables.os2.sCapHeight || font.unitsPerEm * 0.7) / font.unitsPerEm) * size;

const mark = (ox, oy, h, c) => pixelSvg({ ox, oy, s: h / MARK_H, fill: c.fg, cursor: c.cursor });

const svg = (w, h, body, bg) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><title>ATIKAH</title>${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}${body}</svg>\n`;

/** Wordmark "ATIKAH" + cursor block, with the cap top at `top`. */
function wordmark(x, top, size, c) {
	const cap = capHeight(mono600, size);
	const t = textPath(mono600, 'ATIKAH', x, top + cap, size, 0.06);
	const cw = size * 0.16;
	const gap = size * 0.12;
	const cursor = `<rect x="${(x + t.width + gap).toFixed(2)}" y="${(top - cap * 0.08).toFixed(2)}" width="${cw.toFixed(2)}" height="${(cap * 1.16).toFixed(2)}" fill="${c.cursor}"/>`;
	return { svg: `<path d="${t.d}" fill="${c.fg}"/>${cursor}`, width: t.width + gap + cw, cap };
}

function subtitle(x, baseline, size, c, anchorCenter = false, centerX = 0) {
	const text = 'SOFTWARE DEVELOPER';
	const probe = textPath(mono500, text, 0, 0, size, 0.32);
	const sx = anchorCenter ? centerX - probe.width / 2 : x;
	const t = textPath(mono500, text, sx, baseline, size, 0.32);
	return { svg: `<path d="${t.d}" fill="${c.sub}"/>`, width: t.width };
}

// ---- marks and icon ----
const pad = 2;
writeFileSync(`${OUT}/atikah-mark.svg`, svg(MARK_W + pad * 2, MARK_H + pad * 2, mark(pad, pad, MARK_H, DARK)));
writeFileSync(`${OUT}/atikah-mark-light.svg`, svg(MARK_W + pad * 2, MARK_H + pad * 2, mark(pad, pad, MARK_H, LIGHT)));

const icon = (size) => {
	const h = size * 0.62;
	const w = (h / MARK_H) * MARK_W;
	return svg(size, size, `<rect width="${size}" height="${size}" rx="${size * 0.22}" fill="${DARK.bg}"/>` + mark((size - w) / 2, (size - h) / 2, h, DARK));
};
writeFileSync(`${OUT}/atikah-icon.svg`, icon(64));
writeFileSync('static/favicon.svg', icon(64));

// ---- horizontal lockup ----
function horizontal(c, withBg) {
	const H = 120;
	const mw = (H / MARK_H) * MARK_W;
	const x0 = 40;
	const y0 = 40;
	const wx = x0 + mw + 44;
	const wm = wordmark(wx, y0 + 6, 76, c);
	const sub = subtitle(wx + 2, y0 + H - 4, 19, c);
	const w = Math.ceil(wx + Math.max(wm.width, sub.width) + 40);
	return svg(w, H + y0 * 2, mark(x0, y0, H, c) + wm.svg + sub.svg, withBg ? c.bg : null);
}
writeFileSync(`${OUT}/atikah-logo.svg`, horizontal(DARK, false));
writeFileSync(`${OUT}/atikah-logo-light.svg`, horizontal(LIGHT, false));
writeFileSync(`${OUT}/atikah-logo-on-dark.svg`, horizontal(DARK, true));

// ---- stacked lockup (social profile / cover) ----
function stacked(c) {
	const S = 1080;
	const H = 380;
	const mw = (H / MARK_H) * MARK_W;
	const wmSize = 120;
	const probe = wordmark(0, 0, wmSize, c);
	const wm = wordmark((S - probe.width) / 2, 640, wmSize, c);
	const sub = subtitle(0, 640 + probe.cap + 90, 30, c, true, S / 2);
	return svg(S, S, mark((S - mw) / 2, 170, H, c) + wm.svg + sub.svg, c.bg);
}
writeFileSync(`${OUT}/atikah-logo-stacked.svg`, stacked(DARK));

// ---- PNG exports via headless Chrome ----
const chrome =
	process.env.CHROME_PATH ||
	['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => existsSync(p));

const work = mkdtempSync(join(tmpdir(), 'brand-'));
function png(svgFile, out, w, h, scale = 1, bg = 'transparent') {
	const html = join(work, 'page.html');
	writeFileSync(
		html,
		`<!doctype html><html><body style="margin:0;background:${bg}"><img src="file://${resolve(svgFile)}" width="${w}" height="${h}" style="display:block"></body></html>`
	);
	const args = [
		'--headless=new',
		'--disable-gpu',
		'--hide-scrollbars',
		'--no-first-run',
		`--user-data-dir=${join(work, 'profile')}`,
		'--default-background-color=00000000',
		`--force-device-scale-factor=${scale}`,
		`--window-size=${w},${h}`,
		`--screenshot=${resolve(out)}`,
		`file://${html}`
	];
	try {
		execFileSync(chrome, args, { stdio: 'ignore' });
	} catch {
		execFileSync(chrome, args, { stdio: 'inherit' });
	}
	console.log(`✓ ${out}`);
}

const dims = (file) => {
	const m = readFileSync(file, 'utf8').match(/width="(\d+(?:\.\d+)?)" height="(\d+(?:\.\d+)?)"/);
	return [Math.ceil(+m[1]), Math.ceil(+m[2])];
};

if (chrome) {
	png(`${OUT}/atikah-icon.svg`, `${OUT}/atikah-icon-512.png`, 512, 512);
	png(`${OUT}/atikah-icon.svg`, 'static/apple-touch-icon.png', 180, 180);
	png(`${OUT}/atikah-logo-on-dark.svg`, `${OUT}/atikah-logo-on-dark.png`, ...dims(`${OUT}/atikah-logo-on-dark.svg`), 2);
	png(`${OUT}/atikah-logo-light.svg`, `${OUT}/atikah-logo-light.png`, ...dims(`${OUT}/atikah-logo-light.svg`), 2, '#ffffff');
	png(`${OUT}/atikah-logo-stacked.svg`, `${OUT}/atikah-logo-stacked.png`, 1080, 1080);

	// Link preview image (1200×630)
	const ogMark = mark(0, 0, 300, DARK);
	const ogHtml = join(work, 'og.html');
	const fontUrl = (w) => `file://${resolve(`node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${w}-normal.woff2`)}`;
	const sansUrl = (w) => `file://${resolve(`node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-${w}-normal.woff2`)}`;
	writeFileSync(
		ogHtml,
		`<!doctype html><html><head><style>
@font-face{font-family:M;src:url(${fontUrl(500)});font-weight:500}
@font-face{font-family:S;src:url(${sansUrl(600)});font-weight:600}
@font-face{font-family:S;src:url(${sansUrl(400)});font-weight:400}
*{margin:0;box-sizing:border-box}html,body{width:1200px;height:630px}
body{background:#0a0d12;color:#e6edf3;font-family:S,sans-serif;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(31,40,51,.6) 1px,transparent 1px),linear-gradient(to bottom,rgba(31,40,51,.6) 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(ellipse at 25% 40%,#000 30%,transparent 80%)}
.wrap{position:relative;display:flex;align-items:center;gap:72px;height:100%;padding:0 84px}
.pill{display:inline-flex;align-items:center;gap:12px;border:1px solid #2a3441;background:#10151c;border-radius:999px;padding:9px 18px;font-family:M;font-size:17px;letter-spacing:.18em;text-transform:uppercase;color:#9aa7b4}
.dot{width:10px;height:10px;border-radius:50%;background:#3fb950}
h1{margin-top:26px;font-size:80px;font-weight:600;letter-spacing:-.02em;line-height:1}
.tag{margin-top:18px;font-size:34px;color:#9aa7b4}.tag b{color:#f5a524;font-weight:600}
.chips{margin-top:40px;display:flex;gap:10px;flex-wrap:wrap}
.chip{font-family:M;font-size:19px;color:#9aa7b4;border:1px solid #1f2833;background:#10151c;border-radius:6px;padding:7px 13px}
.chip.hi{color:#f5a524;border-color:rgba(245,165,36,.5);background:rgba(245,165,36,.1)}
</style></head><body><div class="grid"></div><div class="wrap">
<svg width="${((300 / MARK_H) * MARK_W).toFixed(0)}" height="300" viewBox="0 0 ${((300 / MARK_H) * MARK_W).toFixed(2)} 300">${ogMark}</svg>
<div><div class="pill"><span class="dot"></span>Full-stack &amp; AI developer · Malaysia</div>
<h1>Nurfatin Atikah</h1><p class="tag">Builds reliable tools for teams <b>on the ground.</b></p>
<div class="chips"><span class="chip">Laravel</span><span class="chip">SvelteKit</span><span class="chip">Cloudflare</span><span class="chip">RAG</span><span class="chip">Gemini · Veo</span><span class="chip hi">🏆 MyRapid Hack 2023</span></div></div>
</div></body></html>`
	);
	execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${join(work, 'profile')}`, '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${resolve('static/og.png')}`, `file://${ogHtml}`], { stdio: 'ignore' });
	console.log('✓ static/og.png');
} else {
	console.warn('Chrome not found: SVGs written, PNGs skipped. Set CHROME_PATH to export PNGs.');
}
rmSync(work, { recursive: true, force: true });
console.log(`✓ SVGs in ${OUT}/ and static/favicon.svg`);
