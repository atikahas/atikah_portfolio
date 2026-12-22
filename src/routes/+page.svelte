<svelte:head>
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />

	<!-- Link previews (LinkedIn, WhatsApp, X, Slack) -->
	<meta property="og:type" content="website" />
	<meta property="og:title" content={seo.title} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:image" content={seo.image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Nurfatin Atikah, Full-Stack & AI Developer" />
	{#if SITE_URL}
		<meta property="og:url" content={SITE_URL} />
		<link rel="canonical" href={SITE_URL} />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seo.title} />
	<meta name="twitter:description" content={seo.description} />
	<meta name="twitter:image" content={seo.image} />
</svelte:head>

<script>
	import { onMount } from 'svelte';
	import PixelMark from '$lib/brand/PixelMark.svelte';

	import { SITE_URL, CV_URL, RESUME_URL, summaries, skills, caseStudies, moreWork, experience, awards, education, contactLinks } from '$lib/content.js';

	const seo = {
		title: 'Nurfatin Atikah · Full-Stack & AI Developer',
		description:
			'Full-stack and AI developer in Malaysia building Laravel and SvelteKit platforms, RAG chatbots, and generative AI products for civic, healthcare, and enterprise teams.',
		image: `${SITE_URL}/og.png`
	};

	let menuOpen = $state(false);
	let theme = $state('dark');

	const themeColors = { dark: '#0a0d12', light: '#f5f6f8' };

	const applyThemeColor = (t) => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[t]);

	onMount(() => {
		const saved = document.documentElement.dataset.theme;
		const media = window.matchMedia('(prefers-color-scheme: light)');
		theme = saved === 'light' || saved === 'dark' ? saved : media.matches ? 'light' : 'dark';
		applyThemeColor(theme);

		// Follow OS changes until the visitor picks a theme themselves
		const onChange = (e) => {
			if (document.documentElement.dataset.theme) return;
			theme = e.matches ? 'light' : 'dark';
			applyThemeColor(theme);
		};
		media.addEventListener('change', onChange);
		return () => media.removeEventListener('change', onChange);
	});

	const toggleTheme = () => {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		applyThemeColor(theme);
		try {
			localStorage.setItem('theme', theme);
		} catch {}
	};

	const navLinks = [
		{ href: '#capabilities', label: 'Capabilities' },
		{ href: '#work', label: 'Work' },
		{ href: '#workflow', label: 'AI workflow' },
		{ href: '#experience', label: 'Experience' },
		{ href: '#contact', label: 'Contact' }
	];

	const terminal = [
		{ cmd: 'whoami', out: 'nurfatin atikah · software developer' },
		{ cmd: 'cat stack.txt', out: 'laravel  sveltekit  react  cloudflare  tailwind' },
		{ cmd: 'ls ai/', out: 'gemini/  veo/  rag/  workers-ai/  claude-code/' },
		{ cmd: 'status', out: 'remote-ready · MY / SEA', ok: true }
	];

	const metrics = [
		{ value: '5+', label: 'years shipping production systems', note: 'since Sept 2021' },
		{ value: '7 → 1', label: 'claim documents merged into one PDF', note: 'JomPantau monthly packs' },
		{ value: '2×', label: 'awards at MyRapid Hack 2023', note: 'Winner · Best Visualization' },
		{ value: '30+', label: 'news outlets monitored', note: 'Beritafy risk console' }
	];

	const ragModes = [
		{
			label: 'A · self-hosted — proposed by UTM',
			runtime: ['qdrant', 'ollama', 'fastapi'],
			steps: [
				{ step: 'PDF + OCR', detail: 'pymupdf · easyocr' },
				{ step: 'BM25 + Vector', detail: 'keyword · bge-m3' },
				{ step: 'RRF fusion', detail: 'rank merge' },
				{ step: 'Rerank', detail: 'cross-encoder' },
				{ step: 'Answer', detail: 'LLM + sources' }
			]
		},
		{
			label: 'B · serverless on cloudflare — proposed & built by me',
			runtime: ['r2', 'workers ai', 'vectorize'],
			steps: [
				{ step: 'Upload', detail: 'R2 bucket' },
				{ step: 'Extract', detail: 'Worker · unpdf' },
				{ step: 'Embed', detail: 'Workers AI · bge-m3' },
				{ step: 'Index', detail: 'Vectorize · per topic' }
			]
		}
	];

	const workflow = [
		{
			title: 'Spec in hours, not weeks',
			body: 'Client briefs become clickable mockups and written plans with Claude, so stakeholders react to something real on day one.'
		},
		{
			title: 'Build alongside agents',
			body: 'Claude Code works inside each repo with a CLAUDE.md that records conventions, pinned versions, and security rules. I review, test, and own every merge.'
		},
		{
			title: 'Put models in the product',
			body: 'Gemini, Veo, and Google TTS sit behind queues and credit ledgers. RAG over private documents when an answer must cite its source.'
		},
		{
			title: 'Hand over properly',
			body: 'User guides, comparison docs, and slide decks come out of the same repo, so clients get training material on launch day.'
		}
	];

	const pad = (n) => String(n).padStart(2, '0');
