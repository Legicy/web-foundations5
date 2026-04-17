import assert from 'node:assert'
import test from 'node:test'
import { answers } from './index.js'

test('loginFormMethod', () => {
	assert.strictEqual(answers.loginFormMethod, 'post',
		"HTTP method on the login `<form>`.",
	)
})

test('loginFormAction', () => {
	assert.strictEqual(answers.loginFormAction, '/api/login',
		"`action` attribute on the login `<form>`.",
	)
})
