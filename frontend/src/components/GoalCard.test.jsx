import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

import { showApp } from '../test/showApp'
import { getDaysFromToday, getToday } from '../utils/dates'

const goal = {
  id: 1,
  name: 'Trip',
  priority: 'high',
  color: '#2E7D32',
  currency: '',
  target_amount: '1000.00',
  saved_amount: '250.00',
  percent_saved: 25,
  is_complete: false,
  saving_amount: '50.00',
  next_saving_date: getToday(),
}
const nextWeek = getDaysFromToday(7)

async function showGoal(details) {
  localStorage.setItem('growfund_access', 'a')
  localStorage.setItem('growfund_refresh', 'r')
  const answers = {
    'GET /auth/me/': { status: 200, body: { first_name: 'Sam', currency: 'PHP' } },
    'GET /goals/': { status: 200, body: [{ ...goal, ...details }] },
    'POST /goals/1/confirm/': { status: 200, body: {} },
    'POST /goals/1/skip/': { status: 200, body: {} },
  }
  showApp('/', answers)
  await screen.findByText('Trip')
  return answers
}

function expectSent(path, details) {
  const request = expect.objectContaining({ method: 'POST', body: JSON.stringify(details) })
  expect(fetch).toHaveBeenCalledWith(expect.stringContaining(path), request)
}

test('the card shows the progress of the goal', async () => {
  await showGoal({ next_saving_date: nextWeek })
  await screen.findByText('₱250.00')
  screen.getByText('25% saved')
  expect(screen.queryByRole('button', { name: 'Confirm' })).toBeNull()
})

test('a reminder shows 3 days before the saving', async () => {
  await showGoal({ next_saving_date: getDaysFromToday(3) })
  screen.getByText(/Next saving/)
  expect(screen.queryByRole('button', { name: 'Confirm' })).toBeNull()
})

test('a due saving can be confirmed with another amount', async () => {
  const answers = await showGoal()
  answers['GET /goals/'].body = [{ ...goal, saved_amount: '325.00', next_saving_date: nextWeek }]
  await userEvent.clear(screen.getByLabelText('Amount'))
  await userEvent.type(screen.getByLabelText('Amount'), '75')
  await userEvent.click(screen.getByRole('button', { name: 'Confirm' }))

  await screen.findByText('Your saving was added.')
  await screen.findByText('₱325.00')
  expectSent('/goals/1/confirm/', { due_date: getToday(), amount: '75' })
  expect(screen.queryByRole('button', { name: 'Confirm' })).toBeNull()
})

test('a due saving can be skipped', async () => {
  const answers = await showGoal()
  answers['GET /goals/'].body = [{ ...goal, next_saving_date: nextWeek }]
  await userEvent.click(screen.getByRole('button', { name: 'Skip' }))

  await screen.findByText('This saving was skipped.')
  expectSent('/goals/1/skip/', { due_date: getToday() })
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Skip' })).toBeNull())
})
