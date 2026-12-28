import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useNotification } from './useNotification'

export function useDueSaving(sendAnswer, successMessage) {
  const queryClient = useQueryClient()
  const notify = useNotification()

  return useMutation({
    mutationFn: ({ id, ...details }) => sendAnswer(id, details),
    onSuccess: () => notify(successMessage),
    onError: (error) => notify(error.message, 'error'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['goals'] }),
  })
}
