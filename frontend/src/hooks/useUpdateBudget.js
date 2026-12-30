import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateBudget } from '../api/budgets'
import { useNotification } from './useNotification'

export function useUpdateBudget(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: (details) => updateBudget(id, details),
    onSuccess: () => {
      notify('Your changes were saved.')
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      return queryClient.invalidateQueries({ queryKey: ['budgets'] })
    },
  })
}
