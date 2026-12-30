import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateTransaction } from '../api/transactions'
import { useNotification } from './useNotification'

export function useUpdateTransaction(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: (details) => updateTransaction(id, details),
    onSuccess: () => {
      notify('Your changes were saved.')
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
      return queryClient.invalidateQueries({ queryKey: ['transactions'] })
    },
  })
}
