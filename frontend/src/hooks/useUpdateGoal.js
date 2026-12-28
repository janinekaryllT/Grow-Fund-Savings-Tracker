import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateGoal } from '../api/goals'

export function useUpdateGoal(id) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (details) => updateGoal(id, details),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['goals'] }),
  })
}
