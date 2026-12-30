import { useMoney } from '../hooks/useMoney'
import { countDays, formatDate, getToday } from '../utils/dates'
import { BudgetActions } from './BudgetActions'

export function BudgetCard({ budget }) {
  const money = useMoney(budget.currency)
  const remaining = Number(budget.remaining_amount)
  const isOver = remaining < 0
  const daysLeft = countDays(getToday(), budget.end_date)

  return (
    <section className="card bg-base-100">
      <div className="card-body">
        <h2 className="card-title">{formatDate(budget.start_date)} – {formatDate(budget.end_date)}</h2>
        <p className="text-lg">
          <strong className={`text-2xl ${isOver ? 'text-error' : 'text-primary'}`}>
            {money(Math.abs(remaining))} {isOver ? 'over budget' : 'left'}
          </strong> of {money(budget.amount)}
        </p>
        <progress className={`progress h-3 ${isOver ? 'progress-error' : 'progress-primary'}`} value={Math.min(budget.percent_spent, 100)} max="100" aria-label="Budget spent" />
        <p>{money(budget.spent_amount)} spent ({budget.percent_spent}%)</p>
        <p>
          {daysLeft === 1 ? 'Last day' : `${daysLeft} days left`}
          {remaining > 0 && daysLeft > 1 && `, about ${money(remaining / daysLeft)} a day`}
        </p>
        <BudgetActions budget={budget} />
      </div>
    </section>
  )
}
