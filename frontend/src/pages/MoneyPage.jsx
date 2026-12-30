import { Link } from 'react-router-dom'

import { AddTransactionForm } from '../components/AddTransactionForm'
import { BudgetSection } from '../components/BudgetSection'
import { TransactionList } from '../components/TransactionList'

export function MoneyPage() {
  return (
    <>
      <Link className="btn btn-sm btn-outline btn-primary mb-4" to="/">← Back to Home</Link>
      <h1 className="mb-6 text-3xl font-bold">Budget &amp; Expenses</h1>
      <BudgetSection />
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
        <AddTransactionForm />
        <TransactionList />
      </div>
    </>
  )
}
