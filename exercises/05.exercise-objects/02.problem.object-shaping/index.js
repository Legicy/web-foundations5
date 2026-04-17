/**
 * Shallow merge: start from `defaults`, then copy keys from `overrides` on top.
 * Values in `overrides` win when the same key exists in both objects.
 *
 * Input:  { a: 1 }, { a: 2, b: 3 }
 * Output: { a: 1, b: 3 }
 *
 * @param {Record<string, unknown>} overrides
 * @param {Record<string, unknown>} defaults
 */
export function withDefaults(overrides, defaults) {
	return undefined
}

/**
 * Return a **new** object with only the keys listed in `keys` that exist on `obj`.
 * Preserve the **order of `keys`** in the result (see tests).
 *
 * Input:  { a: 1, b: 2, c: 3 }, ['c', 'a']
 * Output: { c: 3, a: 1 }
 *
 * @param {Record<string, unknown>} obj
 * @param {string[]} keys
 */
export function pick(obj, keys) {
	return undefined
}

/**
 * Return a **new** object with all of `obj`'s own keys **except** those listed in `keys`.
 *
 * Input:  { a: 1, b: 2, c: 3 }, ['b']
 * Output: { a: 1, c: 3 }
 *
 * @param {Record<string, unknown>} obj
 * @param {string[]} keys
 */
export function omit(obj, keys) {
	return undefined
}

/**
 * Count how many times each string appears in `values`. Return an object: string → count.
 *
 * Input:  ['x', 'y', 'x', 'x']
 * Output: { x: 3, y: 1 }
 *
 * @param {string[]} values
 */
export function tally(values) {
	return undefined
}

/**
 * Swap keys and values. Assume values are strings and are **unique** (safe to use as keys).
 *
 * Input:  { A: 'a', B: 'b' }
 * Output: { a: 'A', b: 'B' }
 *
 * @param {Record<string, string>} map
 */
export function invert(map) {
	return undefined
}
