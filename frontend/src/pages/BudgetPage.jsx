import { Link, Navigate, useParams } from 'react-router-dom'

import { BudgetCard } from '../components/BudgetCard'
import { TransactionList } from '../components/TransactionList'
import { useBudgets } from '../hooks/useBudgets'

export function BudgetPage() {
  const { id } = useParams()
  const { data: budgets, error } = useBudgets()

  if (!budgets && error) return <p className="alert alert-error" role="alert">{error.message}</p>
  if (!budgets) return <p role="status">Loading your budget...</p>

  const budget = budgets.find((item) => String(item.id) === id)
  if (!budget) return <Navigate to="/money" replace />

  return (
    <>
      <Link className="btn btn-sm btn-outline btn-primary mb-4" to="/money">← Back to Budget &amp; Expenses</Link>
      <h1 className="mb-6 text-3xl font-bold">Budget history</h1>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <BudgetCard budget={budget} hasLink={false} />
        <TransactionList budgetId={budget.id} />
      </div>
    </>
  )
}
