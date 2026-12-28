import { Link } from 'react-router-dom'

import { useMoney } from '../hooks/useMoney'
import { Plant } from './Plant'

const priorities = {
  high: { label: 'High priority', style: 'badge-accent' },
  medium: { label: 'Medium priority', style: 'badge-secondary' },
  low: { label: 'Low priority', style: 'badge-outline' },
}

export function GoalCard({ goal }) {
  const money = useMoney()
  const priority = priorities[goal.priority]

  return (
    <li className="card overflow-hidden bg-base-100">
      <div className="bg-secondary">
        <Plant percent={goal.percent_saved} color={goal.color} />
      </div>
      <div className="card-body">
        <h3 className="card-title wrap-anywhere">{goal.name}</h3>
        <span className={`badge ${priority.style}`}>{priority.label}</span>
        <p className="mt-2 text-lg">
          <strong>{money(goal.saved_amount)}</strong> of {money(goal.target_amount)}
        </p>
        <progress className="progress progress-primary h-3" value={goal.percent_saved} max="100" aria-label={`${goal.name} progress`} />
        <p>{goal.is_complete ? 'Goal reached!' : `${goal.percent_saved}% saved`}</p>
        <Link className="btn btn-sm self-start" to={`/goals/${goal.id}/edit`} aria-label={`Edit ${goal.name}`}>Edit</Link>
      </div>
    </li>
  )
}
