import { AddTransactionForm } from '../components/AddTransactionForm'
import { TransactionList } from '../components/TransactionList'

export function MoneyPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Income &amp; Expenses</h1>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <AddTransactionForm />
        <TransactionList />
      </div>
    </>
  )
}
