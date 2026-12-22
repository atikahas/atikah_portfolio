<script>
	import { SITE_URL, profile, resumeSkills, languages, caseStudies, moreWork, experience, awards, education, contactLinks } from '$lib/content.js';

	// Static (non-variable) font files, bundled locally. Chrome embeds these as
	// TrueType in the PDF. The variable IBM Plex Sans that Google Fonts serves
	// prints as Type 3, which ATS parsers extract with broken spacing
	// ("atikahsubari@ gm ail.com").
	import sans400 from '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2?url';
	import sans600 from '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2?url';
	import sans700 from '@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2?url';
	import mono400 from '@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2?url';
	import PixelMark from '$lib/brand/PixelMark.svelte';

	/** @type {{ variant: 'resume' | 'cv' }} */
	let { variant } = $props();

	const full = variant === 'cv';

	const fontFaces = [
		['Resume Sans', sans400, 400],
		['Resume Sans', sans600, 600],
		['Resume Sans', sans700, 700],
		['Resume Mono', mono400, 400]
	]
		.map(([family, src, weight]) => `@font-face{font-family:'${family}';src:url(${src}) format('woff2');font-weight:${weight};font-style:normal;font-display:block}`)
		.join('');

	// The resume keeps three projects so it fits one page at a readable size; the CV lists all of them.
	const resumeProjects = ['RAG Halal Assistant', 'SenangViral', 'AskDoctor'];
	const projects = full ? caseStudies : caseStudies.filter((p) => resumeProjects.includes(p.name));

	// On the 1-page resume, the websites flagged `resume: true` in moreWork become one AGA bullet.
	const resumeSites = moreWork.filter((w) => w.resume && w.link);

	const contactLabel = { email: 'Email', whatsapp: 'WhatsApp', linkedin: 'LinkedIn', portfolio: 'Portfolio' };
	const contacts = [
		...contactLinks.map((c) => ({ label: contactLabel[c.label] ?? c.label, value: c.value, href: c.href })),
		...(SITE_URL ? [{ label: 'Portfolio', value: SITE_URL.replace(/^https?:\/\//, ''), href: SITE_URL }] : [])
	];

	// ATS parsers read dates as "Mon YYYY – Mon YYYY" or "– Present".
	const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
	const period = (p) =>
		p
			.replace(/\s*→\s*now/, ' – Present')
			.replace(/\s*→\s*/, ' – ')
			.replace(/(\d{4})-(\d{2})/g, (_, y, m) => `${MONTHS[+m - 1]} ${y}`);

	// Keep extracted text to plain characters that every parser handles.
	const plain = (s) => s.replace(/×/g, 'x').replace(/\s*→\s*/g, ' to ');
</script>

<svelte:head>
	<title>{profile.name} – {full ? 'CV' : 'Resume'}</title>
	<meta name="robots" content="noindex" />
	{@html `<style>${fontFaces}</style>`}
</svelte:head>

<div class="screen">
	<article class="doc" class:cv={full}>
		<header class="head">
			<div class="who">
				<PixelMark class="mark" cursor="#b45309" title="" />
				<div>
				<h1>{profile.name}</h1>
				<p class="title">{profile.title}</p>
				<p class="loc">{profile.location}</p>
				</div>
			</div>
			<ul class="contacts">
				{#each contacts as c}
					<li>
						<span class="k">{c.label}:</span>
						{#if c.href}<a href={c.href}>{c.value}</a>{:else}<span>{c.value}</span>{/if}
					</li>
				{/each}
			</ul>
		</header>

		<section>
			<h2>Summary</h2>
			<p>{profile.summary}</p>
		</section>

		<section>
			<h2>Skills</h2>
			<dl class="skills">
				{#each resumeSkills as s}
					<dt>{s.group}:</dt>
					<dd>{s.items}</dd>
				{/each}
				<dt>Languages:</dt>
				<dd>{languages}</dd>
			</dl>
		</section>

		<section>
			<h2>Work Experience</h2>
			{#each experience as role, ri}
				<div class="item">
					<div class="row">
						<h3>{role.role}</h3>
						<span class="when">{period(role.period)}</span>
					</div>
					<p class="org">{role.company}{role.location ? ` | ${role.location}` : ''}</p>
					<ul>
						{#each full ? role.points : role.points.slice(0, ri === 0 ? 4 : 2) as pt}<li>{plain(pt)}</li>{/each}
						{#if !full && ri === 0 && resumeSites.length}
							<li>
								Designed and maintain corporate websites:
								{#each resumeSites as w, i}<a href={w.link}>{w.link.replace(/^https?:\/\//, '')}</a>{i < resumeSites.length - 2 ? ', ' : i === resumeSites.length - 2 ? ' and ' : ''}{/each}
								(Laravel).
							</li>
						{/if}
					</ul>
				</div>
			{/each}
		</section>

		<section>
			<h2>Projects</h2>
			{#each projects as p}
				{@const who = p.role ? [p.role, p.team].filter(Boolean).join(', ') : ''}
				<div class="item project">
					<div class="row">
						<h3>{p.name}</h3>
						{#if p.period}<span class="when">{p.period}</span>{/if}
					</div>
					{#if who || p.link}
						<p class="meta">
							{who}{#if who && p.link}{' | '}{/if}{#if p.link}<a href={p.link}>{p.link.replace(/^https?:\/\//, '')}</a>{/if}
						</p>
					{/if}
					<p>{plain(p.cv)}</p>
					{#if full}<p class="stack">Tech: {p.stack.join(', ')}</p>{/if}
				</div>
			{/each}
			{#if full && moreWork.length}
				<div class="item">
					<h3>Other work</h3>
					<ul>
						{#each moreWork as w}<li>{w.name}{#if w.link}{' ('}<a href={w.link}>{w.link.replace(/^https?:\/\//, '')}</a>{')'}{/if}: {plain(w.what)}.</li>{/each}
					</ul>
				</div>
			{/if}
		</section>

		<section>
			<h2>Awards</h2>
			{#each awards as a}
				<div class="item">
					<div class="row">
						<h3>{a.titles.join(' and ')}</h3>
						<span class="when">{period(a.date.slice(0, 7))}</span>
					</div>
					<p class="org">{plain(a.event).replace(/\s*·\s*/g, ', ')}</p>
					<p>{a.category}.{full ? ` ${plain(a.detail)}` : ''}</p>
				</div>
			{/each}
		</section>

		<section>
			<h2>Education</h2>
			{#each education as e}
				<div class="item">
					<div class="row">
						<h3>{e.program.replace(/\s*·\s*/, ', ')}</h3>
						<span class="when">{e.period.replace(/\s*–\s*/, ' – ')}</span>
					</div>
					<p class="org">{e.institution}</p>
				</div>
			{/each}
		</section>

	</article>
</div>

<style>
	/* Print-first document. Plain colours (not the site theme) so it reads the
	   same on screen, in print, and in ATS text extraction. Single column,
	   standard section names, no tables, no text in headers/footers. */
	:global(html),
	:global(body) {
		background: #e9ecef !important;
		color-scheme: light;
	}

	@page {
		size: A4;
		margin: 10mm 13mm;
	}

	.screen {
		padding: 32px 16px;
	}

	.doc {
		--ink: #111827;
		--muted: #374151;
		--accent: #1e3a8a; /* navy: stays dark in grayscale print */
		--rule: #e5e7eb;
		box-sizing: border-box;
		max-width: 210mm;
		min-height: 297mm;
		margin: 0 auto;
		padding: 10mm 13mm;
		background: #fff;
		color: var(--ink);
		font-family: 'Resume Sans', Arial, Helvetica, sans-serif;
		font-size: 10pt;
		line-height: 1.3;
		box-shadow: 0 1px 3px rgb(0 0 0 / 0.12);
		font-variant-ligatures: none;
	}

	@media print {
		:global(html),
		:global(body) {
			background: #fff !important;
		}
		.screen {
			padding: 0;
		}
		.doc {
			max-width: none;
			min-height: 0;
			padding: 0;
			box-shadow: none;
		}
	}

	.head {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		padding-bottom: 8px;
		border-bottom: 2px solid var(--ink);
	}
	.who {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.who :global(.mark) {
		flex-shrink: 0;
		height: 12.5mm;
		width: auto;
		color: var(--accent);
	}
	h1 {
		margin: 0;
		white-space: nowrap;
		font-size: 22pt;
		font-weight: 600;
		line-height: 1.1;
	}
	.title {
		margin: 4px 0 0;
		font-size: 12pt;
		color: var(--accent);
		font-weight: 600;
	}
	.loc {
		margin: 1px 0 0;
		color: var(--muted);
	}
	.contacts {
		list-style: none;
		margin: 0;
		padding: 0;
		font-size: 9.6pt;
		text-align: right;
		white-space: nowrap;
	}
	.contacts .k {
		color: var(--muted);
		margin-right: 4px;
	}
	a {
		color: inherit;
		text-decoration: none;
	}

	section {
		margin-top: 7px;
	}
	h2 {
		margin: 0 0 4px;
		padding-bottom: 2px;
		font-size: 9.8pt;
		font-weight: 700;
		text-transform: uppercase;
		color: var(--accent);
		border-bottom: 1px solid var(--rule);
	}
	h3 {
		margin: 0;
		font-size: 10.6pt;
		font-weight: 600;
	}
	p {
		margin: 0;
	}
	.org {
		color: var(--muted);
	}
	ul {
		margin: 2px 0 0;
		padding-left: 14px;
		list-style: disc;
	}
	li {
		margin: 1px 0;
	}
	li::marker {
		color: var(--accent);
	}

	.row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px;
	}
	.when {
		flex-shrink: 0;
		font-size: 9.6pt;
		color: var(--muted);
	}
	.item + .item {
		margin-top: 4px;
	}
	.meta {
		font-size: 9.4pt;
		color: var(--accent);
	}
	.stack {
		font-family: 'Resume Mono', monospace;
		font-size: 8.8pt;
		color: var(--muted);
	}

	.skills {
		display: grid;
		grid-template-columns: 35mm 1fr;
		gap: 2px 10px;
		margin: 0;
	}
	.skills dt {
		font-weight: 600;
	}
	.skills dd {
		margin: 0;
	}

	.cv .item {
		break-inside: avoid;
	}
	.cv section {
		margin-top: 12px;
	}

	@media (max-width: 640px) {
		.head,
		.row {
			flex-direction: column;
		}
		.contacts {
			text-align: left;
		}
		.skills {
			grid-template-columns: 1fr;
		}
		.doc {
			padding: 20px 16px;
			min-height: 0;
		}
	}
</style>
