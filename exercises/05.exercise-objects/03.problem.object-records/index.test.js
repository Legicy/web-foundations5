import assert from 'node:assert'
import test from 'node:test'
import {
	groupByCategory,
	keyById,
	mapValues,
	mergeShallow,
	sumNumericValues,
} from './index.js'

test('keyById', () => {
	const a = { id: 1, name: 'a' }
	const b = { id: 2, name: 'b' }
	assert.deepStrictEqual(keyById([a, b]), {
		1: a,
		2: b,
	})
})

test('groupByCategory keeps order', () => {
	const rows = [
		{ category: 'x', v: 1 },
		{ category: 'y', v: 2 },
		{ category: 'x', v: 3 },
	]
	assert.deepStrictEqual(groupByCategory(rows), {
		x: [
			{ category: 'x', v: 1 },
			{ category: 'x', v: 3 },
		],
		y: [{ category: 'y', v: 2 }],
	})
})

test('mergeShallow is immutable', () => {
	const a = { x: 1 }
	const b = { x: 2, y: 3 }
	const c = mergeShallow(a, b)
	assert.deepStrictEqual(a, { x: 1 })
	assert.deepStrictEqual(b, { x: 2, y: 3 })
	assert.deepStrictEqual(c, { x: 2, y: 3 })
})

test('mapValues', () => {
	assert.deepStrictEqual(
		mapValues({ a: 1, b: 2 }, (v, k) => v * (k === 'a' ? 10 : 1)),
		{ a: 10, b: 2 },
	)
})

test('sumNumericValues', () => {
	assert.strictEqual(
		sumNumericValues({ a: 1, b: 'x', c: 2, d: null }),
		3,
	)
})
