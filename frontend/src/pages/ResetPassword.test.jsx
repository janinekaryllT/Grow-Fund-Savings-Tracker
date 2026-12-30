import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

import { showApp } from '../test/showApp'

async function saveNewPassword() {
  await userEvent.type(screen.getByLabelText(/New password/), 'tall-tree-77')
  await userEvent.click(screen.getByRole('button', { name: 'Save password' }))
}

test('a link can be asked for from the Login page', async () => {
  showApp('/login', { 'POST /auth/password/forgot/': { status: 200, body: {} } })
  await userEvent.click(screen.getByRole('link', { name: 'Forgot password?' }))
  await userEvent.type(screen.getByLabelText('Email'), 'sam@gmail.com')
  await userEvent.click(screen.getByRole('button', { name: 'Send link' }))
  await screen.findByText(/we sent a link/)
})

test('the link from the email saves a new password', async () => {
  showApp('/reset-password/7/secret', { 'POST /auth/password/reset/': { status: 200, body: {} } })
  await saveNewPassword()
  await screen.findByText('Your password was changed. Please log in.')
  expect(window.location.pathname).toBe('/login')
  const details = JSON.stringify({ user_id: '7', token: 'secret', password: 'tall-tree-77' })
  expect(fetch).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ body: details }))
})

test('an old link shows a message', async () => {
  const message = 'This link no longer works. Please ask for a new one.'
  showApp('/reset-password/7/old', {
    'POST /auth/password/reset/': { status: 400, body: { non_field_errors: [message] } },
  })
  await saveNewPassword()
  await screen.findByText(message)
})
