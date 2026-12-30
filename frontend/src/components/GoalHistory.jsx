import { useState } from 'react'

import { DeleteEntry } from './DeleteEntry'
import { EditEntryForm } from './EditEntryForm'
import { PageButtons } from './PageButtons'
import { useGoalEntries } from '../hooks/useGoalEntries'
import { useMoney } from '../hooks/useMoney'
import { formatDate } from '../utils/dates'

function HistoryRow({ entry, currency }) {
  const [openPart, setOpenPart] = useState(null)
  const money = useMoney(currency)
  const isDeposit = entry.kind === 'deposit'
  const close = () => setOpenPart(null)

  return (
    <li className="py-3">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-bold">{isDeposit ? 'Added' : 'Withdrawn'}</p>
          <p className="text-sm">{formatDate(entry.date)}</p>
        </div>
        <span className={`font-bold ${isDeposit ? 'text-primary' : 'text-error'}`}>
          {isDeposit ? '+' : '−'}{money(entry.amount)}
        </span>
      </div>
      {!openPart && (
        <div className="mt-2 flex gap-3">
          <button className="btn btn-sm" type="button" onClick={() => setOpenPart('edit')}>Edit</button>
          <button className="btn btn-sm" type="button" onClick={() => setOpenPart('delete')}>Delete</button>
        </div>
      )}
      {openPart === 'edit' && <EditEntryForm entry={entry} onClose={close} />}
      {openPart === 'delete' && <DeleteEntry entry={entry} onClose={close} />}
    </li>
  )
}

export function GoalHistory({ goalId, currency }) {
  const [page, setPage] = useState(1)
  const { data, error, isPlaceholderData } = useGoalEntries(goalId, page)

  if (error?.status === 404 && page > 1) setPage(page - 1)

  return (
    <section className="card bg-base-100">
      <div className="card-body">
        <h2 className="card-title">History</h2>
        {!data && error && <p className="alert alert-error" role="alert">{error.message}</p>}
        {!data && !error && <p role="status">Loading your history...</p>}
        {data?.results.length === 0 && <p>No money added or withdrawn yet.</p>}
        {data?.results.length > 0 && (
          <ul className="divide-y divide-base-300">
            {data.results.map((entry) => <HistoryRow key={entry.id} entry={entry} currency={currency} />)}
          </ul>
        )}
        <PageButtons data={data} page={page} setPage={setPage} isLoading={isPlaceholderData} />
      </div>
    </section>
  )
}
