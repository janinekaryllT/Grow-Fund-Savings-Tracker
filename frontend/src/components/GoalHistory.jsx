import { useGoalEntries } from '../hooks/useGoalEntries'
import { useMoney } from '../hooks/useMoney'
import { formatDate } from '../utils/dates'

function HistoryRow({ entry }) {
  const money = useMoney()
  const isDeposit = entry.kind === 'deposit'

  return (
    <li className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="font-bold">{isDeposit ? 'Added' : 'Withdrawn'}</p>
        <p className="text-sm">{formatDate(entry.date)}</p>
      </div>
      <span className={`font-bold ${isDeposit ? 'text-primary' : 'text-error'}`}>
        {isDeposit ? '+' : '−'}{money(entry.amount)}
      </span>
    </li>
  )
}

export function GoalHistory({ goalId }) {
  const { data: entries, error } = useGoalEntries(goalId)

  return (
    <section className="card bg-base-100">
      <div className="card-body">
        <h2 className="card-title">History</h2>
        {!entries && error && <p className="alert alert-error" role="alert">{error.message}</p>}
        {!entries && !error && <p role="status">Loading your history...</p>}
        {entries?.length === 0 && <p>No money added or withdrawn yet.</p>}
        {entries?.length > 0 && (
          <ul className="divide-y divide-base-300">
            {entries.map((entry) => <HistoryRow key={entry.id} entry={entry} />)}
          </ul>
        )}
      </div>
    </section>
  )
}
