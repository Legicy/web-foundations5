/**
 * Build a lookup object: each item's `id` (as a string key) maps to that item object.
 *
 * Input:  [{ id: 1, name: 'a' }, { id: 2, name: 'b' }]
 * Output: { '1': { id: 1, name: 'a' }, '2': { id: 2, name: 'b' } }
 * (same object references as in the input array are fine)
 *
 * @param {Array<Record<string, unknown> & { id: string | number }>} items
 */
export function keyById(items) {
	return undefined
}

/**
 * Group items by their `category` string. Each key maps to an array of items **in input order**
 * for that category.
 *
 * Input:  [
 *   { category: 'x', v: 1 },
 *   { category: 'y', v: 2 },
 *   { category: 'x', v: 3 },
 * ]
 * Output: {
 *   x: [{ category: 'x', v: 1 }, { category: 'x', v: 3 }],
 *   y: [{ category: 'y', v: 2 }],
 * }
 *
 * @param {Array<Record<string, unknown> & { category: string }>} items
 */
export function groupByCategory(items) {
	return undefined
}

/**
 * Shallow merge: keys from `b` overwrite keys from `a`. Return a **new** object; do not mutate `a` or `b`.
 *
 * Input:  { x: 1 }, { x: 2, y: 3 }
 * Output: { x: 2, y: 3 }
 *
 * @param {Record<string, unknown>} a
 * @param {Record<string, unknown>} b
 */
export function mergeShallow(a, b) {
	return undefined
}

/**
 * Return a **new** object with the same keys as `obj`; each value is `fn(oldValue, key)`.
 *
 * Input:  { a: 1, b: 2 }, (v, k) => v * (k === 'a' ? 10 : 1)
 * Output: { a: 10, b: 2 }
 *
 * @param {Record<string, number>} obj
 * @param {(value: number, key: string) => number} fn
 */
export function mapValues(obj, fn) {
	return undefined
}

/**
 * Sum every **own** property value whose type is `number`. Ignore strings, `null`, nested objects, etc.
 *
 * Input:  { a: 1, b: 'x', c: 2, d: null }
 * Output: 3
 *
 * @param {Record<string, unknown>} obj
 */
export function sumNumericValues(obj) {
	return undefined
}
