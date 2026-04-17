/**
 * @param {unknown[]} left
 * @param {unknown[]} right
 */
export function zipSameLength(left, right) {
	return left.map((v, i) => [v, right[i]])
}

/** @param {number[]} nums */
export function runningTotals(nums) {
	const out = []
	let acc = 0
	for (const n of nums) {
		acc += n
		out.push(acc)
	}
	return out
}

/**
 * @param {unknown[]} items
 * @param {number} k
 */
export function rotateRight(items, k) {
	if (items.length === 0) return []
	const n = items.length
	const shift = k % n
	if (shift === 0) return [...items]
	return [...items.slice(-shift), ...items.slice(0, -shift)]
}

/**
 * @param {number[]} a
 * @param {number[]} b
 */
export function intersection(a, b) {
	const setB = new Set(b)
	const inBoth = a.filter((x) => setB.has(x))
	return [...new Set(inBoth)].sort((x, y) => x - y)
}

/**
 * @param {unknown[]} items
 * @param {number} size
 */
export function chunk(items, size) {
	const out = []
	for (let i = 0; i < items.length; i += size) {
		out.push(items.slice(i, i + size))
	}
	return out
}
