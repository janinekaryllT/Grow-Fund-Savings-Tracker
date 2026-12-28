import { useNavigate } from 'react-router-dom'

import { GoalForm } from '../components/GoalForm'
import { useCreateGoal } from '../hooks/useCreateGoal'
import { useNotification } from '../hooks/useNotification'

export function NewGoalPage() {
  const createGoal = useCreateGoal()
  const navigate = useNavigate()
  const notify = useNotification()

  function handleSave(details) {
    createGoal.mutate(details, {
      onSuccess: (goal) => {
        notify(`${goal.name} was added.`)
        navigate('/')
      },
    })
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Add a goal</h1>
      <GoalForm onSave={handleSave} isSaving={createGoal.isPending} error={createGoal.error} />
    </>
  )
}
