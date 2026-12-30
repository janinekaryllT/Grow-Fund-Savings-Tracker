import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { getGoalEntries } from '../api/entries'

export function useGoalEntries(goalId, page) {
  return useQuery({
    queryKey: ['goals', goalId, 'entries', page],
    queryFn: () => getGoalEntries(goalId, page),
    placeholderData: keepPreviousData,
    retry: (failureCount, error) => error.status !== 404 && failureCount < 1,
  })
}
