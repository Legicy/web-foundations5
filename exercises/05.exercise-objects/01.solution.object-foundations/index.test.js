import assert from 'node:assert'
import test from 'node:test'
import {
	isAdmin,
	listSortedKeys,
	makeUser,
	readProp,
	withBio,
} from './index.js'

test('makeUser', () => {
	assert.deepStrictEqual(makeUser('ada', 'Ada L.'), {
		handle: 'ada',
		displayName: 'Ada L.',
	})
})

test('readProp uses dynamic key', () => {
	const key = 'score'
	assert.strictEqual(readProp({ score: 10 }, key), 10)
})

test('withBio does not mutate', () => {
	const user = { handle: 'ada' }
	const next = withBio(user, 'pioneer')
	assert.deepStrictEqual(user, { handle: 'ada' })
	assert.deepStrictEqual(next, { handle: 'ada', bio: 'pioneer' })
})

test('listSortedKeys', () => {
	assert.deepStrictEqual(listSortedKeys({ z: 1, a: 2, m: 3 }), [
		'a',
		'm',
		'z',
	])
})

test('isAdmin', () => {
	assert.strictEqual(isAdmin({ role: 'admin' }), true)
	assert.strictEqual(isAdmin({ role: 'guest' }), false)
})
