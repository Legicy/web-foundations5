/**
 * @param {string[]} segments
 * @param {unknown} leaf
 */
export function nestFromSegments(segments, leaf) {
	if (segments.length === 0) return leaf
	const [head, ...rest] = segments
	return { [head]: nestFromSegments(rest, leaf) }
}

/** @param {string} text */
export function countLetters(text) {
	/** @type {Record<string, number>} */
	const out = {}
	for (const ch of text.toLowerCase()) {
		if (ch < 'a' || ch > 'z') continue
		out[ch] = (out[ch] ?? 0) + 1
	}
	return out
}

/**
 * @param {Record<string, unknown>[]} items
 * @param {string} key
 */
export function firstByKey(items, key) {
	const seen = new Set()
	const out = []
	for (const row of items) {
		const v = row[key]
		if (seen.has(v)) continue
		seen.add(v)
		out.push(row)
	}
	return out
}

/** @param {{ name: string; score: number }[]} players */
export function namesByTopScore(players) {
	return [...players]
		.sort((a, b) => {
			if (b.score !== a.score) return b.score - a.score
			return a.name.localeCompare(b.name)
		})
		.map((p) => p.name)
}

/**
 * @param {Record<string, unknown>} obj
 * @param {Record<string, string>} renaming
 */
export function renameKeys(obj, renaming) {
	/** @type {Record<string, unknown>} */
	const out = {}
	for (const [k, v] of Object.entries(obj)) {
		const next = renaming[k] ?? k
		out[next] = v
	}
	return out
}
