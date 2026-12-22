// The ATIKAH pixel mark: a 5×7 pixel "A" whose last pixel is a cursor.
// Shared by the site (PixelMark.svelte), the resume, and scripts/build-brand.mjs.

export const PIXEL_A = [
	'.###.',
	'#...#',
	'#...#',
	'#####',
	'#...#',
	'#...#',
	'#...#'
];

// Grid units: each pixel is CELL wide with GAP between pixels.
export const CELL = 4;
export const GAP = 1;
export const RADIUS = 0.6;
export const MARK_W = PIXEL_A[0].length * (CELL + GAP) - GAP; // 24
export const MARK_H = PIXEL_A.length * (CELL + GAP) - GAP; // 34

/** Pixel rectangles in grid units. The bottom-right pixel is flagged as the cursor. */
export function pixelRects() {
	const rects = [];
	const lastRow = PIXEL_A.length - 1;
	const lastCol = PIXEL_A[0].length - 1;
	PIXEL_A.forEach((row, r) =>
		[...row].forEach((c, col) => {
			if (c !== '#') return;
			rects.push({ x: col * (CELL + GAP), y: r * (CELL + GAP), cursor: r === lastRow && col === lastCol });
		})
	);
	return rects;
}

/** SVG markup for the pixels, offset by (ox, oy) and scaled by s. */
export function pixelSvg({ ox = 0, oy = 0, s = 1, fill, cursor }) {
	return pixelRects()
		.map(
			(p) =>
				`<rect x="${(ox + p.x * s).toFixed(2)}" y="${(oy + p.y * s).toFixed(2)}" width="${(CELL * s).toFixed(2)}" height="${(CELL * s).toFixed(2)}" rx="${(RADIUS * s).toFixed(2)}" fill="${p.cursor ? cursor : fill}"/>`
		)
		.join('');
}
