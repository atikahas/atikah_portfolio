<script>
	import { SITE_URL, profile, resumeSkills, languages, caseStudies, moreWork, experience, awards, education, contactLinks } from '$lib/content.js';

	/** @type {{ variant: 'resume' | 'cv' }} */
	let { variant } = $props();

	const full = variant === 'cv';

	// The resume keeps the four projects that best show range; the CV lists all of them.
	const resumeProjects = ['RAG Halal Assistant', 'SenangViral', 'AskDoctor', 'JomPantau'];
	const projects = full ? caseStudies : caseStudies.filter((p) => resumeProjects.includes(p.name));

	const contacts = [
		...contactLinks.map((c) => ({ label: c.label, value: c.value, href: c.href })),
		...(SITE_URL ? [{ label: 'portfolio', value: SITE_URL.replace(/^https?:\/\//, ''), href: SITE_URL }] : [])
	];

	const period = (p) => p.replace('→ now', '→ Present').replace(/(\d{4})-(\d{2})/g, (_, y, m) => `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]} ${y}`);
</script>

<svelte:head>
	<title>{profile.shortName} · {full ? 'CV' : 'Resume'}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="screen">
	<article class="doc" class:cv={full}>
		<header class="head">
			<div>
				<h1>{profile.name}</h1>
				<p class="title">{profile.title} · {profile.location}</p>
			</div>
			<ul class="contacts">
				{#each contacts as c}
					<li>
						<span class="k">{c.label}</span>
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
					<dt>{s.group}</dt>
					<dd>{s.items}</dd>
				{/each}
			</dl>
		</section>

		<section>
			<h2>Experience</h2>
			{#each experience as role}
				<div class="item">
					<div class="row">
						<h3>{role.role} <span class="at">· {role.company}</span></h3>
						<span class="when">{period(role.period)}</span>
					</div>
					<ul>
						{#each role.points as pt}<li>{pt}</li>{/each}
					</ul>
				</div>
			{/each}
		</section>

		<section>
			<h2>{full ? 'Projects' : 'Selected projects'}</h2>
			{#each projects as p}
				<div class="item project">
					<div class="row">
						<h3>
							{p.name}
							{#if p.link}<a class="link" href={p.link}>{p.link.replace(/^https?:\/\//, '')}</a>{/if}
						</h3>
						{#if p.period}<span class="when">{p.period}</span>{/if}
					</div>
					{#if p.role}
						<p class="meta">{[p.role, p.team].filter(Boolean).join(' · ')}</p>
					{/if}
					<p>{p.cv}</p>
					{#if full}<p class="stack">{p.stack.join(' · ')}</p>{/if}
				</div>
			{/each}
			{#if full && moreWork.length}
				<div class="item">
					<h3>Other work</h3>
					<ul>
						{#each moreWork as w}<li><strong>{w.name}:</strong> {w.what}.</li>{/each}
					</ul>
				</div>
			{/if}
		</section>

		<section>
			<h2>Awards</h2>
			{#each awards as a}
				<div class="item">
					<div class="row">
						<h3>{a.titles.join(' & ')} <span class="at">· {a.event}</span></h3>
						<span class="when">{period(a.date.slice(0, 7))}</span>
					</div>
					<p>{a.category}.{full ? ` ${a.detail}` : ''}</p>
				</div>
			{/each}
		</section>

		<section class="split">
			<div>
				<h2>Education</h2>
				{#each education as e}
					<div class="row">
						<h3>{e.program} <span class="at">· {e.institution}</span></h3>
						<span class="when">{e.period}</span>
					</div>
				{/each}
			</div>
			<div class="lang">
				<h2>Languages</h2>
				<p>{languages}</p>
			</div>
		</section>
	</article>
</div>

<style>
	/* Print-first document. Plain colours (not the site theme) so it reads the
	   same on screen, in print, and in ATS text extraction. */
	:global(html),
	:global(body) {
		background: #e9ecef !important;
		color-scheme: light;
	}

	@page {
		size: A4;
		margin: 11mm 14mm;
	}

	.screen {
		padding: 32px 16px;
	}

	.doc {
		--ink: #111827;
		--muted: #4b5563;
		--accent: #b45309;
		--rule: #e5e7eb;
		box-sizing: border-box;
		max-width: 210mm;
		min-height: 297mm;
		margin: 0 auto;
		padding: 11mm 14mm;
		background: #fff;
		color: var(--ink);
		font-family: 'IBM Plex Sans', system-ui, sans-serif;
		font-size: 9.2pt;
		line-height: 1.36;
		box-shadow: 0 1px 3px rgb(0 0 0 / 0.12);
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
	h1 {
		margin: 0;
		font-size: 21pt;
		font-weight: 600;
		letter-spacing: -0.01em;
		line-height: 1.1;
	}
	.title {
		margin: 4px 0 0;
		font-size: 11pt;
		color: var(--accent);
		font-weight: 500;
	}
	.contacts {
		list-style: none;
		margin: 0;
		padding: 0;
		font-size: 8.6pt;
		text-align: right;
		white-space: nowrap;
	}
	.contacts .k {
		color: var(--muted);
		font-family: 'IBM Plex Mono', monospace;
		font-size: 7.6pt;
		margin-right: 6px;
	}
	a {
		color: inherit;
		text-decoration: none;
	}

	section {
		margin-top: 9px;
	}
	h2 {
		margin: 0 0 4px;
		padding-bottom: 2px;
		font-size: 8.6pt;
		font-weight: 700;
		text-transform: uppercase;
		color: var(--accent);
		border-bottom: 1px solid var(--rule);
	}
	h3 {
		margin: 0;
		font-size: 9.8pt;
		font-weight: 600;
	}
	.at {
		font-weight: 400;
		color: var(--muted);
	}
	p {
		margin: 0;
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
		font-family: 'IBM Plex Mono', monospace;
		font-size: 8pt;
		color: var(--muted);
	}
	.item + .item {
		margin-top: 5px;
	}
	.project p + p {
		margin-top: 1px;
	}
	.link {
		margin-left: 6px;
		font-weight: 400;
		font-family: 'IBM Plex Mono', monospace;
		font-size: 8pt;
		color: var(--accent);
	}
	.meta {
		font-size: 8.6pt;
		color: var(--muted);
	}
	.stack {
		font-family: 'IBM Plex Mono', monospace;
		font-size: 7.8pt;
		color: var(--muted);
	}

	.skills {
		display: grid;
		grid-template-columns: 34mm 1fr;
		gap: 2px 10px;
		margin: 0;
	}
	.skills dt {
		font-weight: 600;
	}
	.skills dd {
		margin: 0;
	}

	.split {
		display: grid;
		grid-template-columns: 1fr 52mm;
		gap: 16px;
	}

	.cv .item {
		break-inside: avoid;
	}
	.cv section {
		margin-top: 13px;
	}

	@media (max-width: 640px) {
		.head,
		.row {
			flex-direction: column;
		}
		.contacts {
			text-align: left;
		}
		.skills,
		.split {
			grid-template-columns: 1fr;
		}
		.doc {
			padding: 20px 16px;
			min-height: 0;
		}
	}
</style>
