/**
 * @param {Array<Record<string, unknown> & { id: string | number }>} items
 */
export function keyById(items) {
	/** @type {Record<string, Record<string, unknown> & { id: string | number }>} */
	const out = {}
	for (const row of items) {
		out[String(row.id)] = row
	}
	return out
}

/** @param {Array<Record<string, unknown> & { category: string }>} items */
export function groupByCategory(items) {
	/** @type {Record<string, Array<Record<string, unknown> & { category: string }>>} */
	const out = {}
	for (const row of items) {
		const c = row.category
		if (!out[c]) out[c] = []
		out[c].push(row)
	}
	return out
}

/**
 * @param {Record<string, unknown>} a
 * @param {Record<string, unknown>} b
 */
export function mergeShallow(a, b) {
	return { ...a, ...b }
}

/**
 * @param {Record<string, number>} obj
 * @param {(value: number, key: string) => number} fn
 */
export function mapValues(obj, fn) {
	return Object.fromEntries(
		Object.entries(obj).map(([k, v]) => [k, fn(v, k)]),
	)
}

/** @param {Record<string, unknown>} obj */
export function sumNumericValues(obj) {
	let sum = 0
	for (const v of Object.values(obj)) {
		if (typeof v === 'number') sum += v
	}
	return sum
}
