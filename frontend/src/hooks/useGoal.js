import { useQuery } from '@tanstack/react-query'

import { getGoal } from '../api/goals'

export function useGoal(id) {
  return useQuery({ queryKey: ['goals', id], queryFn: () => getGoal(id) })
}
