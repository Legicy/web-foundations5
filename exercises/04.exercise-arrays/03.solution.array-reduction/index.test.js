import assert from 'node:assert'
import test from 'node:test'
import {
	average,
	flattenOnce,
	largest,
	sum,
	uniqueSorted,
} from './index.js'

test('sum', () => {
	assert.strictEqual(sum([]), 0)
	assert.strictEqual(sum([1, 2, 3]), 6)
	assert.strictEqual(sum([-1, 1]), 0)
})

test('largest', () => {
	assert.strictEqual(largest([3, 1, 2]), 3)
	assert.strictEqual(largest([-5, -1]), -1)
})

test('flattenOnce', () => {
	assert.deepStrictEqual(flattenOnce([[1], [2, 3]]), [1, 2, 3])
	assert.deepStrictEqual(flattenOnce([]), [])
})

test('uniqueSorted', () => {
	assert.deepStrictEqual(uniqueSorted([3, 1, 2, 1]), [1, 2, 3])
})

test('average', () => {
	assert.strictEqual(average([]), 0)
	assert.strictEqual(average([2, 4]), 3)
})
