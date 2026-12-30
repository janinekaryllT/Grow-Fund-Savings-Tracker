import { useCreateBudget } from '../hooks/useCreateBudget'
import { addDays, getMonthEnd, getMonthStart, getToday } from '../utils/dates'
import { BudgetFields } from './BudgetFields'

function getNextDates(lastBudget) {
  const monthStart = getMonthStart(getToday())
  const dayAfterLast = lastBudget ? addDays(lastBudget.end_date, 1) : monthStart
  const start = dayAfterLast > monthStart ? dayAfterLast : monthStart
  return { start_date: start, end_date: getMonthEnd(start) }
}

export function AddBudgetForm({ lastBudget, onClose }) {
  const createBudget = useCreateBudget()

  function handleSubmit(event) {
    event.preventDefault()
    const details = Object.fromEntries(new FormData(event.target))
    createBudget.mutate(details, { onSuccess: onClose })
  }

  return (
    <form className="card bg-base-100" onSubmit={handleSubmit}>
      <div className="card-body gap-4">
        <h2 className="card-title">Add a budget</h2>
        {createBudget.error && <p className="alert alert-error" role="alert">{createBudget.error.message}</p>}
        <BudgetFields budget={getNextDates(lastBudget)} />
        <div className="flex gap-3">
          <button className="btn btn-primary" disabled={createBudget.isPending}>Save budget</button>
          <button className="btn" type="button" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </form>
  )
}
