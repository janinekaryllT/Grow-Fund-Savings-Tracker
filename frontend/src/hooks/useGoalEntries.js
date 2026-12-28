import { useQuery } from '@tanstack/react-query'

import { getGoalEntries } from '../api/entries'

export function useGoalEntries(goalId) {
  return useQuery({ queryKey: ['goals', goalId, 'entries'], queryFn: () => getGoalEntries(goalId) })
}
