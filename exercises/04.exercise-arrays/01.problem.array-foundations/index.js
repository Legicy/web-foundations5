/**
 * Return a brand-new empty array (nothing in the cart yet).
 *
 * Input:  (no arguments)
 * Output: []
 */
export function emptyCart() {
	return undefined
}

/**
 * Return the element at index 0, or `undefined` when the array has no items.
 *
 * Input:  ['a', 'b']
 * Output: 'a'
 *
 * Input:  []
 * Output: undefined
 *
 * @param {unknown[]} items
 */
export function firstOrUndefined(items) {
	return undefined
}

/**
 * Return a **new** array: same elements as `items`, then `value` at the end.
 * Do not mutate the original `items` (avoid `push` on `items`).
 *
 * Input:  [1, 2], 3
 * Output: [1, 2, 3]
 *
 * Input:  [], 'x'
 * Output: ['x']
 *
 * @param {unknown[]} items
 * @param {unknown} value
 */
export function withItemAppended(items, value) {
	return undefined
}

/**
 * Return how many elements are in the array (same idea as `items.length`).
 *
 * Input:  [1, 2, 3]
 * Output: 3
 *
 * Input:  []
 * Output: 0
 *
 * @param {unknown[]} items
 */
export function itemCount(items) {
	return undefined
}

/**
 * Return a **new** array with everything except the last element.
 * For a one-item array, return `[]`. For an empty array, return `[]`.
 *
 * Input:  [1, 2, 3]
 * Output: [1, 2]
 *
 * Input:  [9]
 * Output: []
 *
 * Input:  []
 * Output: []
 *
 * @param {unknown[]} items
 */
export function withoutLast(items) {
	return undefined
}
