/** @param {number[]} nums */
export function sum(nums) {
	return nums.reduce((acc, n) => acc + n, 0)
}

/** @param {number[]} nums */
export function largest(nums) {
	return nums.reduce((acc, n) => (n > acc ? n : acc), nums[0])
}

/** @param {number[][]} nested */
export function flattenOnce(nested) {
	return nested.flat()
}

/** @param {number[]} nums */
export function uniqueSorted(nums) {
	return [...new Set(nums)].sort((a, b) => a - b)
}

/** @param {number[]} nums */
export function average(nums) {
	if (nums.length === 0) return 0
	return sum(nums) / nums.length
}
