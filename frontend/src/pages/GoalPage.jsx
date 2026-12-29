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
      <Link className="btn btn-sm btn-outline btn-primary mb-4" to="/">← Back to Home</Link>
      <h1 className="mb-6 text-3xl font-bold wrap-anywhere">{goal.name}</h1>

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
            <div className="flex flex-wrap gap-3">
              <Link className="btn btn-outline btn-primary" to={`/goals/${goal.id}/edit`}>Edit goal</Link>
              <DeleteGoal goal={goal} />
            </div>
          </div>
        </section>
        <div className="grid gap-5">
          <AddEntryForm goalId={goal.id} currency={goal.currency} />
          <GoalHistory goalId={id} currency={goal.currency} />
        </div>
      </div>
    </>
  )
}
