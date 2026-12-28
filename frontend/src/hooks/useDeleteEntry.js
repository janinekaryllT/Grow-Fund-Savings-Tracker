import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteEntry } from '../api/entries'
import { useNotification } from './useNotification'

export function useDeleteEntry(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: () => deleteEntry(id),
    onSuccess: () => {
      notify('The entry was deleted.')
      return queryClient.invalidateQueries({ queryKey: ['goals'] })
    },
  })
}
