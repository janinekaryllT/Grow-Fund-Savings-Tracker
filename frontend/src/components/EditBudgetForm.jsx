import { useUpdateBudget } from '../hooks/useUpdateBudget'
import { BudgetFields } from './BudgetFields'

export function EditBudgetForm({ budget, onClose }) {
  const updateBudget = useUpdateBudget(budget.id)

  function handleSubmit(event) {
    event.preventDefault()
    const details = Object.fromEntries(new FormData(event.target))
    updateBudget.mutate(details, { onSuccess: onClose })
  }

  return (
    <form className="mt-3 grid gap-3" onSubmit={handleSubmit}>
      {updateBudget.error && <p className="alert alert-error" role="alert">{updateBudget.error.message}</p>}
      <BudgetFields budget={budget} />
      <div className="flex gap-3">
        <button className="btn btn-sm btn-primary" disabled={updateBudget.isPending}>Save</button>
        <button className="btn btn-sm" type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  )
}
