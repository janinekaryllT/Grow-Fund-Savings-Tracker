import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteCategory } from '../api/categories'
import { useNotification } from './useNotification'

export function useDeleteCategory(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: () => deleteCategory(id),
    onSuccess: () => {
      notify('The category was deleted.')
      return queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
  })
}
