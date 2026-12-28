import { Link } from 'react-router-dom'

import { getToday } from '../utils/dates'
import { DueSaving } from './DueSaving'
import { GoalProgress } from './GoalProgress'
import { Plant } from './Plant'
import { PriorityBadge } from './PriorityBadge'

export function GoalCard({ goal }) {
  const isDue = !goal.is_complete && goal.next_saving_date <= getToday()

  return (
    <li className="card overflow-hidden bg-base-100">
      <div className="bg-secondary">
        <Plant percent={goal.percent_saved} color={goal.color} />
      </div>
      <div className="card-body">
        <h3 className="card-title wrap-anywhere">{goal.name}</h3>
        <PriorityBadge priority={goal.priority} />
        <GoalProgress goal={goal} />
        {isDue && <DueSaving key={goal.next_saving_date} goal={goal} />}
        <Link className="btn btn-sm self-start" to={`/goals/${goal.id}`} aria-label={`Open ${goal.name}`}>Open</Link>
      </div>
    </li>
  )
}
