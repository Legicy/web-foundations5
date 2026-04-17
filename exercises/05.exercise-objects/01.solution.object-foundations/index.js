/**
 * @param {string} handle
 * @param {string} displayName
 */
export function makeUser(handle, displayName) {
	return { handle, displayName }
}

/**
 * @param {Record<string, unknown>} obj
 * @param {string} key
 */
export function readProp(obj, key) {
	return obj[key]
}

/**
 * @param {Record<string, unknown>} user
 * @param {string} bio
 */
export function withBio(user, bio) {
	return { ...user, bio }
}

/** @param {Record<string, unknown>} obj */
export function listSortedKeys(obj) {
	return Object.keys(obj).sort()
}

/** @param {Record<string, unknown>} user */
export function isAdmin(user) {
	return user.role === 'admin'
}
