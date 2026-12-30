import { AddTransactionForm } from '../components/AddTransactionForm'
import { BudgetSection } from '../components/BudgetSection'
import { TransactionList } from '../components/TransactionList'

export function MoneyPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Budget &amp; Expenses</h1>
      <BudgetSection />
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
        <AddTransactionForm />
        <TransactionList />
      </div>
    </>
  )
}