</script>

{#snippet sectionHead(index, label, title, sub)}
	<div class="flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
		<div>
			<p class="font-mono text-xs text-signal">{index} <span class="text-dim">// {label}</span></p>
			<h2 class="mt-2 text-2xl font-semibold tracking-tight text-fg md:text-3xl">{title}</h2>
		</div>
		{#if sub}<p class="max-w-md text-sm text-muted">{sub}</p>{/if}
	</div>
{/snippet}

<div class="relative min-h-screen overflow-x-clip bg-ink text-fg">
	<div class="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[720px]" aria-hidden="true"></div>

	<header class="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur">
		<div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
			<a href="#about" class="inline-flex items-center gap-2.5 font-mono text-sm text-fg" aria-label="Atikah, back to top">
				<PixelMark class="h-6 w-auto text-fg" title="" /><span class="font-semibold tracking-[0.12em]">ATIKAH</span><span class="caret"></span>
			</a>
			<nav class="hidden items-center gap-6 font-mono text-xs text-muted md:flex" aria-label="Primary">
				{#each navLinks as link}
					<a class="transition hover:text-fg" href={link.href}>{link.label.toLowerCase()}</a>
				{/each}
			</nav>
			<div class="flex items-center gap-2">
				<a
					class="hidden rounded-md border border-line-strong px-3 py-1.5 font-mono text-xs text-fg transition hover:border-signal hover:text-signal sm:inline-flex"
					href="mailto:atikahsubari@gmail.com">contact ↗</a
				>
				<button
					type="button"
					class="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-3 py-1.5 font-mono text-xs text-fg transition hover:border-signal hover:text-signal"
					aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
					onclick={toggleTheme}
				>
					<span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
					<span class="hidden sm:inline">{theme === 'dark' ? 'light' : 'dark'}</span>
				</button>
				<button
					type="button"
					class="rounded-md border border-line-strong px-3 py-1.5 font-mono text-xs text-fg md:hidden"
					aria-expanded={menuOpen}
					aria-controls="mobile-nav"
					onclick={() => (menuOpen = !menuOpen)}>{menuOpen ? 'close' : 'menu'}</button
				>
			</div>
		</div>
		{#if menuOpen}
			<nav id="mobile-nav" class="border-t border-line px-4 py-3 md:hidden" aria-label="Mobile">
				<ul class="flex flex-col gap-1 font-mono text-sm">
					{#each navLinks as link}
						<li><a class="block py-2 text-muted hover:text-fg" href={link.href} onclick={() => (menuOpen = false)}>→ {link.label.toLowerCase()}</a></li>
					{/each}
				</ul>
			</nav>
		{/if}
	</header>

	<main class="relative mx-auto flex max-w-6xl flex-col gap-28 px-4 pb-28 pt-14 md:px-6 md:pt-20">
		<!-- HERO -->
		<section id="about" class="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
			<div class="space-y-7">
				<p class="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted sm:tracking-[0.2em]">
					<span class="h-1.5 w-1.5 rounded-full bg-ok"></span>
					Full-stack & AI developer · Klang, MY
				</p>
				<div class="space-y-3">
					<h1 class="text-5xl font-semibold leading-[1.02] tracking-tight text-fg md:text-7xl">Nurfatin Atikah</h1>
					<p class="text-2xl font-medium leading-snug tracking-tight text-muted md:text-3xl">
						Builds reliable tools for teams <span class="text-signal">on the ground.</span>
					</p>
				</div>
				<ul class="space-y-3 text-[15px] text-muted">
					{#each summaries as item}
						<li class="flex gap-3">
							<span class="mt-[0.55em] h-1.5 w-1.5 flex-shrink-0 rounded-sm bg-signal"></span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>
				<div class="flex flex-wrap gap-3">
					<a class="rounded-md bg-signal px-5 py-2.5 text-sm font-semibold text-on-signal transition hover:brightness-110" href="#work">View case studies</a>
					{#if RESUME_URL}
						<a class="rounded-md border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-fg" href={RESUME_URL} download="Nurfatin-Atikah-Resume.pdf">Resume ↓</a>
					{/if}
					{#if CV_URL}
						<a class="rounded-md border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-fg" href={CV_URL} download="Nurfatin-Atikah-CV.pdf">Full CV ↓</a>
					{/if}
				</div>
			</div>

			<div class="overflow-hidden rounded-xl border border-line-strong bg-panel shadow-2xl shadow-shade">
				<div class="flex items-center gap-2 border-b border-line bg-panel-2 px-4 py-2.5">
					<span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"></span>
					<span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]"></span>
					<span class="h-2.5 w-2.5 rounded-full bg-[#28c840]"></span>
					<span class="ml-3 font-mono text-xs text-dim">atikah — zsh</span>
				</div>
				<div class="space-y-4 p-5 font-mono text-[13px] leading-relaxed">
					{#each terminal as line}
						<div>
							<p><span class="text-ok">➜</span> <span class="text-info">~</span> <span class="text-fg">{line.cmd}</span></p>
							<p class="pl-4 text-muted">
								{#if line.ok}<span class="text-ok">●</span>{/if}
								{line.out}
							</p>
						</div>
					{/each}
					<p><span class="text-ok">➜</span> <span class="text-info">~</span> <span class="caret"></span></p>
				</div>
			</div>
		</section>

		<!-- METRICS -->
		<section aria-label="Key numbers" class="-mt-12 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4" style="gap:1px">
			{#each metrics as m}
				<div class="bg-panel p-5 md:p-6">
					<p class="font-mono text-3xl font-semibold tracking-tight text-fg md:text-4xl">{m.value}</p>
					<p class="mt-2 text-sm text-muted">{m.label}</p>
					<p class="mt-1 font-mono text-[11px] uppercase tracking-wider text-dim">{m.note}</p>
				</div>
			{/each}
		</section>

		<!-- CAPABILITIES -->
		<section id="capabilities" class="space-y-8">
			{@render sectionHead('01', 'capabilities', 'What I bring to a team', 'Six areas I work in every week, with the tools behind each one.')}
			<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each skills as skill, i}
					<article class="group flex flex-col rounded-xl border border-line bg-panel p-5 transition hover:border-line-strong">
						<p class="font-mono text-xs text-dim group-hover:text-signal">[{pad(i + 1)}]</p>
						<h3 class="mt-3 text-base font-semibold text-fg">{skill.title}</h3>
						<p class="mt-2 flex-1 text-sm leading-relaxed text-muted">{skill.description}</p>
						<div class="mt-5 flex flex-wrap gap-1.5">
							{#each skill.tools as tool}
								<span class="rounded border border-line bg-ink px-2 py-0.5 font-mono text-[11px] text-muted">{tool}</span>
							{/each}
						</div>
					</article>
				{/each}
			</div>
		</section>

		<!-- CASE STUDIES -->
		<section id="work" class="space-y-10">
			{@render sectionHead('02', 'case studies', 'Selected work', 'Each one starts with a real problem. Screenshots use demo data where the client’s data is private.')}

			<div class="space-y-16 md:space-y-20">
				{#each caseStudies as cs, i}
					<article class="grid gap-6 md:grid-cols-12 md:items-center md:gap-10">
						<!-- media -->
						<div class={`md:col-span-7 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
							<div class="overflow-hidden rounded-xl border border-line-strong bg-panel shadow-xl shadow-shade">
								<div class="flex items-center gap-2 border-b border-line bg-panel-2 px-3 py-2">
									<span class="h-2 w-2 rounded-full bg-line-strong"></span>
									<span class="h-2 w-2 rounded-full bg-line-strong"></span>
									<span class="h-2 w-2 rounded-full bg-line-strong"></span>
									<span class="ml-2 truncate rounded bg-ink px-2 py-0.5 font-mono text-[11px] text-dim">{cs.host}</span>
								</div>
								{#if cs.diagram}
									<div class="flex min-h-[22rem] flex-col justify-center gap-7 bg-ink p-5 md:aspect-[16/10] md:p-7">
										{#each ragModes as mode}
											<div class="space-y-3">
												<div class="flex flex-wrap items-center justify-between gap-2">
													<p class="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">{mode.label}</p>
													<div class="flex gap-1.5 font-mono text-[10px] text-muted">
														{#each mode.runtime as r}
															<span class="rounded border border-line bg-panel px-1.5 py-0.5"><span class="text-ok">●</span> {r}</span>
														{/each}
													</div>
												</div>
												<ol class="grid grid-cols-2 gap-2 sm:flex sm:items-stretch sm:gap-0">
													{#each mode.steps as node, n}
														{@const last = n === mode.steps.length - 1}
														<li class="flex sm:flex-1">
															<div class={`flex-1 rounded-lg border px-3 py-2.5 ${last ? 'border-signal/60 bg-signal/10' : 'border-line-strong bg-panel'}`}>
																<p class={`font-mono text-xs font-semibold ${last ? 'text-signal' : 'text-fg'}`}>{node.step}</p>
																<p class="mt-1 font-mono text-[10px] text-dim">{node.detail}</p>
															</div>
														</li>
														{#if !last}
															<li class="hidden items-center px-1 font-mono text-dim sm:flex" aria-hidden="true">→</li>
														{/if}
													{/each}
												</ol>
											</div>
										{/each}
									</div>
								{:else}
									<img class="aspect-[16/10] w-full object-cover object-top" src={cs.image} alt={cs.alt} loading="lazy" />
								{/if}
							</div>
						</div>

						<!-- text -->
						<div class={`md:col-span-5 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
							<p class="font-mono text-xs text-dim"><span class="text-signal">{pad(i + 1)}</span> / {pad(caseStudies.length)} · {cs.kicker}</p>
							<h3 class="mt-2 text-2xl font-semibold tracking-tight text-fg">{cs.name}</h3>
							{#if cs.role || cs.period || cs.team}
								<dl class="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px]">
									{#each [['role', cs.role], ['when', cs.period], ['team', cs.team]] as [k, v]}
										{#if v}
											<div class="flex gap-1.5"><dt class="text-dim">{k}</dt><dd class="text-fg">{v}</dd></div>
										{/if}
									{/each}
								</dl>
							{/if}

							<dl class="mt-5 space-y-4 text-sm leading-relaxed">
								<div>
									<dt class="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Problem</dt>
									<dd class="mt-1 text-muted">{cs.problem}</dd>
								</div>
								<div>
									<dt class="font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Built</dt>
									<dd class="mt-1 text-muted">{cs.built}</dd>
								</div>
							</dl>

							<ul class="mt-5 space-y-1.5 font-mono text-xs text-fg">
								{#each cs.signals as s}
									<li class="flex gap-2"><span class="text-signal">▸</span>{s}</li>
								{/each}
							</ul>

							<div class="mt-5 flex flex-wrap gap-1.5">
								{#each cs.stack as t}
									<span class="rounded border border-line bg-panel px-2 py-0.5 font-mono text-[11px] text-muted">{t}</span>
								{/each}
							</div>

							{#if cs.link}
								<a class="mt-6 inline-flex items-center gap-2 font-mono text-xs text-signal hover:underline" href={cs.link} target="_blank" rel="noreferrer">
									open {cs.host} <span aria-hidden="true">↗</span>
								</a>
							{/if}
						</div>
					</article>
				{/each}
			</div>

			<!-- MORE WORK -->
			<div class="overflow-hidden rounded-xl border border-line bg-panel">
				<div class="border-b border-line px-5 py-3 font-mono text-xs text-dim">$ ls more-work/ <span class="text-muted">· {moreWork.length} items</span></div>
				<ul class="divide-y divide-line">
					{#each moreWork as w}
						<li class="grid gap-1 px-5 py-4 md:grid-cols-[14rem_1fr_14rem] md:items-baseline md:gap-6">
							<p class="text-sm font-semibold text-fg">
								{#if w.link}
									<a class="hover:text-signal" href={w.link} target="_blank" rel="noreferrer">{w.name} ↗</a>
								{:else}
									{w.name}
								{/if}
							</p>
							<p class="text-sm text-muted">{w.what}</p>
							<p class="font-mono text-[11px] text-dim md:text-right">{w.stack}</p>
						</li>
					{/each}
				</ul>
			</div>
		</section>

		<!-- AI WORKFLOW -->
		<section id="workflow" class="space-y-8">
			{@render sectionHead('03', 'ai workflow', 'How I build with AI', 'AI speeds up the work. I stay responsible for the architecture, the review, and what ships.')}
			<ol class="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
				{#each workflow as step, i}
					<li class="relative bg-panel p-6">
						<p class="font-mono text-4xl font-semibold text-line-strong">{pad(i + 1)}</p>
						<h3 class="mt-4 text-base font-semibold text-fg">{step.title}</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
					</li>
				{/each}
			</ol>
		</section>

		<!-- EXPERIENCE -->
		<section id="experience" class="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
			<div class="space-y-8">
				{@render sectionHead('04', 'experience', 'Where I’ve worked')}
				<ol class="relative space-y-8 border-l border-line pl-6">
					{#each experience as role}
						<li class="relative">
							<span class="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-signal"></span>
							<p class="font-mono text-xs text-dim">{role.period}</p>
							<h3 class="mt-1 text-lg font-semibold text-fg">{role.role}</h3>
							<p class="text-sm text-muted">{role.company}</p>
							<ul class="mt-3 space-y-2 text-sm text-muted">
								{#each role.points as point}
									<li class="flex gap-3"><span class="font-mono text-dim">-</span><span>{point}</span></li>
								{/each}
							</ul>
						</li>
					{/each}
				</ol>
			</div>

			<div class="space-y-8">
				{@render sectionHead('05', 'recognition', 'Awards')}
				{#each awards as a}
					<article class="rounded-xl border border-signal/40 bg-panel p-5">
						<div class="flex flex-wrap gap-1.5">
							{#each a.titles as t}
								<span class="rounded border border-signal/50 bg-signal/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-signal">🏆 {t}</span>
							{/each}
						</div>
						<h3 class="mt-3 text-base font-semibold text-fg">{a.event}</h3>
						<p class="mt-1 text-sm text-muted">{a.category}</p>
						<p class="mt-3 text-sm leading-relaxed text-muted">{a.detail}</p>
						<div class="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-dim">
							<span>{a.date}</span>
							{#if a.link}
								<a class="text-signal hover:underline" href={a.link} target="_blank" rel="noreferrer">{a.linkLabel} ↗</a>
							{/if}
						</div>
					</article>
				{/each}

				{@render sectionHead('06', 'education', 'Education')}
				<div class="space-y-3">
					{#each education as item}
						<div class="rounded-xl border border-line bg-panel p-5">
							<p class="text-sm font-semibold text-fg">{item.program}</p>
							<p class="mt-1 text-sm text-muted">{item.institution}</p>
							<p class="mt-2 font-mono text-[11px] text-dim">{item.period}</p>
						</div>
					{/each}
				</div>
			</div>
		</section>

		<!-- CONTACT -->
		<section id="contact" class="overflow-hidden rounded-xl border border-line-strong bg-panel">
			<div class="grid grid-cols-1 gap-8 p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
				<div>
					<p class="font-mono text-xs text-signal">07 <span class="text-dim">// contact</span></p>
					<h2 class="mt-2 text-3xl font-semibold tracking-tight text-fg">Let’s talk.</h2>
					<p class="mt-3 max-w-sm text-sm text-muted">Send a note with your context and we’ll line up the next steps.</p>
				</div>
				<ul class="divide-y divide-line rounded-lg border border-line bg-ink font-mono text-sm">
					{#each contactLinks as c}
						<li>
							{#if c.href}
								<a class="flex items-center justify-between gap-4 px-4 py-3 transition hover:bg-panel-2" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
									<span class="text-dim">{c.label}</span>
									<span class="truncate text-fg">{c.value}</span>
								</a>
							{:else}
								<div class="flex items-center justify-between gap-4 px-4 py-3">
									<span class="text-dim">{c.label}</span>
									<span class="truncate text-fg">
										{c.value}
										{#if c.hint}<span class="ml-2 text-[11px] text-dim">· {c.hint}</span>{/if}
									</span>
								</div>
							{/if}
						</li>
					{/each}
				</ul>
			</div>
		</section>
	</main>

	<footer class="border-t border-line">
		<div class="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 font-mono text-xs text-dim md:flex-row md:items-center md:justify-between md:px-6">
			<p>© {new Date().getFullYear()} Nurfatin Atikah Ahmad Subari</p>
			<p>built with SvelteKit · Tailwind · <span class="text-signal">Claude Code</span></p>
		</div>
	</footer>
</div>
