import assert from 'node:assert'
import test from 'node:test'
import {
	clonedReversed,
	containsValue,
	doubleEach,
	findFirstLongerThan,
	keepEvens,
} from './index.js'

test('doubleEach', () => {
	assert.deepStrictEqual(doubleEach([1, 2, 3]), [2, 4, 6])
	assert.deepStrictEqual(doubleEach([]), [])
})

test('keepEvens', () => {
	assert.deepStrictEqual(keepEvens([1, 2, 3, 4]), [2, 4])
	assert.deepStrictEqual(keepEvens([1, 3, 5]), [])
})

test('findFirstLongerThan', () => {
	assert.strictEqual(
		findFirstLongerThan(['a', 'bb', 'ccc'], 2),
		'ccc',
	)
	assert.strictEqual(findFirstLongerThan(['hi', 'bye'], 5), undefined)
})

test('containsValue', () => {
	assert.strictEqual(containsValue([1, 2, 3], 2), true)
	assert.strictEqual(containsValue([1, 2, 3], 9), false)
})

test('clonedReversed does not mutate', () => {
	const orig = [1, 2, 3]
	const rev = clonedReversed(orig)
	assert.deepStrictEqual(orig, [1, 2, 3])
	assert.deepStrictEqual(rev, [3, 2, 1])
})
