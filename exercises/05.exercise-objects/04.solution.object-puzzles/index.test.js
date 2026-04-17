import assert from 'node:assert'
import test from 'node:test'
import {
	countLetters,
	firstByKey,
	namesByTopScore,
	nestFromSegments,
	renameKeys,
} from './index.js'

test('nestFromSegments', () => {
	assert.deepStrictEqual(nestFromSegments(['a', 'b'], 0), { a: { b: 0 } })
	assert.strictEqual(nestFromSegments([], 99), 99)
})

test('countLetters', () => {
	assert.deepStrictEqual(countLetters('aAz!B'), { a: 2, z: 1, b: 1 })
	assert.deepStrictEqual(countLetters(''), {})
})

test('firstByKey', () => {
	const rows = [
		{ id: 1, v: 'a' },
		{ id: 2, v: 'b' },
		{ id: 1, v: 'c' },
	]
	assert.deepStrictEqual(firstByKey(rows, 'id'), [
		{ id: 1, v: 'a' },
		{ id: 2, v: 'b' },
	])
})

test('namesByTopScore', () => {
	const players = [
		{ name: 'bob', score: 2 },
		{ name: 'ada', score: 2 },
		{ name: 'lin', score: 1 },
	]
	assert.deepStrictEqual(namesByTopScore(players), ['ada', 'bob', 'lin'])
})

test('renameKeys', () => {
	assert.deepStrictEqual(
		renameKeys({ a: 1, b: 2 }, { b: 'B', missing: 'x' }),
		{ a: 1, B: 2 },
	)
})
