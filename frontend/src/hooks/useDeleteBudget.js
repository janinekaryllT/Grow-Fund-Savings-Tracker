import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteBudget } from '../api/budgets'
import { useNotification } from './useNotification'

export function useDeleteBudget(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: () => deleteBudget(id),
    onSuccess: () => {
      notify('The budget was deleted.')
      return queryClient.invalidateQueries({ queryKey: ['budgets'] })
    },
  })
}
