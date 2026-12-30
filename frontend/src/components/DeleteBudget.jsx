import { useDeleteBudget } from '../hooks/useDeleteBudget'

export function DeleteBudget({ budget, onClose }) {
  const deleteBudget = useDeleteBudget(budget.id)

  return (
    <div className="mt-3 grid gap-3">
      {deleteBudget.error && <p className="alert alert-error" role="alert">{deleteBudget.error.message}</p>}
      <p>Delete this budget? You can't undo this. Your expenses will stay.</p>
      <div className="flex gap-3">
        <button className="btn btn-sm btn-error" type="button" onClick={() => deleteBudget.mutate()} disabled={deleteBudget.isPending}>Yes, delete</button>
        <button className="btn btn-sm" type="button" onClick={onClose}>Cancel</button>
      </div>
    </div>
  )
}
