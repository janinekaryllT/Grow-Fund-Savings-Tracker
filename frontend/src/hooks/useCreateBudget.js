import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createBudget } from '../api/budgets'
import { useNotification } from './useNotification'

export function useCreateBudget() {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: createBudget,
    onSuccess: () => {
      notify('Your budget was added.')
      return queryClient.invalidateQueries({ queryKey: ['budgets'] })
    },
  })
}
