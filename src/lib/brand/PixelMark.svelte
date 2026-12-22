<script>
	import { pixelRects, CELL, RADIUS, MARK_W, MARK_H } from './pixel.js';

	/**
	 * Pixels use currentColor so the mark follows the surrounding text colour;
	 * the cursor pixel takes `cursor` (defaults to the site's signal colour).
	 * Pass title="" when the name is already written next to the mark (decorative).
	 * @type {{ class?: string, cursor?: string, title?: string }}
	 */
	let { class: cls = '', cursor = 'var(--color-signal, #f5a524)', title = 'ATIKAH' } = $props();

	const rects = pixelRects();
</script>

<svg
	class={cls}
	viewBox="0 0 {MARK_W} {MARK_H}"
	role={title ? 'img' : undefined}
	aria-label={title || undefined}
	aria-hidden={title ? undefined : 'true'}
	xmlns="http://www.w3.org/2000/svg"
>
	{#each rects as p}
		<rect x={p.x} y={p.y} width={CELL} height={CELL} rx={RADIUS} fill={p.cursor ? cursor : 'currentColor'} />
	{/each}
</svg>
