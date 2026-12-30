import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteTransaction } from '../api/transactions'
import { useNotification } from './useNotification'

export function useDeleteTransaction(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: () => deleteTransaction(id),
    onSuccess: () => {
      notify('The entry was deleted.')
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
      return queryClient.invalidateQueries({ queryKey: ['transactions'] })
    },
  })
}
