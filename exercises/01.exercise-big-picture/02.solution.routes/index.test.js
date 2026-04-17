import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('fileServingHomePage', () => {
	assert.strictEqual(answers.fileServingHomePage, 'backend/routes.js',
		"File exporting `pageRoutes` that serves HTML for `/`.",
	)
})

test('jsonFeedPath', () => {
	assert.strictEqual(answers.jsonFeedPath, '/api/posts',
		"API path `app.js` uses to load posts (see public/app.js).",
	)
})
