import assert from 'node:assert'
import test from 'node:test'
import {
	emptyCart,
	firstOrUndefined,
	itemCount,
	withItemAppended,
	withoutLast,
} from './index.js'

test('emptyCart returns a new empty array', () => {
	const a = emptyCart()
	assert.ok(Array.isArray(a))
	assert.strictEqual(a.length, 0)
})

test('firstOrUndefined', () => {
	assert.strictEqual(firstOrUndefined(['a', 'b']), 'a')
	assert.strictEqual(firstOrUndefined([]), undefined)
})

test('withItemAppended is immutable', () => {
	const start = [1, 2]
	const next = withItemAppended(start, 3)
	assert.deepStrictEqual(start, [1, 2])
	assert.deepStrictEqual(next, [1, 2, 3])
})

test('itemCount', () => {
	assert.strictEqual(itemCount([]), 0)
	assert.strictEqual(itemCount(['x']), 1)
	assert.strictEqual(itemCount([1, 2, 3]), 3)
})

test('withoutLast', () => {
	assert.deepStrictEqual(withoutLast([1, 2, 3]), [1, 2])
	assert.deepStrictEqual(withoutLast([9]), [])
	assert.deepStrictEqual(withoutLast([]), [])
})
