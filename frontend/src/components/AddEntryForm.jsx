import { useCreateEntry } from '../hooks/useCreateEntry'
import { useMoney } from '../hooks/useMoney'
import { useNotification } from '../hooks/useNotification'
import { getToday } from '../utils/dates'

export function AddEntryForm({ goalId, currency }) {
  const createEntry = useCreateEntry()
  const money = useMoney(currency)
  const notify = useNotification()

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.target
    const kind = event.nativeEvent.submitter.value
    const details = Object.fromEntries(new FormData(form))

    createEntry.mutate({ ...details, kind, goal: goalId }, {
      onSuccess: (entry) => {
        notify(`${money(entry.amount)} was ${kind === 'deposit' ? 'added' : 'withdrawn'}.`)
        form.reset()
      },
    })
  }

  return (
    <form className="card bg-base-100" onSubmit={handleSubmit}>
      <div className="card-body gap-4">
        <h2 className="card-title">Add or withdraw money</h2>
        {createEntry.error && <p className="alert alert-error" role="alert">{createEntry.error.message}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            Amount
            <input className="input mt-1 w-full text-base" name="amount" type="number" min="0.01" max="9999999999.99" step="0.01" required />
          </label>
          <label>
            Date
            <input className="input mt-1 w-full text-base" name="date" type="date" max={getToday()} defaultValue={getToday()} required />
          </label>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-primary" value="deposit" disabled={createEntry.isPending}>Add money</button>
          <button className="btn btn-outline btn-primary" value="withdrawal" disabled={createEntry.isPending}>Withdraw</button>
        </div>
      </div>
    </form>
  )
}
