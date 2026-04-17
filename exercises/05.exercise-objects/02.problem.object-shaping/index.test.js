import assert from 'node:assert'
import test from 'node:test'
import { invert, omit, pick, tally, withDefaults } from './index.js'

test('withDefaults', () => {
	assert.deepStrictEqual(withDefaults({ a: 1 }, { a: 2, b: 3 }), {
		a: 1,
		b: 3,
	})
})

test('pick preserves key order', () => {
	assert.deepStrictEqual(
		pick({ a: 1, b: 2, c: 3 }, ['c', 'a']),
		{ c: 3, a: 1 },
	)
})

test('omit', () => {
	assert.deepStrictEqual(omit({ a: 1, b: 2, c: 3 }, ['b']), { a: 1, c: 3 })
})

test('tally', () => {
	assert.deepStrictEqual(tally(['x', 'y', 'x', 'x']), { x: 3, y: 1 })
})

test('invert', () => {
	assert.deepStrictEqual(invert({ A: 'a', B: 'b' }), { a: 'A', b: 'B' })
})
