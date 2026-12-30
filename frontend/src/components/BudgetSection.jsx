import { useState } from 'react'

import { useBudgets } from '../hooks/useBudgets'
import { getToday } from '../utils/dates'
import { AddBudgetForm } from './AddBudgetForm'
import { BudgetCard } from './BudgetCard'
import { BudgetList } from './BudgetList'

export function BudgetSection() {
  const { data: budgets, error } = useBudgets()
  const [isAdding, setIsAdding] = useState(false)

  if (!budgets && error) return <p className="alert alert-error" role="alert">{error.message}</p>
  if (!budgets) return <p role="status">Loading your budget...</p>

  const today = getToday()
  const currentBudget = budgets.find((budget) => budget.start_date <= today && budget.end_date >= today)
  const upcomingBudgets = budgets.filter((budget) => budget.start_date > today)
  const pastBudgets = budgets.filter((budget) => budget.end_date < today)

  return (
    <div className="grid gap-5">
      {currentBudget ? (
        <BudgetCard budget={currentBudget} />
      ) : (
        <p className="card bg-base-100 p-6">You have no budget for today. Add one to see how much you can spend.</p>
      )}
      {isAdding ? (
        <AddBudgetForm lastBudget={budgets[0]} onClose={() => setIsAdding(false)} />
      ) : (
        <button className="btn btn-primary justify-self-start" type="button" onClick={() => setIsAdding(true)}>Add a budget</button>
      )}
      <BudgetList title="Upcoming budgets" budgets={upcomingBudgets} />
      <BudgetList title="Past budgets" budgets={pastBudgets} />
    </div>
  )
}
