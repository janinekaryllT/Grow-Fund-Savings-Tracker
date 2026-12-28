import { useUpdateEntry } from '../hooks/useUpdateEntry'
import { getToday } from '../utils/dates'

export function EditEntryForm({ entry, onClose }) {
  const updateEntry = useUpdateEntry(entry.id)

  function handleSubmit(event) {
    event.preventDefault()
    const details = Object.fromEntries(new FormData(event.target))
    updateEntry.mutate(details, { onSuccess: onClose })
  }

  return (
    <form className="mt-3 grid gap-3" onSubmit={handleSubmit}>
      {updateEntry.error && <p className="alert alert-error" role="alert">{updateEntry.error.message}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <label>
          Amount
          <input className="input mt-1 w-full text-base" name="amount" type="number" min="0.01" max="9999999999.99" step="0.01" defaultValue={entry.amount} required />
        </label>
        <label>
          Date
          <input className="input mt-1 w-full text-base" name="date" type="date" max={getToday()} defaultValue={entry.date} required />
        </label>
      </div>
      <div className="flex gap-3">
        <button className="btn btn-sm btn-primary" disabled={updateEntry.isPending}>Save</button>
        <button className="btn btn-sm" type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  )
}
