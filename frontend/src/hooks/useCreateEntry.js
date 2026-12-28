import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createEntry } from '../api/entries'

export function useCreateEntry() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createEntry,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['goals'] }),
  })
}
