import { useMoney } from '../hooks/useMoney'
import { formatDate } from '../utils/dates'

const frequencies = {
  weekly: 'every week',
  biweekly: 'every 2 weeks',
  monthly: 'every month',
}

function Fact({ label, children }) {
  return (
    <div>
      <dt className="text-sm">{label}</dt>
      <dd className="font-bold">{children}</dd>
    </div>
  )
}

export function GoalFacts({ goal }) {
  const money = useMoney(goal.currency)
  const often = frequencies[goal.frequency]

  return (
    <dl className="grid grid-cols-2 gap-4">
      <Fact label="Saving plan">{money(goal.saving_amount)} {often}</Fact>
      {goal.target_date && <Fact label="Target date">{formatDate(goal.target_date)}</Fact>}
      {!goal.is_complete && (
        <>
          <Fact label="Left to save">{money(goal.remaining_amount)}</Fact>
          <Fact label="Next saving date">{formatDate(goal.next_saving_date)}</Fact>
          <Fact label="Estimated finish">
            {goal.estimated_finish_date ? formatDate(goal.estimated_finish_date) : 'Too far away'}
          </Fact>
        </>
      )}
      {goal.amount_needed && (
        <Fact label="To finish by your target date">Save {money(goal.amount_needed)} {often}</Fact>
      )}
    </dl>
  )
}
