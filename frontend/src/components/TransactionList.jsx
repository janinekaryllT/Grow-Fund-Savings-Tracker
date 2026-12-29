import { useTransactions } from '../hooks/useTransactions'
import { TransactionRow } from './TransactionRow'

export function TransactionList() {
  const { data, error } = useTransactions()

  return (
    <section className="card bg-base-100">
      <div className="card-body">
        <h2 className="card-title">Your income and expenses</h2>
        {!data && error && <p className="alert alert-error" role="alert">{error.message}</p>}
        {!data && !error && <p role="status">Loading your income and expenses...</p>}
        {data?.results.length === 0 && <p>No income or expenses yet.</p>}
        {data?.results.length > 0 && (
          <ul className="divide-y divide-base-300">
            {data.results.map((transaction) => <TransactionRow key={transaction.id} transaction={transaction} />)}
          </ul>
        )}
      </div>
    </section>
  )
}
