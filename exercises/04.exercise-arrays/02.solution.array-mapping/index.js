/** @param {number[]} nums */
export function doubleEach(nums) {
	return nums.map((n) => n * 2)
}

/** @param {number[]} nums */
export function keepEvens(nums) {
	return nums.filter((n) => n % 2 === 0)
}

/**
 * @param {string[]} words
 * @param {number} n
 */
export function findFirstLongerThan(words, n) {
	return words.find((w) => w.length > n)
}

/**
 * @param {unknown[]} items
 * @param {unknown} value
 */
export function containsValue(items, value) {
	return items.includes(value)
}

/** @param {unknown[]} items */
export function clonedReversed(items) {
	return [...items].reverse()
}
