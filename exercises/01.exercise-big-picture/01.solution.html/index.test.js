import assert from 'node:assert'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { answers } from './index.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

function readPublic(filename) {
	return readFileSync(join(__dirname, 'public', filename), 'utf8')
}

/** Task: replace tagline with "What's on your mind?" — allow straight quote or `&apos;` in HTML source. */
function assertHasMindTagline(html, label) {
	const ok =
		html.includes("What's on your mind?") ||
		html.includes('What&apos;s on your mind?')
	assert.ok(ok, `${label}: expected tagline "What's on your mind?" (or What&apos;s in HTML)`)
}

test('defaultPort', () => {
	assert.strictEqual(
		answers.defaultPort,
		'3000',
		'Default port when PORT is not set (see server.js).',
	)
})

test('homePageTitle matches feed <title>', () => {
	assert.strictEqual(
		answers.homePageTitle,
		'Epic Social Demo',
		'Workbook answer must match exact `<title>` on the main feed page (public/index.html).',
	)
	const indexHtml = readPublic('index.html')
	assert.match(
		indexHtml,
		/<title>Epic Social Demo<\/title>/,
		'public/index.html: feed tab title should be Epic Social Demo after the rebrand.',
	)
})

test('feed page (public/index.html): Epic Social and new tagline; old copy removed', () => {
	const html = readPublic('index.html')
	assert.match(
		html,
		/<h1[^>]*>\s*Epic Social\s*<\/h1>/,
		'Main heading should be Epic Social (task: MiniBook → Epic Social).',
	)
	assertHasMindTagline(html, 'public/index.html')
	assert.ok(
		!html.includes('MiniBook'),
		'public/index.html should not still contain "MiniBook" in the shipped page.',
	)
	assert.ok(
		!html.includes('One-page social feed'),
		'public/index.html should not still contain the old "One-page social feed" tagline.',
	)
})

test('login page (public/login.html): Epic Social and new tagline; old copy removed', () => {
	const html = readPublic('login.html')
	assert.match(
		html,
		/<h1[^>]*>\s*Epic Social\s*<\/h1>/,
		'Login hero title should be Epic Social.',
	)
	assertHasMindTagline(html, 'public/login.html')
	assert.ok(
		!html.includes('MiniBook'),
		'public/login.html should not still contain "MiniBook".',
	)
	assert.ok(
		!html.includes('One-page social feed'),
		'public/login.html should not still contain the old tagline.',
	)
})
