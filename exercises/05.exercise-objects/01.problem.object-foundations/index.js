/**
 * Build a simple user object with two string properties: `handle` and `displayName`.
 *
 * Input:  'ada', 'Ada L.'
 * Output: { handle: 'ada', displayName: 'Ada L.' }
 *
 * @param {string} handle
 * @param {string} displayName
 */
export function makeUser(handle, displayName) {
	return undefined
}

/**
 * Read a property from `obj` using **bracket** notation so a dynamic `key` string works.
 *
 * Input:  { score: 10 }, 'score'
 * Output: 10
 *
 * @param {Record<string, unknown>} obj
 * @param {string} key
 */
export function readProp(obj, key) {
	return undefined
}

/**
 * Return a **new** object: everything from `user`, plus a `bio` field set to `bio`.
 * Do not mutate `user`.
 *
 * Input:  { handle: 'ada' }, 'pioneer'
 * Output: { handle: 'ada', bio: 'pioneer' }
 *
 * @param {Record<string, unknown>} user
 * @param {string} bio
 */
export function withBio(user, bio) {
	return undefined
}

/**
 * Return an array of the object's **own** keys, sorted alphabetically (A→Z).
 *
 * Input:  { z: 1, a: 2, m: 3 }
 * Output: ['a', 'm', 'z']
 *
 * @param {Record<string, unknown>} obj
 */
export function listSortedKeys(obj) {
	return undefined
}

/**
 * Return `true` when `user.role` is exactly the string `'admin'`, otherwise `false`.
 *
 * Input:  { role: 'admin' }
 * Output: true
 *
 * Input:  { role: 'guest' }
 * Output: false
 *
 * @param {Record<string, unknown>} user
 */
export function isAdmin(user) {
	return undefined
}
