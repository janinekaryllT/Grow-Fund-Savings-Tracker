import { useMoney } from '../hooks/useMoney'
import { formatDate } from '../utils/dates'
import { BudgetActions } from './BudgetActions'

function BudgetRow({ budget }) {
  const money = useMoney(budget.currency)
  const remaining = Number(budget.remaining_amount)
  const isOver = remaining < 0

  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-bold">{formatDate(budget.start_date)} – {formatDate(budget.end_date)}</p>
          <p className="text-sm">{money(budget.spent_amount)} spent of {money(budget.amount)}</p>
        </div>
        <span className={`text-right font-bold ${isOver ? 'text-error' : 'text-primary'}`}>
          {money(Math.abs(remaining))} {isOver ? 'over' : 'left'}
        </span>
      </div>
      <BudgetActions budget={budget} />
    </li>
  )
}

export function BudgetList({ title, budgets }) {
  if (budgets.length === 0) return null

  return (
    <section className="card bg-base-100">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <ul className="divide-y divide-base-300">
          {budgets.map((budget) => <BudgetRow key={budget.id} budget={budget} />)}
        </ul>
      </div>
    </section>
  )
}
