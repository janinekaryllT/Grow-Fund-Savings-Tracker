import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateMe } from '../api/auth'
import { useNotification } from './useNotification'

export function useUpdateMe() {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: updateMe,
    onSuccess: (user) => {
      queryClient.setQueryData(['me'], user)
      notify('Your settings were saved.')
    },
  })
}
