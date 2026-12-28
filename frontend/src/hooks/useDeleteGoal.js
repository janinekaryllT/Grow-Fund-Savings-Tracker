import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { deleteGoal } from '../api/goals'
import { useNotification } from './useNotification'

export function useDeleteGoal(id) {
  const queryClient = useQueryClient()
  const notify = useNotification()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: () => deleteGoal(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['goals'], exact: true, refetchType: 'all' })
      notify('Your goal was deleted.')
      navigate('/', { replace: true })
    },
  })
}
