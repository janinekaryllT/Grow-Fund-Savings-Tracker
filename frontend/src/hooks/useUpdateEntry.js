import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateEntry } from '../api/entries'
import { useNotification } from './useNotification'

export function useUpdateEntry(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: (details) => updateEntry(id, details),
    onSuccess: () => {
      notify('Your changes were saved.')
      return queryClient.invalidateQueries({ queryKey: ['goals'] })
    },
  })
}
