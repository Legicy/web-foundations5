import assert from 'node:assert'
import test from 'node:test'
import {
	chunk,
	intersection,
	rotateRight,
	runningTotals,
	zipSameLength,
} from './index.js'

test('zipSameLength', () => {
	assert.deepStrictEqual(zipSameLength([1, 2], ['a', 'b']), [
		[1, 'a'],
		[2, 'b'],
	])
	assert.deepStrictEqual(zipSameLength([], []), [])
})

test('runningTotals', () => {
	assert.deepStrictEqual(runningTotals([1, 2, 3]), [1, 3, 6])
	assert.deepStrictEqual(runningTotals([]), [])
})

test('rotateRight', () => {
	assert.deepStrictEqual(rotateRight([1, 2, 3], 1), [3, 1, 2])
	assert.deepStrictEqual(rotateRight([1, 2, 3], 0), [1, 2, 3])
	assert.deepStrictEqual(rotateRight([1, 2, 3], 5), [2, 3, 1])
	const orig = [10, 20]
	const out = rotateRight(orig, 1)
	assert.deepStrictEqual(orig, [10, 20])
	assert.deepStrictEqual(out, [20, 10])
	assert.deepStrictEqual(rotateRight([], 3), [])
})

test('intersection', () => {
	assert.deepStrictEqual(intersection([3, 1, 2], [2, 3]), [2, 3])
	assert.deepStrictEqual(intersection([1, 1], [1, 2]), [1])
})

test('chunk', () => {
	assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [
		[1, 2],
		[3, 4],
		[5],
	])
	assert.deepStrictEqual(chunk([1], 3), [[1]])
})
