import { useNavigate, useParams } from 'react-router-dom'

import { GoalForm } from '../components/GoalForm'
import { useGoal } from '../hooks/useGoal'
import { useNotification } from '../hooks/useNotification'
import { useUpdateGoal } from '../hooks/useUpdateGoal'

export function EditGoalPage() {
  const { id } = useParams()
  const { data: goal, error } = useGoal(id)
  const updateGoal = useUpdateGoal(id)
  const navigate = useNavigate()
  const notify = useNotification()

  function handleSave(details) {
    updateGoal.mutate(details, {
      onSuccess: (goal) => {
        notify(`${goal.name} was updated.`)
        navigate(`/goals/${id}`)
      },
    })
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Edit goal</h1>
      {!goal && !error && <p role="status">Loading your goal...</p>}
      {!goal && error && <p className="alert alert-error" role="alert">{error.message}</p>}
      {goal && <GoalForm goal={goal} cancelTo={`/goals/${id}`} onSave={handleSave} isSaving={updateGoal.isPending} error={updateGoal.error} />}
    </>
  )
}
