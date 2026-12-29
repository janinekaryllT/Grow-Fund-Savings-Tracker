import { confirmSaving, skipSaving } from '../api/goals'
import { useDueSaving } from '../hooks/useDueSaving'
import { formatDate } from '../utils/dates'

export function DueSaving({ goal }) {
  const confirm = useDueSaving(confirmSaving, 'Your saving was added.')
  const skip = useDueSaving(skipSaving, 'This saving was skipped.')
  const isSaving = confirm.isPending || skip.isPending
  const answer = { id: goal.id, due_date: goal.next_saving_date }

  function handleSubmit(event) {
    event.preventDefault()
    const amount = new FormData(event.target).get('amount')
    confirm.mutate({ ...answer, amount })
  }

  return (
    <form className="my-2 grid gap-3 rounded-box bg-secondary p-4" aria-label={`Saving due for ${goal.name}`} onSubmit={handleSubmit}>
      <p className="font-bold">Saving due {formatDate(goal.next_saving_date)}</p>
      <label>
        Amount{goal.currency && ` (${goal.currency})`}
        <input className="input mt-1 w-full text-base" name="amount" type="number" min="0.01" max="9999999999.99" step="0.01" defaultValue={goal.saving_amount} required />
      </label>
      <div className="flex gap-3">
        <button className="btn btn-sm btn-primary" disabled={isSaving}>Confirm</button>
        <button className="btn btn-sm btn-outline btn-primary" type="button" onClick={() => skip.mutate(answer)} disabled={isSaving}>Skip</button>
      </div>
    </form>
  )
}
