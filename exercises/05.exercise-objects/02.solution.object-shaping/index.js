/**
 * @param {Record<string, unknown>} overrides
 * @param {Record<string, unknown>} defaults
 */
export function withDefaults(overrides, defaults) {
	return { ...defaults, ...overrides }
}

/**
 * @param {Record<string, unknown>} obj
 * @param {string[]} keys
 */
export function pick(obj, keys) {
	/** @type {Record<string, unknown>} */
	const out = {}
	for (const k of keys) {
		if (k in obj) out[k] = obj[k]
	}
	return out
}

/**
 * @param {Record<string, unknown>} obj
 * @param {string[]} keys
 */
export function omit(obj, keys) {
	const drop = new Set(keys)
	return Object.fromEntries(
		Object.entries(obj).filter(([k]) => !drop.has(k)),
	)
}

/** @param {string[]} values */
export function tally(values) {
	/** @type {Record<string, number>} */
	const out = {}
	for (const v of values) {
		out[v] = (out[v] ?? 0) + 1
	}
	return out
}

/** @param {Record<string, string>} map */
export function invert(map) {
	return Object.fromEntries(
		Object.entries(map).map(([k, v]) => [v, k]),
	)
}
