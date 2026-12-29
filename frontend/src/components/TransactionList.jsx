import { useState } from 'react'

import { useTransactions } from '../hooks/useTransactions'
import { TransactionRow } from './TransactionRow'

export function TransactionList() {
  const [page, setPage] = useState(1)
  const { data, error, isPlaceholderData } = useTransactions(page)

  if (error?.status === 404 && page > 1) setPage(page - 1)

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
        {(data?.previous || data?.next) && (
          <nav className="flex items-center justify-between gap-4" aria-label="Pages">
            <button className="btn btn-sm" type="button" onClick={() => setPage(page - 1)} disabled={!data.previous || isPlaceholderData}>Previous</button>
            <span>Page {page}</span>
            <button className="btn btn-sm" type="button" onClick={() => setPage(page + 1)} disabled={!data.next || isPlaceholderData}>Next</button>
          </nav>
        )}
      </div>
    </section>
  )
}
