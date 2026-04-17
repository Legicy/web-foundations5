export function emptyCart() {
	return []
}

/** @param {unknown[]} items */
export function firstOrUndefined(items) {
	return items[0]
}

/**
 * @param {unknown[]} items
 * @param {unknown} value
 */
export function withItemAppended(items, value) {
	return [...items, value]
}

/** @param {unknown[]} items */
export function itemCount(items) {
	return items.length
}

/** @param {unknown[]} items */
export function withoutLast(items) {
	return items.slice(0, -1)
}
