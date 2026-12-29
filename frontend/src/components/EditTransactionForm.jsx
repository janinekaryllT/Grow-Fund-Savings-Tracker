import { useCategories } from '../hooks/useCategories'
import { useUpdateTransaction } from '../hooks/useUpdateTransaction'
import { TransactionFields } from './TransactionFields'

export function EditTransactionForm({ transaction, onClose }) {
  const { data: categories, error } = useCategories()
  const updateTransaction = useUpdateTransaction(transaction.id)

  function handleSubmit(event) {
    event.preventDefault()
    const details = Object.fromEntries(new FormData(event.target))
    updateTransaction.mutate(details, { onSuccess: onClose })
  }

  if (!categories && error) return <p className="alert alert-error mt-3" role="alert">{error.message}</p>
  if (!categories) return <p className="mt-3" role="status">Loading your categories...</p>

  return (
    <form className="mt-3 grid gap-3" onSubmit={handleSubmit}>
      {updateTransaction.error && <p className="alert alert-error" role="alert">{updateTransaction.error.message}</p>}
      <TransactionFields categories={categories} transaction={transaction} />
      <div className="flex gap-3">
        <button className="btn btn-sm btn-primary" disabled={updateTransaction.isPending}>Save</button>
        <button className="btn btn-sm" type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  )
}
