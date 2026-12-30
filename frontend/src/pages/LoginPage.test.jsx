import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

import { showApp } from '../test/showApp'

async function logIn() {
  await userEvent.type(screen.getByLabelText('Email'), 'sam@gmail.com')
  await userEvent.type(screen.getByLabelText('Password'), 'my-password')
  await userEvent.click(screen.getByRole('button', { name: 'Log in' }))
}

test('logging in opens the Home page', async () => {
  showApp('/login', {
    'POST /auth/login/': { status: 200, body: { access: 'a', refresh: 'r' } },
    'GET /auth/me/': { status: 200, body: { first_name: 'Sam', currency: 'PHP' } },
    'GET /goals/': { status: 200, body: [] },
  })
  await logIn()
  await screen.findByText(/Hello, Sam/)
  expect(window.location.pathname).toBe('/')
})

test('a wrong password shows a message', async () => {
  showApp('/login', {
    'POST /auth/login/': { status: 401, body: { detail: 'No active account' } },
  })
  await logIn()
  await screen.findByText('Wrong email or password.')
  expect(window.location.pathname).toBe('/login')
})

test('a message shows when the server is off', async () => {
  showApp('/login', {})
  await logIn()
  await screen.findByText(/Can't reach the server/)
})
