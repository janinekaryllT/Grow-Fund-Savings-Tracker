import { Link, useParams } from 'react-router-dom'

import { AddEntryForm } from '../components/AddEntryForm'
import { DeleteGoal } from '../components/DeleteGoal'
import { GoalFacts } from '../components/GoalFacts'
import { GoalHistory } from '../components/GoalHistory'
import { GoalProgress } from '../components/GoalProgress'
import { Plant } from '../components/Plant'
import { PriorityBadge } from '../components/PriorityBadge'
import { useGoal } from '../hooks/useGoal'

export function GoalPage() {
  const { id } = useParams()
  const { data: goal, error } = useGoal(id)

  if (!goal && error) return <p className="alert alert-error" role="alert">{error.message}</p>
  if (!goal) return <p role="status">Loading your goal...</p>

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold wrap-anywhere">{goal.name}</h1>
        <Link className="btn btn-outline btn-primary" to={`/goals/${goal.id}/edit`}>Edit goal</Link>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section className="card overflow-hidden bg-base-100">
          <div className="bg-secondary">
            <Plant percent={goal.percent_saved} color={goal.color} />
          </div>
          <div className="card-body gap-4">
            <PriorityBadge priority={goal.priority} />
            <GoalProgress goal={goal} />
            <GoalFacts goal={goal} />
            {goal.notes && <p className="wrap-anywhere whitespace-pre-line">{goal.notes}</p>}
            <DeleteGoal goal={goal} />
          </div>
        </section>
        <div className="grid gap-5">
          <AddEntryForm goalId={goal.id} />
          <GoalHistory goalId={id} />
        </div>
      </div>
    </>
  )
}
