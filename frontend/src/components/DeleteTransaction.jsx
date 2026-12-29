import { useDeleteTransaction } from '../hooks/useDeleteTransaction'

export function DeleteTransaction({ transaction, onClose }) {
  const deleteTransaction = useDeleteTransaction(transaction.id)

  return (
    <div className="mt-3 grid gap-3">
      {deleteTransaction.error && <p className="alert alert-error" role="alert">{deleteTransaction.error.message}</p>}
      <p>Delete this entry? You can't undo this.</p>
      <div className="flex gap-3">
        <button className="btn btn-sm btn-error" type="button" onClick={() => deleteTransaction.mutate()} disabled={deleteTransaction.isPending}>Yes, delete</button>
        <button className="btn btn-sm" type="button" onClick={onClose}>Cancel</button>
      </div>
    </div>
  )
}
