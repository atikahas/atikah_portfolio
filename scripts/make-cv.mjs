// Renders /resume and /cv to static/resume.pdf and static/cv.pdf with headless Chrome.
//
//   npm run cv
//
// Steps: build the site → serve it with `vite preview` → print each page to PDF
// → build again so build/ ships the fresh PDFs → run the ATS check. Set CHROME_PATH if Chrome lives
// somewhere unusual.

import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const PORT = 4791;
const BASE = `http://localhost:${PORT}`;
const docs = [
	{ route: '/resume', out: 'static/resume.pdf' },
	{ route: '/cv', out: 'static/cv.pdf' }
];

const chrome =
	process.env.CHROME_PATH ||
	[
		'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
		'/usr/bin/google-chrome',
		'/usr/bin/chromium',
		'/usr/bin/chromium-browser'
	].find((p) => existsSync(p));

if (!chrome) {
	console.error('Chrome not found. Set CHROME_PATH to your Chrome or Chromium binary.');
	process.exit(1);
}

const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' });

async function waitFor(url, tries = 40) {
	for (let i = 0; i < tries; i++) {
		try {
			const res = await fetch(url);
			if (res.ok) return;
		} catch {}
		await new Promise((r) => setTimeout(r, 250));
	}
	throw new Error(`Preview server did not start at ${url}`);
}

run('npx', ['vite', 'build']);

const profileDir = mkdtempSync(join(tmpdir(), 'cv-chrome-'));
// detached → own process group, so killing it also stops the vite child that npx starts.
const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore', detached: true });
try {
	await waitFor(`${BASE}/cv`);
	for (const { route, out } of docs) {
		const args = [
			'--headless=new',
			'--disable-gpu',
			'--no-first-run',
			'--no-pdf-header-footer',
			'--virtual-time-budget=8000',
			// Own throwaway profile, so a Chrome window that is already open can't collide with it.
			`--user-data-dir=${profileDir}`,
			`--print-to-pdf=${resolve(out)}`,
			`${BASE}${route}`
		];
		// Headless Chrome on macOS occasionally exits non-zero on start-up; one retry covers it.
		try {
			execFileSync(chrome, args, { stdio: 'ignore' });
		} catch {
			await new Promise((r) => setTimeout(r, 1000));
			execFileSync(chrome, args, { stdio: 'inherit' });
		}
		console.log(`✓ ${out}`);
	}
} finally {
	try {
		process.kill(-preview.pid);
	} catch {}
	rmSync(profileDir, { recursive: true, force: true });
}

run('npx', ['vite', 'build']);

// ATS readiness check (needs python3 + pypdf). Skipped with a note if unavailable.
try {
	execFileSync('python3', ['scripts/check-cv.py'], { stdio: 'inherit' });
} catch (err) {
	if (err.status === 2 || err.code === 'ENOENT') console.warn('ATS check skipped: install pypdf (python3 -m pip install pypdf) to enable it.');
	else process.exitCode = 1;
}
