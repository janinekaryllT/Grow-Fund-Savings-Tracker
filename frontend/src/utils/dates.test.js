import { expect, test } from 'vitest'

import { addDays, countDays, getMonthEnd } from './dates'

test('adding days can move to the next year', () => {
  expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
})

test('the last day of February depends on the year', () => {
  expect(getMonthEnd('2027-02-10')).toBe('2027-02-28')
  expect(getMonthEnd('2028-02-10')).toBe('2028-02-29')
})

test('counting days includes the first and last day', () => {
  expect(countDays('2026-12-28', '2026-12-31')).toBe(4)
})
