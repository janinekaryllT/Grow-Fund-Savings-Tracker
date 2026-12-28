import { useGoals } from '../hooks/useGoals'
import { GoalCard } from './GoalCard'

export function GoalList() {
  const { data: goals, isPending, error } = useGoals()

  if (isPending) return <p role="status">Loading your goals...</p>
  if (error) return <p className="alert alert-error" role="alert">{error.message}</p>
  if (goals.length === 0) {
    return <p className="card bg-base-100 p-6">You have no goals yet. Add your first one to start growing.</p>
  }

  return (
    <ul className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {goals.map((goal) => <GoalCard key={goal.id} goal={goal} />)}
    </ul>
  )
}
