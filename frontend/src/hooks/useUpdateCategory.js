import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateCategory } from '../api/categories'
import { useNotification } from './useNotification'

export function useUpdateCategory(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: (details) => updateCategory(id, details),
    onSuccess: () => {
      notify('Your changes were saved.')
      return queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
  })
}
